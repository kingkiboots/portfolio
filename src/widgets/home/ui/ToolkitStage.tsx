"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  clamp01,
  DESKTOP_QUERY,
  easeOut,
  lerp,
  MOTION_QUERY,
  range,
} from "@/shared/lib/motion";
import {
  registerPreload,
  useBoot,
} from "@/shared/lib/motion-runtime";
import { useTitleReveal } from "@/shared/lib/use-title-reveal";
import { useSectionView } from "@/shared/lib/analytics/use-section-view";
import { animateBackdrop } from "../model/backdrop-stage";
import type { ToolkitGroup, ToolkitTone } from "../model/toolkit-groups";
import { CanvasBoundary } from "./canvas/CanvasBoundary";
import { TechGlyph } from "./TechGlyph";

// 3D 아이콘 층(three/R3F)은 클라이언트에서만, 로딩 오버레이 동안 미리 받아 둔다
const TechIconsCanvas = dynamic(() => import("./canvas/TechIconsCanvas"), {
  ssr: false,
});
registerPreload(() => import("./canvas/TechIconsCanvas"));

/** 묶음(폴더) 수. skillGroups는 네 묶음이고 안무의 지연·기울기 표도 네 장 기준이다 */
const COUNT = 4;

// 스크롤 구간(뷰포트 높이 단위). app/globals.css의 .fo 높이 식과 같은 값이다.
/** 앞머리: 배경 글자가 제자리로 가는 동안 카드가 아래에서 올라오기 시작한다 */
const LEAD = 0.5;
/** 네 장이 함께 올라와 부채로 자리 잡는 구간 */
const RISE = 0.55;
/** 폴더 한 장이 열려 있는 구간 */
const OPEN = 0.6;
const TAIL = 0.35;
const TOTAL = LEAD + RISE + COUNT * OPEN + TAIL;

// 함께 올라오되 장마다 출발 시점·걸리는 길이·처음 기울기가 조금씩 다르다 (앞머리 뒤의 위치 q 기준)
const RISE_DELAY = [0, 0.07, 0.03, 0.11];
const RISE_SPAN = [0.5, 0.56, 0.47, 0.6];
const RISE_TILT = [-26, 14, -18, 24];
/** 부채로 앉았을 때의 기울기(도)와 높이(카드 크기 대비). 둘째 장이 가장 높고 오른쪽이 왼쪽을 덮는다 */
const FAN_TILT = [-9, -3, 4, 9];
const FAN_LIFT = [0, -0.16, -0.05, -0.11];
/** 열리고 닫히는 데 쓰는 길이. 이웃 폴더와 겹쳐서, 하나가 닫히는 동안 다음이 열린다 */
const OPEN_RAMP = 0.2;
/** 폴더가 열릴 때 오른쪽/왼쪽 이웃이 비켜나는 거리 (카드 크기 대비) */
const OPEN_SHIFT_RIGHT = 0.32;
const OPEN_SHIFT_LEFT = 0.06;

/** k번째 폴더가 완전히 열려 있는 위치(q). 클릭하면 여기로 간다 */
const openCenter = (index: number) => RISE + index * OPEN + OPEN / 2;

/** k번째 폴더가 열린 정도(0~1). 첫 장은 부채가 앉은 뒤 열리고, 마지막 장은 끝까지 열려 있다 */
function openAmount(q: number, index: number) {
  const begin = RISE + index * OPEN;
  const end = begin + OPEN;
  const rising = range(q, begin - OPEN_RAMP * 0.25, begin + OPEN_RAMP * 0.75);
  const falling =
    index === COUNT - 1
      ? 0
      : range(q, end - OPEN_RAMP * 0.25, end + OPEN_RAMP * 0.75);
  return clamp01(rising - falling);
}

/** 살짝 넘쳤다가 돌아오는 이징 (스프링 느낌). 스크롤 위치에 묶여 있어 되감아도 같은 모양이다 */
function backOut(t: number, overshoot = 1.70158) {
  const u = t - 1;
  return 1 + (overshoot + 1) * u * u * u + overshoot * u * u;
}

