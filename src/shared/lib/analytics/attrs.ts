import type { AnalyticsEventProps, ClickEventName } from "./types";

/**
 * 클릭 추적용 data 속성을 만든다. 서버·클라이언트 컴포넌트 어디서나 쓸 수 있다.
 *
 *   <a {...analyticsAttrs("cta_click", { label: "hero_projects" })} />
 *   → data-analytics="cta_click" data-analytics-label="hero_projects"
 *
 * onClick을 달지 않는다. AnalyticsProvider의 document 위임 리스너가 이 속성을 읽어 이벤트를 보낸다.
 * props 키는 소문자 한 단어(또는 snake_case)로 둔다.
 */
export function analyticsAttrs<E extends ClickEventName>(
  event: E,
  props: AnalyticsEventProps<E>,
): Record<`data-analytics${string}`, string> {
  const attrs: Record<`data-analytics${string}`, string> = {
    "data-analytics": event,
  };
  for (const [key, value] of Object.entries(props)) {
    if (value !== undefined && value !== "") {
      attrs[`data-analytics-${key.replace(/_/g, "-")}`] = String(value);
    }
  }
  return attrs;
}
