import { trackEvent } from "./client";

/**
 * 클릭 말고 코드에서 직접 이벤트를 보내야 할 때 쓰는 훅.
 * 링크·버튼 클릭은 훅 대신 analyticsAttrs()의 data 속성을 쓴다.
 * 반환하는 함수는 항상 같은 참조라 의존성 배열에 넣어도 된다.
 */
export function useTrackEvent() {
  return trackEvent;
}