/** 묶음을 나타내는 선 아이콘. 모두 24 격자, 같은 굵기, 둥근 끝. 상표가 아니다 */
function ToneIcon({ tone }: { tone: ToolkitTone }) {
  return (
    <svg
      className="fo-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {tone === "front" ? (
        // 화면
        <>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4" />
        </>
      ) : null}
      {tone === "build" ? (
        // 상자(번들)
        <>
          <path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" />
          <path d="M3 8l9 5 9-5M12 13v8" />
        </>
      ) : null}
      {tone === "quality" ? (
        // 문서
        <>
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5M9 13h6M9 17h6" />
        </>
      ) : null}
      {tone === "etc" ? (
        // 격자와 더하기
        <>
          <rect x="4" y="4" width="6" height="6" rx="1" />
          <rect x="14" y="4" width="6" height="6" rx="1" />
          <rect x="4" y="14" width="6" height="6" rx="1" />
          <path d="M17 14v6M14 17h6" />
        </>
      ) : null}
    </svg>
  );
}

/**
 * 기술. 묶음 네 개가 색이 다른 카드(폴더)다.
 * 1) 네 장이 한꺼번에 아래에서 올라온다. 장마다 각도와 속도가 조금씩 달라, 넘쳤다 돌아오며 겹친 부채로 앉는다.
 * 2) 이어서 스크롤하면 한 장씩 차례로 열린다. 열린 폴더는 들리고 커지며 그 묶음의 아이콘이 위로 튀어 올라오고,
 *    앞의 폴더는 닫히며 아이콘이 들어간다.
 * 폴더를 누르면 그 폴더가 열려 있는 스크롤 위치로 간다(스크롤과 클릭이 같은 상태를 가리킨다).
 * 열린 폴더의 기술 아이콘은 3D 층(TechIconsCanvas)이 섹션 위쪽 공간 전체에 높이와 깊이를 달리해 흩어 놓는다.
 * 같은 목록이 DOM(.fo-items)에도 있다: 3D가 켜지면 화면에서만 숨기고(보조기술은 계속 읽는다),
 * 3D가 없으면(모바일, reduced-motion, WebGL 실패) 그 목록이 그대로 보인다.
 * 묶음 이름·항목·쓴 프로젝트는 skillGroups 그대로다(아이콘만 서버에서 붙여 온다).
 */
