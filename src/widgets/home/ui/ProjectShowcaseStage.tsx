"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Link from "next/link";
import { ProjectMedia } from "@/entities/project";
import { CommonImage } from "@/shared/ui/CommonImage";
import { useMotion } from "@/shared/lib/motion-runtime";
import {
  clamp01,
  DESKTOP_QUERY,
  easeOut,
  lerp,
  MOTION_QUERY,
  range,
} from "@/shared/lib/motion";
import {
  DEFAULT_PROJECT_FILTER,
  filterShowcaseProjects,
  parseProjectFilter,
  PROJECT_FILTER_QUERY_KEY,
  PROJECT_FILTERS,
  type ProjectFilterId,
  type ShowcaseProject,
} from "../model/showcase-projects";
import { useTitleReveal } from "@/shared/lib/use-title-reveal";
import { analyticsAttrs } from "@/shared/lib/analytics/attrs";
import { useSectionView } from "@/shared/lib/analytics/use-section-view";
import { textLinkClass } from "./link-styles";

/** 거대 제목이 한 줄에 들어가도록 긴 이름은 작게 */
const LONG_NAME_LENGTH = 8;

/** 제목 한 줄의 대략적인 폭(em). 한글은 넓고 라틴·숫자·기호는 좁다. 아주 긴 이름을 화면 폭에 맞춰 줄이는 데 쓴다 */
function titleWidthEm(text: string) {
  let width = 0;
  for (const char of text) {
    if (/[\u3131-\uD7A3]/.test(char)) width += 0.96;
    else if (char === " ") width += 0.3;
    else if (/[A-Z&]/.test(char)) width += 0.72;
    else width += 0.6;
  }
  return Number(width.toFixed(2));
}

// 스크롤 구간(뷰포트 높이 단위). app/globals.css의 --pj-intro, --pj-tail과 같은 값이다.
const INTRO_DESKTOP = 1.2;
const INTRO_MOBILE = 0.6;
const TAIL = 0.3;
/** 인트로(확대)가 끝났다고 보는 여유. 첫 프로젝트 위치에 멈췄을 때의 소수 오차를 흡수한다 */
const EXPANDED_SLACK = 0.05;
/** 데스크톱 링을 좌우로 넓히는 비율(1.5배)과 아래로 내리는 거리(뷰포트 높이 비율, 최대 px) */
const RING_SPREAD_X = 0.5;
const RING_DROP_VH = 0.095;
const RING_DROP_MAX = 96;

const pad = (value: number) => String(value).padStart(2, "0");

interface RingPose {
  x: number;
  y: number;
  rot: number;
  scale: number;
}

interface PendingEnter {
  enteringSlugs: Set<string>;
  prevRingPoses: Map<string, RingPose>;
  wasInIntro: boolean;
}

/**
 * 필터 전환이 중간에 끊기면 GSAP가 인라인으로 남긴 시작 상태(opacity 0 등)가 그대로 멈춘다.
 * 카드 안쪽 래퍼와 목록 버튼의 인라인 opacity·transform을 지워 원래 보이는 상태로 되돌린다.
 * 스크롤 배치용 opacity·transform은 바깥 요소(.pj-ring-item, .pj-card)에 쓰므로 건드리지 않는다.
 */
function resetFilterMotionStyles(section: HTMLElement) {
  section
    .querySelectorAll<HTMLElement>(".pj-ring-anim, .pj-card-anim, .pj-list-button")
    .forEach((el) => {
      el.style.removeProperty("opacity");
      el.style.removeProperty("transform");
    });
}

interface FilterArea {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/** 회전한 링 카드의 외곽 사각형이 탭·개수 문구 영역에 들어오면,
 * 그 영역의 중심에서 바깥쪽으로 밀어 영역을 벗어난 위치에 둔다 */
function keepRingItemOffFilter(
  pose: RingPose,
  width: number,
  height: number,
  area: FilterArea,
): RingPose {
  const c = Math.abs(Math.cos(pose.rot));
  const s = Math.abs(Math.sin(pose.rot));
  const gap = 8;
  const ex = ((c * width + s * height) * pose.scale) / 2 + gap;
  const ey = ((s * width + c * height) * pose.scale) / 2 + gap;
  const left = area.left - ex;
  const right = area.right + ex;
  const top = area.top - ey;
  const bottom = area.bottom + ey;
  if (pose.x <= left || pose.x >= right || pose.y <= top || pose.y >= bottom) {
    return pose;
  }

  const cx = (left + right) / 2;
  const cy = (top + bottom) / 2;
  let dx = pose.x - cx;
  const dy = pose.y - cy;
  if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) dx = 1;
  const tx =
    dx > 0
      ? (right - cx) / dx
      : dx < 0
        ? (left - cx) / dx
        : Infinity;
  const ty =
    dy > 0
      ? (bottom - cy) / dy
      : dy < 0
        ? (top - cy) / dy
        : Infinity;
  const t = Math.min(tx, ty);
  return { ...pose, x: cx + dx * t, y: cy + dy * t };
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function canFinePointerTilt(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !prefersReducedMotion()
  );
}

/**
 * 프로젝트 쇼케이스 (reelfolio Viscose 템플릿의 연출을 스크롤로 옮긴 것).
 * - 모션 모드: 무대가 고정되고, 스크롤 진행도로 링 인트로 → 카드 스택 전환을 그린다.
 * - 정적 모드(reduced-motion, JS 꺼짐): 같은 DOM이 세로 목록으로 보인다.
 * - 필터(Work / Side Projects / Training / All): 기본 Work. 전환 시 퇴장(stagger) → FLIP 재배치 → 바운스 입장(stagger).
 * - 호버(pointer: fine, reduced-motion 아님): 원근 기울기·떠오름·테두리 강조·z-index 상승·부드러운 복귀.
 */
