"use client";

import { useEffect, useRef } from "react";
import { Bar } from "@/shared/ui/bklit-charts/bar";
import { BarChart } from "@/shared/ui/bklit-charts/bar-chart";
import type { ResultChartSpec } from "../model/result-charts";

const NO_MARGIN = { top: 0, right: 0, bottom: 0, left: 0 };
const formatNumber = (value: number) => value.toLocaleString("ko-KR");

/**
 * 성과 카드 안의 차트. 그림은 Bklit UI의 BarChart로 그리되 Bklit 쪽 애니메이션은 끄고(animate=false),
 * 등장 연출은 바깥(AchievementCardsSection)의 GSAP 타임라인이 막대 rect와 [data-count] 숫자를 움직인다.
 * 숫자와 이름은 DOM 텍스트이고 SVG는 장식(aria-hidden)이다. 모션이 꺼진 환경에서는 최종 값이 그대로 보인다.
 */
export function ResultChart({ spec }: { spec: ResultChartSpec }) {
  const rootRef = useRef<HTMLDivElement>(null);

  // 범위 막대: 차트가 축 끝을 넉넉하게 잡으므로, 눈금 글자는 실제 막대 조각의 오른쪽 끝을 재서 맞춘다
  useEffect(() => {
    const root = rootRef.current;
    if (!root || spec.kind !== "range") return;
    const align = () => {
      const segments = root.querySelectorAll<SVGRectElement>("svg g > rect");
      const marks = root.querySelectorAll<HTMLElement>(".kp-chart-scale > span");
      const svg = root.querySelector("svg");
      if (!svg || segments.length < marks.length) return;
      const unit = root.clientWidth / (svg.viewBox.baseVal.width || root.clientWidth);
      // 조각이 그려지는 순서에 기대지 않고, 오른쪽 끝이 작은 것부터(최솟값, 최댓값) 짝짓는다
      const rightEdges = Array.from(segments)
        .map((segment) => segment.x.baseVal.value + segment.width.baseVal.value)
        .sort((a, b) => a - b);
      marks.forEach((mark, index) => {
        mark.style.left = `${(rightEdges[index] * unit).toFixed(1)}px`;
      });
    };
    align();
    const observer = new ResizeObserver(align);
    observer.observe(root);
    // 차트가 크기를 잰 뒤에 그려지므로 그린 직후에도 한 번 더 맞춘다
    const mutation = new MutationObserver(align);
    mutation.observe(root, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, [spec.kind]);

  if (spec.kind === "range") {
    const minShare = (spec.min / spec.max) * 100;
    return (
      <div ref={rootRef} className="kp-chart kp-chart-range" data-chart="range">
        <div aria-hidden="true">
          <BarChart
            data={[{ name: "range", min: spec.min, spread: spec.max - spec.min }]}
            orientation="horizontal"
            stacked
            aspectRatio="12 / 1"
            margin={NO_MARGIN}
            animationDuration={0}
            barGap={0}
          >
            <Bar dataKey="min" fill="var(--color-accent-soft)" animate={false} lineCap="butt" />
            <Bar
              dataKey="spread"
              fill="color-mix(in oklab, var(--color-accent-soft) 45%, transparent)"
              animate={false}
              lineCap="butt"
            />
          </BarChart>
        </div>
        <p className="kp-chart-scale">
          <span style={{ left: `${minShare}%` }}>
            <span data-count={spec.min}>{formatNumber(spec.min)}</span>
            {spec.suffix}
          </span>
          <span style={{ left: "100%" }}>
            <span data-count={spec.max}>{formatNumber(spec.max)}</span>
            {spec.suffix}
          </span>
        </p>
      </div>
    );
  }

  return (
    <div className="kp-chart kp-chart-compare" data-chart="compare">
      <div aria-hidden="true">
        <BarChart
          data={spec.bars.map((bar) => ({ name: bar.label, value: bar.value }))}
          aspectRatio="5 / 2"
          margin={NO_MARGIN}
          animationDuration={0}
          barGap={0.28}
        >
          <Bar dataKey="value" fill="var(--color-accent-soft)" animate={false} lineCap={4} />
        </BarChart>
      </div>
      <dl className="kp-chart-legend">
        {spec.bars.map((bar) => (
          <div key={bar.label}>
            <dt>{bar.label}</dt>
            <dd>
              <span data-count={bar.display}>{formatNumber(bar.display)}</span>
              {bar.suffix}
            </dd>
          </div>
        ))}
      </dl>
      {spec.unit ? <p className="kp-chart-unit">{spec.unit}</p> : null}
    </div>
  );
}
