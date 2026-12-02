"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { projects } from "@/features/project-card";
import { useMotion } from "@/shared/lib/motion-runtime";
import { clamp01, lerp, MOTION_QUERY } from "@/shared/lib/motion";
import { keyResults, type KeyResult } from "../model/key-results";
import { useTitleReveal } from "@/shared/lib/use-title-reveal";
import { analyticsAttrs } from "@/shared/lib/analytics/attrs";
import { useSectionView } from "@/shared/lib/analytics/use-section-view";
import { animateBackdrop } from "../model/backdrop-stage";
import { resultCharts } from "../model/result-charts";
import { ResultChart } from "./ResultChart";
import { textLinkClass } from "./link-styles";

/** 성과가 속한 프로젝트 이름 (개인 프로젝트는 묶어서 표기) */
function projectNameOf(result: KeyResult) {
  const project = projects.find((item) => item.slug === result.slug);
  return project?.category === "personal" ? "개인 프로젝트" : project?.title;
}

const COUNT = keyResults.length;
// 스크롤 구간(뷰포트 높이 단위). app/globals.css의 .kp 높이 식과 같은 값이다.
/** 앞머리: 배경 글자가 내려가기 시작하는 동안 첫 카드가 겹쳐 올라온다 */
const LEAD = 0.55;
/** 첫 카드가 올라오는 구간 */
const INTRO = 0.4;
const TAIL = 0.5;
/** 가운데에서 또렷하게 멈춰 있는 구간(카드 간격 대비 비율) */
const HOLD = 0.22;

/** 멈춤 구간을 뺀 진행 거리: 가운데 근처에서는 0, 벗어나면 -1~1로 */
function travel(d: number) {
  const magnitude = clamp01((Math.abs(d) - HOLD) / (1 - HOLD));
  return Math.sign(d) * magnitude * magnitude * (3 - 2 * magnitude);
}

/**
 * 핵심 성과 (reelfolio Comet 템플릿의 연출을 스크롤로 옮긴 것).
 * 카드가 아래에서 기울고 흐린 채 휘어 들어와 가운데에서 또렷하게 멈췄다가 위로 날아간다. 한 번에 한 장.
 * 문구와 수치는 key-results.ts의 keyResults 그대로다. 정적 모드에서는 카드가 세로로 쌓인다.
 */
