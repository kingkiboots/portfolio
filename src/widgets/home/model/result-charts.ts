// 핵심 성과 카드의 차트 사양.
// 숫자는 key-results.ts의 keyResults 값 문자열에 이미 적힌 것만 쓴다(키가 그 값 문자열이다).
// 중간 데이터 포인트를 만들지 않는다. keyResults에 없는 수치는 여기에 추가하지 않는다.

export interface RaceBar {
  /** 막대 이름 */
  label: string;
  /** 값 문자열에 적힌 표기 그대로 (예: "2s") */
  display: string;
  /** 채워지는 시간 비율 계산용 밀리초 (2s = 2,000ms로 환산) */
  ms: number;
}

/** 로딩 바 레이스: 두 막대가 실제 비율의 시간 동안 채워진다 */
export interface RaceChartSpec {
  kind: "race";
  bars: [RaceBar, RaceBar];
}

/** 픽토그램: 아이콘 1개 = perIcon (Before·After 값은 perIcon의 배수) */
export interface PictogramChartSpec {
  kind: "pictogram";
  perIcon: number;
  unit: string;
  /** 범례 문구 */
  legend: string;
  before: { label: string; value: number };
  after: { label: string; value: number };
}

export interface RingItem {
  /** 지표명 */
  label: string;
  /** 감소율(%). 링이 이 값만큼 채워진다 */
  percent: number;
  /** 개선 후 값 (개선 전 값은 자료에 없어 적지 않는다) */
  after: string;
}

/** 링(도넛) 게이지: 감소율 */
export interface RingsChartSpec {
  kind: "rings";
  title: string;
  items: RingItem[];
}

/** 네트워크 탭 모양 요청 행: 개수만 나타낸다 (시간은 없다) */
export interface RequestsChartSpec {
  kind: "requests";
  unit: string;
  before: { label: string; count: number };
  after: { label: string; count: number };
}

export type ResultChartSpec =
  | RaceChartSpec
  | PictogramChartSpec
  | RingsChartSpec
  | RequestsChartSpec;

export const resultCharts: Record<string, ResultChartSpec> = {
  // "롯데호텔 링크 호버 청크 프리로딩"
  "2s → 200ms": {
    kind: "race",
    bars: [
      { label: "Before", display: "2s", ms: 2000 },
      { label: "After", display: "200ms", ms: 200 },
    ],
  },
  // "롯데호텔 Puppeteer 프리렌더링 처리량(페이지/시간, 약 8배)"
  "250 → 2,000": {
    kind: "pictogram",
    perIcon: 50,
    unit: "페이지/시간",
    legend: "아이콘 1개 = 50페이지",
    before: { label: "Before", value: 250 },
    after: { label: "After", value: 2000 },
  },
  // "관리자 페이지 템플릿 TypeScript 전환과 렌더링 개선" (Lighthouse 감소율. 개선 전 값은 없다)
  "FCP 79% 감소": {
    kind: "rings",
    title: "Lighthouse 감소율",
    items: [
      { label: "FCP", percent: 79, after: "1.0초" },
      { label: "LCP", percent: 60, after: "4.2초" },
      { label: "TBT", percent: 31, after: "150ms" },
      { label: "Speed Index", percent: 67, after: "1.9초" },
    ],
  },
  // "롯데호텔 TanStack Query 캐시 관리" (중복 API 호출 횟수)
  "6회 → 1회": {
    kind: "requests",
    unit: "중복 API 호출",
    before: { label: "Before", count: 6 },
    after: { label: "After", count: 1 },
  },
  // "3개 프로젝트"는 차트 대신 도구 배지를 쓴다.
};
