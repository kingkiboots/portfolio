"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
import type { ShowcaseProject } from "../model/showcase-projects";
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

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * 프로젝트 쇼케이스 (reelfolio Viscose 템플릿의 연출을 스크롤로 옮긴 것).
 * - 모션 모드: 무대가 고정되고, 스크롤 진행도로 링 인트로 → 카드 스택 전환을 그린다.
 * - 정적 모드(reduced-motion, JS 꺼짐): 같은 DOM이 세로 목록으로 보인다.
 * 텍스트는 전부 DOM이고, 여기에는 WebGL이 없다(배경 글로우는 CSS).
 * gif: 확대 전이거나 현재 슬라이드가 아닌 카드는 정지 썸네일이고, 확대된 뒤 현재 슬라이드가 된 카드만
 * gif를 불러와 재생한다(호버와 무관, 모바일도 같다). 정적 모드에서는 썸네일만 보인다.
 */
export function ProjectShowcaseStage({
  projects: showcaseProjects,
}: {
  projects: ShowcaseProject[];
}) {
  const COUNT = showcaseProjects.length;
  const sectionRef = useRef<HTMLElement>(null);
  useSectionView(sectionRef, "projects");
  const motion = useMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  useTitleReveal(headingRef, { trigger: sectionRef, start: "top 55%" });
  const scrollToIndexRef = useRef<((index: number) => void) | null>(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  /** gif를 재생할 카드. 확대 전·섹션 밖·정적 모드에서는 -1 */
  const playingRef = useRef(-1);
  const [playing, setPlaying] = useState(-1);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !motion) return;
    const { gsap, ScrollTrigger, scrollToY } = motion;

    const all = <T extends HTMLElement>(selector: string) =>
      Array.from(section.querySelectorAll<T>(selector));

    const mm = gsap.matchMedia();
    mm.add({ motion: MOTION_QUERY, desktop: DESKTOP_QUERY }, (context) => {
      const { motion, desktop } = context.conditions as {
        motion: boolean;
        desktop: boolean;
      };
      if (!motion) return;

      const heading = section.querySelector<HTMLElement>(".pj-heading");
      const list = section.querySelector<HTMLElement>(".pj-list");
      const glowA = section.querySelector<HTMLElement>(".pj-glow-a");
      const glowB = section.querySelector<HTMLElement>(".pj-glow-b");
      const ringItems = all(".pj-ring-item");
      const titles = all(".pj-title");
      const cards = all(".pj-card");
      const metas = all(".pj-meta");
      const lefts = all(".pj-left");

      const intro = desktop ? INTRO_DESKTOP : INTRO_MOBILE;
      const total = intro + (COUNT - 1) + TAIL;
      const stops = showcaseProjects.map((_, index) => (intro + index) / total);
      const state = { p: 0 };
      /** 무대가 화면에 고정되어 있는 동안만 true (섹션을 지나가면 gif를 멈춘다) */
      let onStage = false;
      // 활성 항목을 따라 목록이 움직이는 폭. 항목이 많아도 전체 이동이 60px을 넘지 않게 한다
      const listStep = Math.min(10, 60 / Math.max(1, COUNT - 1));

      // CSS의 scroll-behavior: smooth 는 scrub·snap·ScrollTo와 겹쳐 버벅이므로 모션 중에는 끈다
      const root = document.documentElement;
      const previousScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";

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
        const f0 = Math.min(COUNT - 1, Math.max(0, f));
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
        ringItems.forEach((item, index) => {
          const angle = (index / COUNT) * Math.PI * 2 - Math.PI / 2 + ringRotation;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          item.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${(angle + Math.PI / 2).toFixed(3)}rad) scale(${(1 + zoom * 1.2).toFixed(3)})`;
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
            ? `scale(${(1 + zoom * 2.2).toFixed(3)})`
            : "";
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
          card.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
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
          title.style.transform = `translate3d(0, ${shiftPx.toFixed(1)}px, 0)`;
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
          list.style.transform = `translate3d(0, calc(-50% + ${(-(f0 - (COUNT - 1) / 2) * listStep).toFixed(1)}px), 0)`;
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
        scrollToIndexRef.current = null;
        playingRef.current = -1;
        setPlaying(-1);
        ScrollTrigger.removeEventListener("scrollEnd", snapToNearest);
        root.style.scrollBehavior = previousScrollBehavior;
        gsap.set(
          [heading, list, glowA, glowB, ...ringItems, ...titles, ...cards, ...metas, ...lefts].filter(Boolean),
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

  /** 목록 클릭·패널 포커스: 해당 프로젝트 위치로 스크롤 */
  const goToProject = useCallback((index: number) => {
    if (scrollToIndexRef.current) {
      scrollToIndexRef.current(index);
      return;
    }
    document
      .getElementById(`project-${showcaseProjects[index].slug}`)
      ?.scrollIntoView({ block: "start" });
  }, [showcaseProjects]);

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

          {/* 섹션 진입 인트로용 썸네일 링. 누르면 아래 쇼케이스가 그 프로젝트로 이동한다 */}
          <div className="pj-ring">
            {showcaseProjects.map((project, index) => (
              <button
                key={project.slug}
                type="button"
                className="pj-ring-item"
                aria-label={`${project.shortName} 보기`}
                onClick={() => goToProject(index)}
              >
                {project.image ? (
                  <CommonImage
                    src={project.image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="pj-ring-name">{project.shortName}</span>
                )}
                {/* 누를 수 있다는 표시. 데스크톱은 hover·focus 때, 터치 기기는 항상 보인다(CSS) */}
                <span className="pj-ring-hint" aria-hidden="true">
                  자세히 보기
                </span>
              </button>
            ))}
          </div>

          <div className="pj-items">
            {showcaseProjects.map((project, index) => {
              const headingId = `project-${project.slug}-title`;
              return (
                <article
                  key={project.slug}
                  id={`project-${project.slug}`}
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
                      { "--pj-len": titleWidthEm(project.shortName) } as React.CSSProperties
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
                      className={`${textLinkClass} mt-2`}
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
                  >
                    <ProjectMedia
                      thumbnail={project.image}
                      gif={project.gif}
                      playing={index === playing}
                      alt={`${project.title} 화면`}
                    >
                      {/* 썸네일이 없는 프로젝트: 가짜 이미지를 만들지 않고 이름만 둔다 */}
                      <span className="pj-card-name" aria-hidden="true">
                        {project.shortName}
                      </span>
                    </ProjectMedia>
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