export function AchievementCardsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionView(sectionRef, "summary");
  const motion = useMotion();
  const backdropRef = useRef<HTMLParagraphElement>(null);
  useTitleReveal(backdropRef, {
    trigger: sectionRef,
    decorative: true,
    start: "top 60%",
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !motion) return;
    const { gsap } = motion;

    const mm = gsap.matchMedia();
    mm.add(`${MOTION_QUERY} and (min-width: 768px)`, () => {
      const slots = Array.from(section.querySelectorAll<HTMLElement>(".kp-slot"));
      const backdrop = section.querySelector<HTMLElement>(".kp-backdrop");
      const stage = section.querySelector<HTMLElement>(".kp-stage");
      const total = LEAD + INTRO + (COUNT - 1) + TAIL;
      const state = { p: 0 };

      // 배경 글자는 카드와 다른 타임라인(더 긴 scrub, 느린 패럴랙스)으로 따로 움직인다
      const resetBackdrop =
        backdrop && stage ? animateBackdrop(gsap, backdrop, stage, section) : null;

      // 카드마다 숫자 카운트업 타임라인을 만들어 두고, 카드가 가운데로 오는 정도에 맞춰 진행도를 준다.
      // 막대는 지연 로딩되는 그림이라 타임라인에 묶지 않고, 매 프레임 그 자리에 있는 rect를 직접 키운다.
      const charts = slots.map((slot) =>
        slot.querySelector<HTMLElement>(".kp-chart"),
      );
      const chartTimelines = charts.map((chart) => {
        if (!chart) return null;
        const counters = Array.from(
          chart.querySelectorAll<HTMLElement>("[data-count]"),
        );
        const timeline = gsap.timeline({ paused: true });
        counters.forEach((counter, index) => {
          const target = Number(counter.dataset.count);
          const finalText = target.toLocaleString("ko-KR");
          const count = { value: 0 };
          timeline.to(
            count,
            {
              value: target,
              duration: 0.7,
              ease: "power2.out",
              onUpdate: () => {
                counter.textContent = Math.round(count.value).toLocaleString("ko-KR");
              },
              // 끝에서는 계산값이 아니라 원래 적힌 최종 값을 그대로 쓴다
              onComplete: () => {
                counter.textContent = finalText;
              },
            },
            index * 0.15,
          );
        });
        return timeline;
      });

      /** 막대가 자란 정도(0~1)를 그 차트의 rect에 적용한다. 둘째 막대는 조금 늦게 따라온다 */
      const growBars = (chart: HTMLElement, progress: number) => {
        const horizontal = chart.dataset.chart === "range";
        chart
          .querySelectorAll<SVGRectElement>("svg g > rect")
          .forEach((bar, barIndex) => {
            const t = clamp01((progress - barIndex * 0.18) / 0.82);
            const grown = 1 - Math.pow(1 - t, 3);
            bar.style.transformBox = "fill-box";
            bar.style.transformOrigin = horizontal ? "0% 50%" : "50% 100%";
            bar.style.transform = horizontal
              ? `scaleX(${grown.toFixed(4)})`
              : `scaleY(${grown.toFixed(4)})`;
          });
      };

      const render = () => {
        const pos = state.p * total;
        // 마지막 카드는 날아가지 않고 가운데에 남는다
        const f = Math.min(COUNT - 1, pos - LEAD - INTRO);
        const vh = window.innerHeight;
        const vw = window.innerWidth;

        slots.forEach((slot, index) => {
          const t = travel(f - index); // -1: 아래에서 오는 중, 0: 가운데, 1: 위로 떠남
          const away = Math.abs(t);
          const x = -t * away * vw * 0.1; // 살짝 휘는 궤적
          const y = -t * vh * 0.95;
          slot.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotateX(${(t * 38).toFixed(2)}deg) rotateZ(${(t * -7).toFixed(2)}deg) scale(${lerp(1, 0.86, away).toFixed(3)})`;
          slot.style.filter = away > 0.02 ? `blur(${(away * 9).toFixed(1)}px)` : "";
          slot.style.opacity = clamp01(1.15 - away).toFixed(3);
          slot.style.visibility = away >= 1 ? "hidden" : "visible";
          slot.style.pointerEvents = away < 0.3 ? "auto" : "none";
          slot.style.zIndex = String(10 - Math.round(away * 5));
          // 가운데에 다다르는 동안 막대가 자라고 숫자가 올라간다
          // 멈춤 구간에 들어오면(거의 가운데) 반드시 끝까지 간다. 스크럽이 덜 따라와 0.99에서 멈추는 일이 없게 한다
          const chartProgress =
            away < 0.04 ? 1 : clamp01((1 - away / 0.4) * 0.98);
          chartTimelines[index]?.progress(chartProgress);
          const chart = charts[index];
          if (chart) growBars(chart, chartProgress);
        });

      };

      gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.9,
        },
      });
      render();

      return () => {
        // 정적 모드로 돌아가면 차트와 숫자를 최종 값으로 되돌린다
        chartTimelines.forEach((timeline) => timeline?.progress(1).kill());
        gsap.set(section.querySelectorAll(".kp-chart svg g > rect"), {
          clearProps: "transform,transformOrigin,transformBox",
        });
        gsap.set(slots, {
          clearProps: "transform,opacity,visibility,filter,pointerEvents,zIndex",
        });
        resetBackdrop?.();
      };
    });
    return () => mm.revert();
  }, [motion]);

  return (
    <section
      id="summary"
      ref={sectionRef}
      className="kp"
      aria-labelledby="summary-heading"
      style={{ "--kp-n": COUNT } as React.CSSProperties}
    >
      <div className="kp-stage">
        <p
          ref={backdropRef}
          className="kp-backdrop backdrop-type"
          aria-hidden="true"
        >
          Key <br />
          Performances
        </p>

        {/* 보이는 제목은 두지 않는다. 배경 글자가 그 일을 하고, 랜드마크 이름만 남긴다 */}
        <h2 id="summary-heading" className="sr-only">
          핵심 성과
        </h2>

        <ul className="kp-cards">
          {keyResults.map((result) => (
            <li key={result.value} className="kp-slot">
              <article
                className="kp-card on-slate"
                data-has-chart={resultCharts[result.value] ? "" : undefined}
              >
                <div className="kp-card-text">
                  <p className="kp-value">{result.value}</p>
                  <p className="mt-5 max-w-xl text-lg text-pretty sm:text-xl">
                    {result.label}
                  </p>
                  <p className="text-subtle mt-1 text-base">
                    {projectNameOf(result)}
                  </p>
                  {/* 차트가 없는 카드의 주석은 설명 아래에 둔다 */}
                  {result.note && !resultCharts[result.value] ? (
                    <p className="text-subtle mt-1 text-sm">※ {result.note}</p>
                  ) : null}
                  <Link
                    href={result.href}
                    className={`${textLinkClass} mt-3 self-start`}
                    {...analyticsAttrs("project_open", {
                      slug: result.slug,
                      source: "key_result",
                    })}
                  >
                    {result.linkLabel}
                  </Link>
                </div>

                {resultCharts[result.value] ? (
                  <figure className="kp-card-figure">
                    <ResultChart spec={resultCharts[result.value]} />
                    {/* 주석(측정 환경 [ ] 등)은 차트 바로 아래에 둔다 */}
                    {result.note ? (
                      <figcaption className="text-subtle mt-3 text-sm">
                        ※ {result.note}
                      </figcaption>
                    ) : null}
                  </figure>
                ) : null}
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
