"use client";

import { Bar } from "@/shared/ui/bklit-charts/bar";
import { BarChart } from "@/shared/ui/bklit-charts/bar-chart";
import type { ResultChartSpec } from "../model/result-charts";

const NO_MARGIN = { top: 0, right: 0, bottom: 0, left: 0 };

/**
 * 성과 카드 차트의 막대 그림(Bklit UI BarChart). 장식이라 지연 로딩한다(ResultChart가 dynamic import).
 * Bklit 쪽 애니메이션은 끄고(animate=false), 막대가 자라는 것은 바깥의 스크롤 연출이 한다.
 */
export default function ResultChartBars({ spec }: { spec: ResultChartSpec }) {
  if (spec.kind === "range") {
    return (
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
    );
  }

  return (
    <BarChart
      data={spec.bars.map((bar) => ({ name: bar.label, value: bar.value }))}
      aspectRatio="5 / 2"
      margin={NO_MARGIN}
      animationDuration={0}
      barGap={0.28}
    >
      <Bar dataKey="value" fill="var(--color-accent-soft)" animate={false} lineCap={4} />
    </BarChart>
  );
}