export function ToolkitStage({ groups }: { groups: ToolkitGroup[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionView(sectionRef, "skills");
  const backdropRef = useRef<HTMLParagraphElement>(null);
  const scrollToIndexRef = useRef<((index: number) => void) | null>(null);
  const openRef = useRef<number | null>(null);
  /** 3D 층과 나누는 값: 묶음별 열린 정도, 폴더 가운데의 화면 좌표 */
  const opensRef = useRef<number[]>([]);
  const originsRef = useRef<Array<{ x: number; y: number }>>([]);
  const use3dRef = useRef(false);
  const { ready: bootReady, runtime } = useBoot();
  const motion = bootReady ? runtime : null;
  /** 안무가 켜져 있는지(데스크톱 + 모션), 섹션이 화면 근처인지, 3D 층이 그릴 준비가 됐는지 */
  const [staged, setStaged] = useState(false);
  const [near, setNear] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const handleCanvasReady = useCallback(() => setCanvasReady(true), []);
  const show3d = staged && near;
  const use3d = show3d && canvasReady;
  use3dRef.current = use3d;

  // 화면 근처에 있을 때만 3D 층을 올린다(멀어지면 내려서 GPU를 쉬게 한다)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setNear(entry.isIntersecting);
        if (!entry.isIntersecting) setCanvasReady(false);
      },
      { rootMargin: "30% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  /** 열려 있는 폴더 번호. 아직 아무것도 안 열렸으면 -1, 정적 모드(안무 없음)에서는 null */
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useTitleReveal(backdropRef, {
    trigger: sectionRef,
    decorative: true,
    start: "top 60%",
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !motion) return;
    const { gsap, scrollToY } = motion;

    const mm = gsap.matchMedia();
    mm.add(`${MOTION_QUERY} and ${DESKTOP_QUERY}`, () => {
      setStaged(true);
      const groupEls = Array.from(
        section.querySelectorAll<HTMLElement>(".fo-group"),
      );
      const cards = groupEls.map((group) =>
        group.querySelector<HTMLElement>(".fo-card"),
      );
      const itemSets = groupEls.map((group) =>
        Array.from(group.querySelectorAll<HTMLElement>(".fo-item")),
      );
      const backdrop = section.querySelector<HTMLElement>(".fo-backdrop");
      const stage = section.querySelector<HTMLElement>(".fo-stage");
      const state = { p: 0 };

      // 배경 글자는 카드와 다른 타임라인(더 긴 scrub, 느린 패럴랙스)으로 따로 움직인다
      const resetBackdrop =
        backdrop && stage ? animateBackdrop(gsap, backdrop, stage, section) : null;

      const render = () => {
        const q = state.p * TOTAL - LEAD;
        const stageHeight = stage?.clientHeight ?? window.innerHeight;
        let mostOpen = -1;
        let mostOpenAmount = 0.5;
        const opens = cards.map((_, index) => easeOut(openAmount(q, index)));
        const stageRect = stage?.getBoundingClientRect();
        const in3d = use3dRef.current;

        cards.forEach((card, index) => {
          const group = groupEls[index];
          if (!card) return;
          const size = card.offsetWidth;

          // 1) 함께 올라와 부채로 앉는다
          const riseRaw = range(
            q,
            RISE_DELAY[index] - 0.3,
            RISE_DELAY[index] - 0.3 + RISE_SPAN[index],
          );
          const rise = backOut(riseRaw, 1.9);
          // 2) 차례가 오면 열린다: 똑바로 서며 들리고 커진다
          const open = openAmount(q, index);
          const lift = easeOut(open);
          if (open > mostOpenAmount) {
            mostOpen = index;
            mostOpenAmount = open;
          }

          const y =
            (1 - rise) * stageHeight * 0.9 +
            FAN_LIFT[index] * size * (1 - lift) -
            lift * size * 0.34;
          const tilt =
            lerp(RISE_TILT[index], FAN_TILT[index], clamp01(rise)) * (1 - lift);
          const scale = lerp(lerp(0.86, 1, clamp01(rise)), 1.06, lift);
          // 열린 폴더가 이웃의 알약 라벨을 덮지 않게, 오른쪽 장들은 옆으로 비켜 주고 왼쪽 장들은 조금만 물러난다
          let x = 0;
          opens.forEach((amount, other) => {
            if (other < index) x += amount * size * OPEN_SHIFT_RIGHT;
            if (other > index) x -= amount * size * OPEN_SHIFT_LEFT;
          });
          card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          // 열린 폴더가 맨 위로 온다. 닫혀 있을 때는 오른쪽이 왼쪽을 덮는다
          group.style.zIndex = String(open > 0.3 ? 30 : 1 + index);

          // 3D 층에 넘길 값: 이 폴더가 열린 정도와, 아이콘이 튀어나올 자리(폴더 가운데)
          opensRef.current[index] = open;
          if (stageRect) {
            const rect = card.getBoundingClientRect();
            originsRef.current[index] = {
              x: rect.left + rect.width / 2 - stageRect.left,
              y: rect.top + rect.height * 0.3 - stageRect.top,
            };
          }

          // DOM 아이콘(3D가 없을 때의 대체): 폴더 위에서 카드에 가까운 것부터 튀어 올라온다.
          // 3D가 켜져 있으면 손대지 않는다(화면에서는 CSS가 숨기고, 보조기술은 목록을 그대로 읽는다)
          const items = itemSets[index];
          items.forEach((item, itemIndex) => {
            if (in3d) {
              if (item.style.transform) item.removeAttribute("style");
              return;
            }
            const order = items.length - 1 - itemIndex;
            const rawPop = clamp01((open * 1.7 - order * 0.09) / 0.75);
            const pop = backOut(rawPop, 2.6);
            item.style.transform = `translate3d(0, ${((1 - pop) * 70).toFixed(1)}px, 0) scale(${Math.max(0, pop).toFixed(3)})`;
            item.style.opacity = clamp01(rawPop * 3).toFixed(3);
            item.style.visibility = rawPop <= 0 ? "hidden" : "visible";
          });
        });

        if (mostOpen !== openRef.current) {
          openRef.current = mostOpen;
          setOpenIndex(mostOpen);
        }
      };

      const tween = gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
        },
      });
      render();

      scrollToIndexRef.current = (index: number) => {
        const trigger = tween.scrollTrigger;
        if (!trigger) return;
        const progress = clamp01((LEAD + openCenter(index)) / TOTAL);
        scrollToY(trigger.start + progress * (trigger.end - trigger.start), 0.9);
      };

      return () => {
        scrollToIndexRef.current = null;
        openRef.current = null;
        opensRef.current = [];
        setOpenIndex(null);
        setStaged(false);
        setCanvasReady(false);
        resetBackdrop?.();
        groupEls.forEach((group) => {
          group.style.zIndex = "";
        });
        gsap.set([...cards, ...itemSets.flat()].filter(Boolean), {
          clearProps: "transform,opacity,visibility",
        });
      };
    });
    return () => mm.revert();
  }, [motion]);

  /** 폴더를 누르면 그 폴더가 열려 있는 스크롤 위치로 간다 (정적 모드에서는 그 묶음으로 이동) */
  const goToGroup = useCallback((index: number) => {
    if (scrollToIndexRef.current) {
      scrollToIndexRef.current(index);
      return;
    }
    const groups = sectionRef.current?.querySelectorAll(".fo-group");
    groups?.item(index)?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="fo"
      aria-labelledby="skills-heading"
      data-3d={use3d ? "" : undefined}
    >
      <div className="fo-stage">
        <p
          ref={backdropRef}
          className="fo-backdrop backdrop-type"
          aria-hidden="true"
        >
          Tech Stack
        </p>

        {/* 3D 아이콘 층: 배경 글자 위, 폴더 아래. 장식이라 보조기술에는 숨긴다 */}
        {show3d ? (
          <div
            className="fo-canvas"
            data-testid="tech-icons-canvas"
            aria-hidden="true"
          >
            <CanvasBoundary>
              <TechIconsCanvas
                groups={groups}
                opensRef={opensRef}
                originsRef={originsRef}
                onReady={handleCanvasReady}
              />
            </CanvasBoundary>
          </div>
        ) : null}

        <div className="fo-inner">
          {/* 보이는 제목은 두지 않는다. 배경 글자 TECH STACK이 그 일을 하고, 랜드마크 이름만 남긴다 */}
          <h2 id="skills-heading" className="sr-only">
            기술
          </h2>

          <div className="fo-groups">
            {groups.map((group, index) => {
              const { tone } = group;
              return (
                <section
                  key={group.title}
                  className="fo-group"
                  aria-label={group.title}
                  data-tone={tone}
                  style={{ "--i": index } as React.CSSProperties}
                >
                  <div className="fo-card">
                    <h3>
                      <button
                        type="button"
                        className="fo-pill fo-hit"
                        // 정적 모드에서는 모든 묶음이 펼쳐져 있으므로 상태를 붙이지 않는다
                        aria-expanded={
                          openIndex === null ? undefined : index === openIndex
                        }
                        aria-controls={`skills-items-${index}`}
                        onClick={() => goToGroup(index)}
                      >
                        {group.title}
                      </button>
                    </h3>
                    <ToneIcon tone={tone} />
                    <ul
                      className="fo-evidence"
                      aria-label={`${group.title}을 쓴 프로젝트`}
                    >
                      {group.evidence.map((name) => (
                        <li key={name}>{name}</li>
                      ))}
                    </ul>
                  </div>

                  <ul
                    id={`skills-items-${index}`}
                    className="fo-items"
                    data-testid="tech-items"
                    aria-label={`${group.title} 기술`}
                  >
                    {group.items.map((item) => (
                      <li key={item.name} className="fo-item">
                        <span className="fo-disc" aria-hidden="true">
                          <TechGlyph icon={item.icon} />
                        </span>
                        <span className="fo-name">{item.name}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
