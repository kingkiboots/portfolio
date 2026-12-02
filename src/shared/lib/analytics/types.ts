/**
 * 분석 모듈의 타입. 도구(PostHog 등)와 무관한 계약만 둔다.
 * 이벤트를 추가할 때는 AnalyticsEventMap에 한 줄, events.ts의 상수에 한 줄을 더한다.
 */

/** 링크·버튼이 놓인 자리 */
export type AnalyticsLocation = "hero" | "header" | "header_menu" | "contact";

/** 프로젝트 상세로 들어온 경로 */
export type ProjectOpenSource =
  | "key_result"
  | "showcase"
  | "timeline"
  | "detail_prev"
  | "detail_next"
  | "detail_list";

/** 이벤트 카탈로그: 이벤트 이름 → 그 이벤트가 받는 props */
export interface AnalyticsEventMap {
  /** 주요 행동 유도 버튼 (label 예: hero_projects, header_contact) */
  cta_click: { label: string };
  /** 섹션 메뉴 이동 (label은 섹션 id) */
  nav_click: { label: string; location: AnalyticsLocation };
  /** 연락 수단 클릭 */
  contact_click: {
    method: "email" | "linkedin" | "github" | "blog";
    location: AnalyticsLocation;
  };
  /** 이력서 열기 */
  resume_open: { location: AnalyticsLocation };
  /** 프로젝트 상세 진입 */
  project_open: { slug: string; source: ProjectOpenSource };
  /** 프로젝트 상세의 외부 링크 */
  project_link_click: { slug: string; kind: "website" | "demo" | "github" };
  /** 외부 링크(새 창 또는 다른 origin). 위임 리스너가 자동으로 보낸다 */
  outbound_click: { href: string; domain: string; label?: string };
  /** 섹션이 화면 가운데에 들어옴 (페이지 방문당 섹션별 1회) */
  section_view: { section: string };
  /** 스크롤 깊이 (페이지 방문당 단계별 1회) */
  scroll_depth: { depth: 25 | 50 | 75 | 100 };
}

export type AnalyticsEventName = keyof AnalyticsEventMap;

export type AnalyticsEventProps<E extends AnalyticsEventName> =
  AnalyticsEventMap[E];

/** data-analytics 속성으로 붙일 수 있는 이벤트(자동으로 나가는 이벤트 제외) */
export type ClickEventName = Exclude<
  AnalyticsEventName,
  "outbound_click" | "section_view" | "scroll_depth"
>;

export type AnalyticsProps = Record<string, string | number | boolean | undefined>;

/**
 * 분석 도구 어댑터. 도구를 바꿀 때 구현하는 유일한 계약이다.
 * init()이 끝난 뒤에만 track/pageview가 호출된다(그 전 이벤트는 client.ts의 큐에 쌓인다).
 */
export interface AnalyticsAdapter {
  /** 도구 SDK를 불러와 초기화한다. 여기서만 동적 import를 쓴다 */
  init(): Promise<void>;
  track(event: AnalyticsEventName, props?: AnalyticsProps): void;
  pageview(url: string, props?: AnalyticsProps): void;
  identify?(id: string, traits?: AnalyticsProps): void;
}

/** 어댑터가 받는 설정 (config.ts에서 환경변수로 채운다) */
export interface AnalyticsSettings {
  /** 세션 녹화 사용 여부. 기본 false */
  replay: boolean;
  posthog: { token: string; host: string };
}
