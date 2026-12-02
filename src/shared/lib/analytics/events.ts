import type { AnalyticsEventName } from "./types";

/** 이벤트 이름 상수. 값의 타입은 types.ts의 AnalyticsEventMap과 묶여 있다 */
export const ANALYTICS_EVENTS = {
  CTA_CLICK: "cta_click",
  NAV_CLICK: "nav_click",
  CONTACT_CLICK: "contact_click",
  RESUME_OPEN: "resume_open",
  PROJECT_OPEN: "project_open",
  PROJECT_LINK_CLICK: "project_link_click",
  OUTBOUND_CLICK: "outbound_click",
  SECTION_VIEW: "section_view",
  SCROLL_DEPTH: "scroll_depth",
} as const satisfies Record<string, AnalyticsEventName>;

const EVENT_NAMES: ReadonlySet<string> = new Set(Object.values(ANALYTICS_EVENTS));

/** data-analytics 속성 값처럼 밖에서 들어온 문자열이 카탈로그의 이벤트인지 확인한다 */
export function isAnalyticsEventName(value: unknown): value is AnalyticsEventName {
  return typeof value === "string" && EVENT_NAMES.has(value);
}

/** 스크롤 깊이를 보내는 단계(%) */
export const SCROLL_DEPTH_STEPS = [25, 50, 75, 100] as const;
