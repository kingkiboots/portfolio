/**
 * 분석 공통 모듈의 공개 API. 코드에서 이벤트를 보낼 때는 이 두 함수만 쓴다.
 * (컴포넌트용: ./attrs의 analyticsAttrs, ./use-track-event, ./use-section-view, ./AnalyticsProvider)
 *
 * 도구를 바꾸거나 추가하는 방법 (예: GA4+Clarity, Umami):
 *   1. adapters/<도구>.ts에 AnalyticsAdapter(init/track/pageview)를 구현한다. SDK는 init() 안에서 동적 import 한다.
 *   2. config.ts의 PROVIDERS에 한 줄을 더한다: <도구>: { label, isConfigured, create }.
 *   3. 필요한 키를 src/shared/env와 .env.example, 배포 워크플로의 Build env에 넣고
 *      NEXT_PUBLIC_ANALYTICS_PROVIDER=<도구>로 빌드한다.
 *   컴포넌트, 훅, data 속성, 이벤트 카탈로그는 그대로 둔다.
 */
export { trackEvent, trackPageview } from "./client";