export function ProjectShowcaseStage({
  projects: allProjects,
}: {
  projects: ShowcaseProject[];
}) {
  const [selectedFilter, setSelectedFilter] = useState<ProjectFilterId>(
    DEFAULT_PROJECT_FILTER,
  );
  const [renderedFilter, setRenderedFilter] = useState<ProjectFilterId>(
    DEFAULT_PROJECT_FILTER,
  );

  const filterCounts = useMemo(() => {
    const counts = {} as Record<ProjectFilterId, number>;
    for (const option of PROJECT_FILTERS) {
      counts[option.id] = filterShowcaseProjects(allProjects, option.id).length;
    }
    return counts;
  }, [allProjects]);

  const showcaseProjects = useMemo(
    () => filterShowcaseProjects(allProjects, renderedFilter),
    [allProjects, renderedFilter],
  );
  const selectedFilterOption = useMemo(
    () =>
      PROJECT_FILTERS.find((item) => item.id === selectedFilter) ??
      PROJECT_FILTERS[0],
    [selectedFilter],
  );
  const selectedCount = filterCounts[selectedFilter];

  const COUNT = showcaseProjects.length;
  const sectionRef = useRef<HTMLElement>(null);
  useSectionView(sectionRef, "projects");
  const motion = useMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  useTitleReveal(headingRef, { trigger: sectionRef, start: "top 55%" });
  const filterButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scrollToIndexRef = useRef<((index: number) => void) | null>(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  /** gif를 재생할 카드. 확대 전·섹션 밖·정적 모드에서는 -1 */
  const playingRef = useRef(-1);
  const [playing, setPlaying] = useState(-1);

  // 필터 전환·FLIP용 상태 참조
  const transitionIdRef = useRef(0);
  const activeTimelineRef = useRef<{ kill: () => void } | null>(null);
  const pendingEnterRef = useRef<PendingEnter | null>(null);
  const ringPosesRef = useRef<Map<string, RingPose>>(new Map());
  const flipOverridesRef = useRef<Map<string, RingPose>>(new Map());
  const inIntroRef = useRef(true);
  const renderStageRef = useRef<(() => void) | null>(null);

  // 클라이언트 마운트 후 URL ?projects= 쿼리 반영 (SSR 기본값 Work와 하이드레이션 불일치 방지)
  useEffect(() => {
    const queryFilter = parseProjectFilter(
      new URLSearchParams(window.location.search).get(PROJECT_FILTER_QUERY_KEY),
    );
    if (queryFilter && queryFilter !== DEFAULT_PROJECT_FILTER) {
      setSelectedFilter(queryFilter);
      setRenderedFilter(queryFilter);
    }
  }, []);

  // 3D 호버 기울기 + 떠오름 핸들러 (pointer: fine & reduced-motion 아님)
  const handleTiltMove = useCallback(
    (maxDeg: number, maxTranslate: number) =>
      (event: ReactPointerEvent<HTMLElement>) => {
        if (event.pointerType !== "mouse" || !canFinePointerTilt()) return;
        const target = event.currentTarget;
        const rect = target.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const nx = clamp01((event.clientX - rect.left) / rect.width) - 0.5;
        const ny = clamp01((event.clientY - rect.top) / rect.height) - 0.5;
        target.style.setProperty("--pj-rx", (-ny * 2 * maxDeg).toFixed(2) + "deg");
        target.style.setProperty("--pj-ry", (nx * 2 * maxDeg).toFixed(2) + "deg");
        target.style.setProperty("--pj-tx", (nx * maxTranslate).toFixed(1) + "px");
        target.style.setProperty("--pj-ty", (ny * maxTranslate).toFixed(1) + "px");
        target.style.setProperty("--pj-mx", ((nx + 0.5) * 100).toFixed(1) + "%");
        target.style.setProperty("--pj-my", ((ny + 0.5) * 100).toFixed(1) + "%");
      },
    [],
  );

  const handleTiltEnter = useCallback((event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || !canFinePointerTilt()) return;
    event.currentTarget.dataset.tilting = "true";
  }, []);

  const handleTiltLeave = useCallback((event: ReactPointerEvent<HTMLElement>) => {
    const target = event.currentTarget;
    delete target.dataset.tilting;
    target.style.setProperty("--pj-rx", "0deg");
    target.style.setProperty("--pj-ry", "0deg");
    target.style.setProperty("--pj-tx", "0px");
    target.style.setProperty("--pj-ty", "0px");
    target.style.setProperty("--pj-mx", "50%");
    target.style.setProperty("--pj-my", "50%");
  }, []);

  const onRingTiltMove = useMemo(() => handleTiltMove(7.5, 6), [handleTiltMove]);
  const onCardTiltMove = useMemo(() => handleTiltMove(6.5, 8), [handleTiltMove]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !motion) return;
    const { gsap, ScrollTrigger, scrollToY } = motion;

    const all = <T extends HTMLElement>(selector: string) =>
      Array.from(section.querySelectorAll<T>(selector));

    const mm = gsap.matchMedia();
    mm.add({ motion: MOTION_QUERY, desktop: DESKTOP_QUERY }, (context) => {
      const { motion: allowMotion, desktop } = context.conditions as {
        motion: boolean;
        desktop: boolean;
      };
      if (!allowMotion) return;

      const heading = section.querySelector<HTMLElement>(".pj-heading");
      const filterBar = section.querySelector<HTMLElement>(".pj-filter-bar");
      const filterGroup = filterBar?.querySelector<HTMLElement>(".pj-filter-group");
      const filterCount = filterBar?.querySelector<HTMLElement>(".pj-filter-count");
      const ring = section.querySelector<HTMLElement>(".pj-ring");
      const list = section.querySelector<HTMLElement>(".pj-list");
      const glowA = section.querySelector<HTMLElement>(".pj-glow-a");
      const glowB = section.querySelector<HTMLElement>(".pj-glow-b");
      const ringItems = all(".pj-ring-item");
      const titles = all(".pj-title");
      const cards = all(".pj-card");
      const metas = all(".pj-meta");
      const lefts = all(".pj-left");

      const intro = desktop ? INTRO_DESKTOP : INTRO_MOBILE;
      const total = Math.max(0.01, intro + Math.max(0, COUNT - 1) + TAIL);
      const stops = showcaseProjects.map((_, index) => (intro + index) / total);
      const state = { p: 0 };
      /** 무대가 화면에 고정되어 있는 동안만 true (섹션을 지나가면 gif를 멈춘다) */
      let onStage = false;
      // 활성 항목을 따라 목록이 움직이는 폭. 항목이 많아도 전체 이동이 60px을 넘지 않게 한다
      const listStep = Math.min(10, 60 / Math.max(1, COUNT - 1));

      // CSS의 scroll-behavior: smooth 는 scrub·snap·ScrollTo와 겹쳐 버벅이므로 모션 중에는 끈다
      const rootEl = document.documentElement;
      const previousScrollBehavior = rootEl.style.scrollBehavior;
      rootEl.style.scrollBehavior = "auto";

      const setPanel = (el: HTMLElement | undefined, opacity: number) => {
        if (!el) return;
        el.style.opacity = opacity.toFixed(3);
        el.style.pointerEvents = opacity > 0.5 ? "auto" : "none";
      };

      const render = () => {
        const pos = state.p * total;
        const f = pos - intro; // 프로젝트 실수 인덱스. 인트로 동안은 음수
        const u = clamp01(pos / intro); // 인트로 진행도
        const inIntro = f < 0;
        inIntroRef.current = inIntro;
        const f0 = Math.min(Math.max(0, COUNT - 1), Math.max(0, f));
        const vh = window.innerHeight;
        const vw = window.innerWidth;

        // 1) 링 인트로: 원형 확장 → 중앙 관통 줌
        const expand = easeOut(range(u, 0, 0.45));
        const zoom = range(u, 0.45, 1);
        const radius =
          Math.min(vh * 0.34, vw * 0.27) *
          lerp(0.8, 1, expand) *
          (1 + zoom * zoom * 5);
        const ringRotation = lerp(-0.6, 0, expand) + zoom * 0.5;
        const ringOpacity = clamp01(1 - zoom * 1.5);
        // 스타일을 쓰기 전에 탭·개수 문구 영역과 카드 크기를 먼저 읽는다
        let filterArea: FilterArea | null = null;
        let ringSizes: { width: number; height: number }[] = [];
        if (desktop && ring && filterGroup && filterCount && ringOpacity > 0) {
          const origin = ring.getBoundingClientRect();
          const group = filterGroup.getBoundingClientRect();
          const count = filterCount.getBoundingClientRect();
          if (group.width > 0) {
            filterArea = {
              left: Math.min(group.left, count.left) - origin.left,
              right: Math.max(group.right, count.right) - origin.left,
              top: Math.min(group.top, count.top) - origin.top,
              bottom: Math.max(group.bottom, count.bottom) - origin.bottom,
            };
          }
          ringSizes = ringItems.map((item) => ({
            width: item.offsetWidth,
            height: item.offsetHeight,
          }));
        }
        ringItems.forEach((item, index) => {
          const slug = item.dataset.slug ?? "";
          const angle =
            (index / Math.max(1, COUNT)) * Math.PI * 2 -
            Math.PI / 2 +
            ringRotation;
          // 가운데 제목 아래의 필터 탭 묶음과 링 카드가 겹치지 않도록,
          // 데스크톱 링은 좌우로 넓히고 아래로 조금 내린 타원으로 둔다. 확대(zoom)가 진행되면 원래 원으로 돌아간다.
          const ringSpreadX = desktop ? 1 + RING_SPREAD_X * (1 - zoom) : 1;
          const ringDrop = desktop
            ? Math.min(vh * RING_DROP_VH, RING_DROP_MAX) * (1 - zoom)
            : 0;
          const basePose: RingPose = {
            x: Math.cos(angle) * radius * ringSpreadX,
            y: Math.sin(angle) * radius + ringDrop,
            rot: angle + Math.PI / 2,
            scale: 1 + zoom * 1.2,
          };
          const area = filterArea;
          const size = ringSizes[index];
          const targetPose =
            area && size
              ? keepRingItemOffFilter(basePose, size.width, size.height, area)
              : basePose;
          ringPosesRef.current.set(slug, targetPose);
          const override = flipOverridesRef.current.get(slug);
          const pose =
            override && area && size
              ? keepRingItemOffFilter(override, size.width, size.height, area)
              : (override ?? targetPose);
          item.style.transform =
            "translate3d(" + pose.x.toFixed(1) + "px, " + pose.y.toFixed(1) + "px, 0) " +
            "translate(-50%, -50%) rotate(" + pose.rot.toFixed(3) + "rad) scale(" + pose.scale.toFixed(3) + ")";
          item.style.opacity = ringOpacity.toFixed(3);
          // 거의 안 보이는 링 버튼은 클릭·포커스되지 않게 한다 (setPanel과 같은 기준)
          item.style.pointerEvents = ringOpacity > 0.5 ? "auto" : "none";
          item.style.visibility = ringOpacity < 0.01 ? "hidden" : "visible";
        });
        if (heading) {
          heading.style.opacity = desktop
            ? clamp01(1 - zoom * 2).toFixed(3)
            : (1 - range(u, 0.2, 0.5)).toFixed(3);
          heading.style.transform = desktop
            ? "scale(" + (1 + zoom * 2.2).toFixed(3) + ")"
            : "";
        }

        if (desktop && filterBar && titles[0]) {
          // 인트로에서는 가운데 "프로젝트" 아래에 두고, 제목이 사라지면 개별 프로젝트 제목 아래로 옮긴다
          const t = range(u, 0.45, 0.9);
          const moved = t * t * (3 - 2 * t);
          let shift = 0;
          if (moved > 0) {
            const title = titles[0];
            const titleStyle = getComputedStyle(title);
            const titleHeight = title.hasAttribute("data-long")
              ? parseFloat(titleStyle.height)
              : parseFloat(titleStyle.fontSize);
            const fontSize = parseFloat(
              getComputedStyle(document.documentElement).fontSize,
            );
            const finalTop =
              parseFloat(titleStyle.top) + titleHeight + fontSize * 0.5;
            const initialTop = parseFloat(getComputedStyle(filterBar).top);
            shift = (finalTop - initialTop) * moved;
          }
          filterBar.style.transform =
            "translate3d(0, " + shift.toFixed(1) + "px, 0)";
        }

        const introReveal = inIntro ? range(u, desktop ? 0.85 : 0.6, 1) : 1;

        // 2) 카드: 지난 카드는 위로 물러나며 작아지고, 다음 카드는 아래에서 올라온다
        /** 카드 윗변이 제자리에서 움직인 거리(px). 제목이 카드를 덮지 않게 제목 이동의 상한으로 쓴다 */
        const cardTopShift: number[] = [];
        cards.forEach((card, index) => {
          const d = f0 - index;
          let y = 0;
          let scale = 1;
          let opacity: number;
          if (index === 0 && inIntro) {
            // 모바일은 링이 없으므로 첫 카드를 일찍 올려 빈 화면이 길지 않게 한다
            const t = easeOut(range(u, desktop ? 0.6 : 0.1, desktop ? 1 : 0.8));
            scale = lerp(0.55, 1, t);
            opacity = t;
          } else if (d <= -1) {
            opacity = 0;
          } else if (d < 0) {
            const t = easeOut(1 + d);
            y = (1 - t) * vh * 0.62;
            scale = lerp(0.82, 1, t);
            opacity = clamp01((1 + d) * 4);
          } else {
            y = -d * vh * (desktop ? 0.16 : 0.1);
            scale = 1 - 0.13 * Math.min(d, 2);
            opacity = d < 1 ? 1 - 0.6 * d : clamp01(0.4 * (2 - d));
          }
          // 축소는 카드 중심 기준이라 윗변이 (1 - scale) * 높이 / 2 만큼 내려온다
          cardTopShift[index] = y + ((1 - scale) * card.offsetHeight) / 2;
          card.style.transform =
            "translate3d(0, " + y.toFixed(1) + "px, 0) scale(" + scale.toFixed(3) + ")";
          card.style.opacity = opacity.toFixed(3);
          card.style.visibility = opacity < 0.01 ? "hidden" : "visible";
        });

        // 3) 거대 제목: 지난 제목은 위로 사라지고 새 제목은 아래에서 올라온다
        titles.forEach((title, index) => {
          const d = f0 - index;
          let opacity = clamp01(1 - Math.abs(d) * 2.2);
          let shift = -d * 70;
          if (index === 0 && inIntro) {
            opacity = range(u, desktop ? 0.8 : 0.4, desktop ? 1 : 0.85);
            shift = (1 - opacity) * 40;
          }
          // 제목은 자기 카드의 윗변보다 더 내려가지 않는다(전환 중에도 겹침 0)
          const shiftPx = Math.min(
            (shift / 100) * title.offsetHeight,
            cardTopShift[index] ?? Infinity,
          );
          title.style.transform = "translate3d(0, " + shiftPx.toFixed(1) + "px, 0)";
          title.style.opacity = opacity.toFixed(3);
        });

        // 4) 왼쪽 성과·카드 오른쪽 메타: 자리 이동 없이 투명도만
        showcaseProjects.forEach((_, index) => {
          const opacity = clamp01(1 - Math.abs(f0 - index) * 3) * introReveal;
          setPanel(metas[index], opacity);
          setPanel(lefts[index], opacity);
        });

        // 5) 우측 목록: 활성 항목이 세로 중앙 쪽에 오도록 조금씩 이동
        if (list) {
          list.style.opacity = introReveal.toFixed(3);
          list.style.transform =
            "translate3d(0, calc(-50% + " +
            (-(f0 - (COUNT - 1) / 2) * listStep).toFixed(1) +
            "px), 0)";
        }

        // 6) 배경 글로우: 프로젝트마다 청록과 황동 쪽으로 번갈아 기운다
        const swing = 0.5 + 0.5 * Math.cos(f0 * Math.PI);
        if (glowA) glowA.style.opacity = (0.3 + 0.7 * swing).toFixed(3);
        if (glowB) glowB.style.opacity = (0.3 + 0.7 * (1 - swing)).toFixed(3);

        const nextActive = Math.round(f0);
        if (nextActive !== activeRef.current) {
          activeRef.current = nextActive;
          setActive(nextActive);
          // 목록이 화면보다 길어 안에서 스크롤될 때는 활성 항목이 보이게 목록만 움직인다
          const button = list?.querySelectorAll<HTMLElement>("li")[nextActive];
          const scroller = list?.querySelector<HTMLElement>("ol");
          if (button && scroller && scroller.scrollHeight > scroller.clientHeight) {
            scroller.scrollTop =
              button.offsetTop - scroller.clientHeight / 2 + button.offsetHeight / 2;
          }
        }

        // 7) gif: 확대가 끝나고 무대에 있는 동안, 현재 슬라이드 한 장만 재생
        const nextPlaying = onStage && f > -EXPANDED_SLACK ? nextActive : -1;
        if (nextPlaying !== playingRef.current) {
          playingRef.current = nextPlaying;
          setPlaying(nextPlaying);
        }
      };

      renderStageRef.current = render;

      const tween = gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          onToggle: (self) => {
            onStage = self.isActive;
            render();
          },
        },
      });
      onStage = Boolean(tween.scrollTrigger?.isActive);

      // 프로젝트 위치로 붙이기. 스크롤이 멈춘 뒤 Lenis로 가장 가까운 프로젝트까지 옮긴다
      // (ScrollTrigger의 snap은 Lenis와 서로 스크롤을 잡아당겨서 쓰지 않는다)
      const snapToNearest = () => {
        const trigger = tween.scrollTrigger;
        if (!trigger) return;
        // 트리거가 기억하는 상태가 아니라 지금의 스크롤 위치로 판단한다(멀리 건너뛴 직후에는 상태가 한 박자 늦다)
        const value =
          (window.scrollY - trigger.start) / (trigger.end - trigger.start);
        if (value < 0 || value > 1) return;
        const first = stops[0];
        const last = stops[COUNT - 1];
        // 인트로 앞부분과 마지막 프로젝트 뒤는 자유 스크롤
        if (value < first * 0.6) return;
        if (value > last + (TAIL * 0.4) / total) return;
        const nearest = stops.reduce((closest, stop) =>
          Math.abs(stop - value) < Math.abs(closest - value) ? stop : closest,
        );
        const y = trigger.start + nearest * (trigger.end - trigger.start);
        if (Math.abs(y - window.scrollY) > 2) scrollToY(y, 0.5);
      };
      ScrollTrigger.addEventListener("scrollEnd", snapToNearest);
      render();

      scrollToIndexRef.current = (index: number) => {
        const trigger = tween.scrollTrigger;
        if (!trigger) return;
        const y = trigger.start + stops[index] * (trigger.end - trigger.start);
        scrollToY(y, 0.9);
      };

      return () => {
        renderStageRef.current = null;
        scrollToIndexRef.current = null;
        playingRef.current = -1;
        setPlaying(-1);
        ScrollTrigger.removeEventListener("scrollEnd", snapToNearest);
        rootEl.style.scrollBehavior = previousScrollBehavior;
        gsap.set(
          [
            heading,
            filterBar,
            list,
            glowA,
            glowB,
            ...ringItems,
            ...titles,
            ...cards,
            ...metas,
            ...lefts,
          ].filter(Boolean),
          { clearProps: "transform,opacity,visibility,pointerEvents" },
        );
      };
    });

    // 폰트·이미지가 늦게 들어와 위쪽 높이가 바뀌어도 구간이 맞도록
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    // 모션 엔진은 load 뒤에 도착할 수 있으므로 한 번 더 맞춘다
    refresh();

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, [motion, showcaseProjects, COUNT]);

  // 필터 변경 후 입장(staggered bounce) + 잔류 카드 FLIP 재배치
  useLayoutEffect(() => {
    const pending = pendingEnterRef.current;
    if (!pending) return;
    pendingEnterRef.current = null;

    const section = sectionRef.current;
    if (!section || !motion || prefersReducedMotion()) {
      if (section) resetFilterMotionStyles(section);
      return;
    }

    // 이전 전환이 끊기며 남은 중간 상태를 지우고, 새 등장 애니메이션을 처음 상태부터 시작한다
    resetFilterMotionStyles(section);

    const { gsap } = motion;
    const isDesktop = window.matchMedia(DESKTOP_QUERY).matches;
    const tl = gsap.timeline({
      onComplete: () => {
        flipOverridesRef.current.clear();
        // 최종적으로 보이는 카드는 불투명도 1, transform 없음으로 맞춘다
        resetFilterMotionStyles(section);
        renderStageRef.current?.();
      },
    });
    activeTimelineRef.current = tl;

    // 1) 데스크톱 링 인트로 뷰: 잔류 카드 원호 FLIP + 신규 카드 순차 바운스 입장
    if (isDesktop && pending.wasInIntro) {
      renderStageRef.current?.();

      const ringItems = Array.from(
        section.querySelectorAll<HTMLElement>(".pj-ring-item"),
      );
      const enteringAnims: HTMLElement[] = [];

      ringItems.forEach((item) => {
        const slug = item.dataset.slug ?? "";
        const animEl = item.querySelector<HTMLElement>(".pj-ring-anim");
        const targetPose = ringPosesRef.current.get(slug);
        const prevPose = pending.prevRingPoses.get(slug);

        if (pending.enteringSlugs.has(slug)) {
          if (animEl) enteringAnims.push(animEl);
        } else if (prevPose && targetPose) {
          // 잔류 카드 FLIP: 이전 원형 좌표/각도에서 새 원형 좌표/각도로 부드럽게 이동
          let deltaRot = targetPose.rot - prevPose.rot;
          if (deltaRot > Math.PI) deltaRot -= Math.PI * 2;
          if (deltaRot < -Math.PI) deltaRot += Math.PI * 2;
          const proxy = {
            x: prevPose.x,
            y: prevPose.y,
            rot: prevPose.rot,
            scale: prevPose.scale,
          };
          flipOverridesRef.current.set(slug, { ...proxy });
          tl.to(
            proxy,
            {
              x: targetPose.x,
              y: targetPose.y,
              rot: prevPose.rot + deltaRot,
              scale: targetPose.scale,
              duration: 0.26,
              ease: "power2.out",
              onUpdate: () => {
                flipOverridesRef.current.set(slug, { ...proxy });
                renderStageRef.current?.();
              },
            },
            0,
          );
        }
      });

      if (enteringAnims.length > 0) {
        const stagger = Math.min(0.02, 0.1 / enteringAnims.length);
        const enterStart = pending.prevRingPoses.size > 0 ? 0.02 : 0;
        tl.fromTo(
          enteringAnims,
          { opacity: 0, scale: 0.45, y: 26 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.3,
            stagger,
            ease: "back.out(1.257)",
            clearProps: "transform,opacity",
          },
          enterStart,
        );
      }

      renderStageRef.current?.();
      return;
    }

    // 2) 데스크톱 확대 무대 및 모바일(390px): 활성 카드·메타·목록 순차 바운스 입장
    const activeIdx = Math.min(activeRef.current, Math.max(0, COUNT - 1));
    const activeCardAnim = section.querySelector<HTMLElement>(
      ".pj-item:nth-child(" + (activeIdx + 1) + ") .pj-card-anim",
    );
    const activeMeta = section.querySelector<HTMLElement>(
      ".pj-item:nth-child(" + (activeIdx + 1) + ") .pj-meta",
    );
    const listButtons = Array.from(
      section.querySelectorAll<HTMLElement>(".pj-list-button"),
    );

    if (activeCardAnim) {
      tl.fromTo(
        activeCardAnim,
        { opacity: 0, scale: 0.78, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.44,
          ease: "back.out(1.195)",
          clearProps: "transform,opacity",
        },
        0,
      );
    }

    if (activeMeta) {
      tl.fromTo(
        activeMeta,
        { y: 16 },
        {
          y: 0,
          duration: 0.34,
          ease: "power2.out",
          clearProps: "transform",
        },
        0.06,
      );
    }

    if (isDesktop && listButtons.length > 0) {
      const enteringButtons = listButtons.filter((btn) =>
        pending.enteringSlugs.has(btn.dataset.slug ?? ""),
      );
      if (enteringButtons.length > 0) {
        const stagger = Math.min(0.035, 0.22 / enteringButtons.length);
        tl.fromTo(
          enteringButtons,
          { opacity: 0, x: 14 },
          {
            opacity: 1,
            x: 0,
            duration: 0.32,
            stagger,
            ease: "back.out(1.102)",
            clearProps: "transform,opacity",
          },
          0.04,
        );
      }
    }
  }, [renderedFilter, motion, COUNT]);

  // 필터 선택 핸들러: 퇴장(stagger) → 상태 교체 → FLIP + 바운스 입장
  const selectFilter = useCallback(
    (nextFilter: ProjectFilterId) => {
      if (nextFilter === selectedFilter) return;

      // URL ?projects= 쿼리 반영 (정적 내보내기 호환, 클라이언트 전용)
      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        if (nextFilter === DEFAULT_PROJECT_FILTER) {
          url.searchParams.delete(PROJECT_FILTER_QUERY_KEY);
        } else {
          url.searchParams.set(PROJECT_FILTER_QUERY_KEY, nextFilter);
        }
        window.history.replaceState(null, "", url.toString());
      }

      setSelectedFilter(nextFilter);

      // 진행 중인 이전 전환이 있으면 즉시 정리
      const myId = ++transitionIdRef.current;
      activeTimelineRef.current?.kill();
      activeTimelineRef.current = null;
      flipOverridesRef.current.clear();
      pendingEnterRef.current = null;

      const section = sectionRef.current;
      // 끊긴 전환이 남긴 반투명·축소 상태를 먼저 되돌린다
      if (section) resetFilterMotionStyles(section);
      const currentList = filterShowcaseProjects(allProjects, renderedFilter);
      const nextList = filterShowcaseProjects(allProjects, nextFilter);

      // reduced-motion 또는 모션 엔진 미준비: 즉시 교체
      if (!section || !motion || prefersReducedMotion()) {
        pendingEnterRef.current = null;
        activeRef.current = 0;
        setActive(0);
        setRenderedFilter(nextFilter);
        return;
      }

      const { gsap } = motion;
      const currentSlugs = new Set(currentList.map((p) => p.slug));
      const nextSlugs = new Set(nextList.map((p) => p.slug));
      const leavingSlugs = new Set(
        currentList.filter((p) => !nextSlugs.has(p.slug)).map((p) => p.slug),
      );
      const enteringSlugs = new Set(
        nextList.filter((p) => !currentSlugs.has(p.slug)).map((p) => p.slug),
      );

      const isDesktop = window.matchMedia(DESKTOP_QUERY).matches;
      const wasInIntro = isDesktop && inIntroRef.current;

      const snapshotAndSwap = () => {
        if (transitionIdRef.current !== myId) return;
        const prevRingPoses = new Map<string, RingPose>();
        ringPosesRef.current.forEach((pose, slug) => {
          if (nextSlugs.has(slug)) {
            prevRingPoses.set(slug, { ...pose });
          }
        });
        pendingEnterRef.current = {
          enteringSlugs,
          prevRingPoses,
          wasInIntro,
        };
        activeRef.current = 0;
        setActive(0);
        setRenderedFilter(nextFilter);
      };

      // 퇴장 애니메이션 대상 수집
      if (wasInIntro) {
        const leavingAnims = Array.from(
          section.querySelectorAll<HTMLElement>(".pj-ring-item"),
        )
          .filter((el) => leavingSlugs.has(el.dataset.slug ?? ""))
          .map((el) => el.querySelector<HTMLElement>(".pj-ring-anim"))
          .filter((el): el is HTMLElement => Boolean(el));

        if (leavingAnims.length === 0) {
          snapshotAndSwap();
          return;
        }

        const stagger = Math.min(0.02, 0.06 / leavingAnims.length);
        const exitTl = gsap.timeline({ onComplete: snapshotAndSwap });
        activeTimelineRef.current = exitTl;
        exitTl.to(leavingAnims, {
          opacity: 0,
          scale: 0.52,
          y: 22,
          duration: 0.14,
          stagger,
          ease: "power2.in",
        });
        return;
      }

      // 데스크톱 확대 무대 또는 모바일(390px): 활성 카드가 퇴장할 때 먼저 빠지고 교체
      const activeIdx = Math.min(
        activeRef.current,
        Math.max(0, currentList.length - 1),
      );
      const activeCardAnim = section.querySelector<HTMLElement>(
        ".pj-item:nth-child(" + (activeIdx + 1) + ") .pj-card-anim",
      );
      const leavingButtons = isDesktop
        ? Array.from(
            section.querySelectorAll<HTMLElement>(".pj-list-button"),
          ).filter((btn) => leavingSlugs.has(btn.dataset.slug ?? ""))
        : [];

      const exitTargets: HTMLElement[] = [];
      if (activeCardAnim && leavingSlugs.size > 0) {
        exitTargets.push(activeCardAnim);
      }

      if (exitTargets.length === 0 && leavingButtons.length === 0) {
        snapshotAndSwap();
        return;
      }

      const exitTl = gsap.timeline({ onComplete: snapshotAndSwap });
      activeTimelineRef.current = exitTl;
      if (exitTargets.length > 0) {
        exitTl.to(
          exitTargets,
          {
            opacity: 0,
            scale: 0.86,
            y: 22,
            duration: 0.2,
            ease: "power2.in",
          },
          0,
        );
      }
      if (leavingButtons.length > 0) {
        const stagger = Math.min(0.03, 0.16 / leavingButtons.length);
        exitTl.to(
          leavingButtons,
          {
            opacity: 0,
            x: -12,
            duration: 0.18,
            stagger,
            ease: "power2.in",
          },
          0,
        );
      }
    },
    [allProjects, motion, renderedFilter, selectedFilter],
  );

  const handleFilterKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      const last = PROJECT_FILTERS.length - 1;
      let next: number | null = null;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        next = index === last ? 0 : index + 1;
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        next = index === 0 ? last : index - 1;
      } else if (event.key === "Home") {
        next = 0;
      } else if (event.key === "End") {
        next = last;
      }
      if (next === null) return;
      event.preventDefault();
      selectFilter(PROJECT_FILTERS[next].id);
      filterButtonRefs.current[next]?.focus();
    },
    [selectFilter],
  );

  /** 목록 클릭·패널 포커스: 해당 프로젝트 위치로 스크롤 */
  const goToProject = useCallback(
    (index: number) => {
      if (scrollToIndexRef.current) {
        scrollToIndexRef.current(index);
        return;
      }
      document
        .getElementById("project-" + showcaseProjects[index].slug)
        ?.scrollIntoView({ block: "start" });
    },
    [showcaseProjects],
  );

  /** 보이지 않는 프로젝트의 링크로 포커스가 가면 그 프로젝트를 화면에 올린다 */
  const handlePanelFocus = useCallback((index: number) => {
    if (scrollToIndexRef.current && index !== activeRef.current) {
      scrollToIndexRef.current(index);
    }
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="pj on-slate"
      data-nav-tone="dark"
      aria-labelledby="projects-heading"
      style={{ "--pj-n": COUNT } as React.CSSProperties}
    >
      <div className="pj-stage">
        <div className="pj-glow pj-glow-a" aria-hidden="true" />
        <div className="pj-glow pj-glow-b" aria-hidden="true" />

        <div className="pj-inner">
          <div className="pj-heading-wrap">
            <h2 ref={headingRef} id="projects-heading" className="pj-heading">
              프로젝트
            </h2>
          </div>

          {/* 프로젝트 분류 필터 (Work / Side Projects / Training / All) */}
          <div className="pj-filter-bar">
            <div
              className="pj-filter-group"
              role="group"
              aria-label="프로젝트 분류 필터"
            >
              {PROJECT_FILTERS.map((option, index) => {
                const isSelected = option.id === selectedFilter;
                return (
                  <button
                    key={option.id}
                    ref={(el) => {
                      filterButtonRefs.current[index] = el;
                    }}
                    type="button"
                    className="pj-filter-btn"
                    aria-pressed={isSelected}
                    onClick={() => selectFilter(option.id)}
                    onKeyDown={(event) => handleFilterKeyDown(event, index)}
                  >
                    <span lang="en">{option.label}</span>
                    <span className="pj-filter-badge" aria-hidden="true">
                      {filterCounts[option.id]}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="pj-filter-count" role="status" aria-live="polite">
              <span lang="en">{selectedFilterOption.label}</span> 프로젝트{" "}
              {selectedCount}개
            </p>
          </div>

          {/* 섹션 진입 인트로용 썸네일 링. 누르면 아래 쇼케이스가 그 프로젝트로 이동한다 */}
          <div className="pj-ring">
            {showcaseProjects.map((project, index) => (
              <button
                key={project.slug}
                type="button"
                className="pj-ring-item"
                data-slug={project.slug}
                aria-label={project.shortName + " 보기"}
                onClick={() => goToProject(index)}
                onPointerEnter={handleTiltEnter}
                onPointerMove={onRingTiltMove}
                onPointerLeave={handleTiltLeave}
              >
                <span className="pj-ring-anim">
                  <span className="pj-ring-surface">
                    <span className="pj-ring-float">
                      {project.image ? (
                        <CommonImage
                          src={project.image}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="pj-ring-name">{project.shortName}</span>
                      )}
                      <span className="pj-ring-glare" aria-hidden="true" />
                      {/* 누를 수 있다는 표시. 데스크톱은 hover·focus 때, 터치 기기는 항상 보인다(CSS) */}
                      <span className="pj-ring-hint" aria-hidden="true">
                        자세히 보기
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className="pj-items">
            {showcaseProjects.map((project, index) => {
              const headingId = "project-" + project.slug + "-title";
              return (
                <article
                  key={project.slug}
                  id={"project-" + project.slug}
                  className="pj-item"
                  aria-labelledby={headingId}
                  onFocus={() => handlePanelFocus(index)}
                >
                  <p
                    className="pj-title"
                    aria-hidden="true"
                    data-long={
                      project.shortName.length > LONG_NAME_LENGTH ? "" : undefined
                    }
                    style={
                      {
                        "--pj-len": titleWidthEm(project.shortName),
                      } as React.CSSProperties
                    }
                  >
                    {project.shortName}
                  </p>

                  {/* 카드 오른쪽: 기간, 프로젝트명, 역할 */}
                  <div className="pj-meta">
                    <p className="pj-index" aria-hidden="true">
                      {pad(index + 1)} / {pad(COUNT)}
                    </p>
                    <p className="pj-period">{project.period}</p>
                    <h3 id={headingId} className="pj-name">
                      {project.title}
                    </h3>
                    {project.roleParts.length > 0 ? (
                      <ul className="pj-roles" aria-label="역할">
                        {project.roleParts.map((part) => (
                          <li key={part}>{part}</li>
                        ))}
                      </ul>
                    ) : null}
                    <Link
                      href={project.href}
                      className={textLinkClass + " mt-2"}
                      {...analyticsAttrs("project_open", {
                        slug: project.slug,
                        source: "showcase",
                      })}
                    >
                      {project.shortName} 사례 보기
                    </Link>
                  </div>

                  {/* 왼쪽: 역할과 주요 성과 최대 3개 (모바일에서는 숨김) */}
                  <div className="pj-left">
                    {project.roleParts.length > 0 ? (
                      <>
                        <p className="pj-label">역할</p>
                        <p className="pj-left-role">
                          {project.roleParts.map((part) => (
                            <span key={part} className="block">
                              {part}
                            </span>
                          ))}
                        </p>
                      </>
                    ) : null}
                    {project.bullets.length > 0 ? (
                      <>
                        <p className="pj-label mt-6">주요 성과</p>
                        <ul className="pj-bullets">
                          {project.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </>
                    ) : null}
                  </div>

                  <div
                    className="pj-card"
                    style={{ "--i": index } as React.CSSProperties}
                    onPointerEnter={handleTiltEnter}
                    onPointerMove={onCardTiltMove}
                    onPointerLeave={handleTiltLeave}
                  >
                    <div className="pj-card-anim">
                      <div className="pj-card-surface">
                        <div className="pj-card-float">
                          <ProjectMedia
                            thumbnail={project.image}
                            gif={project.gif}
                            playing={index === playing}
                            alt={project.title + " 화면"}
                          >
                            {/* 썸네일이 없는 프로젝트: 가짜 이미지를 만들지 않고 이름만 둔다 */}
                            <span className="pj-card-name" aria-hidden="true">
                              {project.shortName}
                            </span>
                          </ProjectMedia>
                          <span className="pj-card-glare" aria-hidden="true" />
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 맨 오른쪽: 프로젝트 목록. 스크롤과 동기화되고, 누르면 해당 프로젝트로 이동 */}
          <nav className="pj-list" aria-label="프로젝트 목록">
            <ol>
              {showcaseProjects.map((project, index) => (
                <li key={project.slug}>
                  <button
                    type="button"
                    className="pj-list-button"
                    data-slug={project.slug}
                    aria-pressed={index === active}
                    onClick={() => goToProject(index)}
                  >
                    {project.shortName}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );
}
