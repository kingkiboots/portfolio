// 핵심 성과 카드의 차트 사양.
// 숫자는 project-highlights.ts의 keyResults 값 문자열에 이미 적힌 것만 쓴다(키가 그 값 문자열이다).
// 중간 데이터 포인트를 만들지 않는다: 전후 두 값, 또는 적힌 범위의 양 끝만 그린다.
// keyResults에 없는 수치(보류 중인 비율 등)는 여기에 추가하지 않는다.

export interface CompareBar {
  /** 막대 아래 이름 */
  label: string;
  /** 막대 높이에 쓰는 값. 두 막대는 같은 단위여야 한다 */
  value: number;
  /** 화면에 적는 숫자와 단위 (값 문자열의 표기를 그대로 따른다) */
  display: number;
  suffix?: string;
}

export interface CompareChartSpec {
  kind: "compare";
  /** 값의 단위 설명. 성과 설명 문구에 이미 있는 표현만 */
  unit?: string;
  bars: [CompareBar, CompareBar];
}

export interface RangeChartSpec {
  kind: "range";
  min: number;
  max: number;
  suffix: string;
}

export type ResultChartSpec = CompareChartSpec | RangeChartSpec;

export const resultCharts: Record<string, ResultChartSpec> = {
  // "롯데호텔 Puppeteer 프리렌더링 처리량(페이지/시간, 약 8배)"
  "250 → 2,000": {
    kind: "compare",
    unit: "페이지/시간",
    bars: [
      { label: "이전", value: 250, display: 250 },
      { label: "이후", value: 2000, display: 2000 },
    ],
  },
  // "롯데호텔 링크 호버 청크 프리로딩 적용 화면의 전환 시간" (2s = 2,000ms로 환산해 같은 축에 놓는다)
  "2s → 200ms": {
    kind: "compare",
    bars: [
      { label: "이전", value: 2000, display: 2, suffix: "s" },
      { label: "이후", value: 200, display: 200, suffix: "ms" },
    ],
  },
  // "실시간 경매 시스템의 실제 행사 이용자" (범위의 양 끝만)
  "약 150~200명": { kind: "range", min: 150, max: 200, suffix: "명" },
  // "2026.10.26"(오픈일)은 날짜 하나라 차트를 만들지 않는다.
};
