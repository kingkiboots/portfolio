// 인트로 오버레이와 히어로 역량·스택이 순서를 맞추는 작은 신호.
// 인트로가 끝나면(또는 인트로를 건너뛰면) html에 data-intro-done을 붙이고 이벤트를 보낸다.

export const INTRO_DONE_EVENT = "home-intro-done";
export const INTRO_SESSION_KEY = "home-intro-seen";

export function markIntroDone() {
  if (typeof document === "undefined") return;
  if (document.documentElement.dataset.introDone !== undefined) return;
  document.documentElement.dataset.introDone = "";
  window.dispatchEvent(new Event(INTRO_DONE_EVENT));
}

export function isIntroDone() {
  return (
    typeof document !== "undefined" &&
    document.documentElement.dataset.introDone !== undefined
  );
}
