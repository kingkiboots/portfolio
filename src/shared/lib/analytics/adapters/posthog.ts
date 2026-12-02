import type { PostHog } from "posthog-js";
import type { AnalyticsAdapter, AnalyticsSettings } from "../types";

/**
 * PostHog 어댑터. 저장소에서 posthog-js를 참조하는 파일은 이 파일 하나뿐이다.
 * SDK는 init()에서 동적 import로만 불러오므로 첫 로드 번들에 들어가지 않는다(별도 청크).
 */
export function createPosthogAdapter(settings: AnalyticsSettings): AnalyticsAdapter {
  let client: PostHog | null = null;
  const { replay } = settings;

  return {
    async init() {
      const { default: posthog } = await import("posthog-js");
      posthog.init(settings.posthog.token, {
        api_host: settings.posthog.host,
        // SDK 기본값 스냅샷. 아래에 명시한 옵션이 이 기본값보다 우선한다
        defaults: "2026-05-30",
        persistence: "localStorage+cookie",
        // identify를 부르지 않으므로 방문자는 익명으로 남는다
        person_profiles: "identified_only",

        // 명시적으로 보내는 이벤트만 쓴다
        autocapture: false,
        rageclick: false,
        capture_pageview: false, // AnalyticsProvider가 경로가 바뀔 때 직접 보낸다
        capture_pageleave: true, // 체류 시간은 $pageleave로 계산된다

        // 쓰지 않는 기능은 끈다(프로젝트 설정에서 켜져 있어도 클라이언트 값이 우선한다)
        capture_heatmaps: false,
        capture_dead_clicks: false,
        capture_performance: false,
        capture_exceptions: false,
        disable_surveys: true,
        disable_product_tours: true,
        disable_conversations: true,
        disable_web_experiments: true,
        advanced_disable_feature_flags: true,

        // 세션 녹화: 플래그로 켠 경우에만. 녹화기 스크립트와 원격 설정 요청도 그때만 나간다
        disable_session_recording: !replay,
        session_recording: { maskAllInputs: true },
        disable_external_dependency_loading: !replay,
        advanced_disable_flags: !replay,
      });
      client = posthog;
    },
    track(event, props) {
      client?.capture(event, props);
    },
    pageview(url, props) {
      client?.capture("$pageview", { ...props, $current_url: url });
    },
    identify(id, traits) {
      client?.identify(id, traits);
    },
  };
}
