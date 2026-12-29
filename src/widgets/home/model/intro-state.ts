// 인트로 오버레이와 히어로 3D 판·텍스트가 순서를 맞추는 공유 상태.
// 인트로가 끝나면(또는 건너뛰면) html에 data-intro-done을 붙이고 이벤트를 보낸다.

export const INTRO_DONE_EVENT = "home-intro-done";
export const INTRO_SESSION_KEY = "home-intro-seen";

export const INTRO_TIMING = {
  stackMs: 1150,
  sentenceMs: 2000,
  moveMs: 1050,
  heroRevealOffsetMs: 620,
  textSentenceMs: 2050,
  textFadeOutMs: 450,
  skipMs: 250,
} as const;

export type IntroPhase =
  | "idle"
  | "waiting"
  | "stacking"
  | "sentence"
  | "moving"
  | "skipping"
  | "done";

export type IntroMode = "3d" | "text";

export interface IntroState {
  phase: IntroPhase;
  mode: IntroMode;
  phaseStartedAt: number;
  revealHero: boolean;
  canvasReady: boolean;
  canvasFailed: boolean;
}

const state: IntroState = {
  phase: "idle",
  mode: "text",
  phaseStartedAt: 0,
  revealHero: true,
  canvasReady: false,
  canvasFailed: false,
};

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function syncDocumentAttrs() {
  if (typeof document === "undefined") return;
  const ds = document.documentElement.dataset;
  if (state.phase === "idle" || state.phase === "done") {
    delete ds.introPhase;
    delete ds.introMode;
    delete ds.introReveal;
  } else {
    ds.introPhase = state.phase;
    ds.introMode = state.mode;
    if (state.revealHero) {
      ds.introReveal = "";
    } else {
      delete ds.introReveal;
    }
  }
}

export function getIntroState(): Readonly<IntroState> {
  return state;
}

export function subscribeIntro(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setIntroPhase(
  phase: IntroPhase,
  options?: { mode?: IntroMode; revealHero?: boolean },
) {
  state.phase = phase;
  if (options?.mode !== undefined) state.mode = options.mode;
  if (options?.revealHero !== undefined) state.revealHero = options.revealHero;
  state.phaseStartedAt = typeof performance !== "undefined" ? performance.now() : 0;
  syncDocumentAttrs();
  notify();
}

export function setIntroRevealHero(reveal: boolean) {
  if (state.revealHero === reveal) return;
  state.revealHero = reveal;
  syncDocumentAttrs();
  notify();
}

export function markHeroCanvasReady() {
  if (state.canvasReady) return;
  state.canvasReady = true;
  notify();
}

export function markHeroCanvasFailed() {
  if (state.canvasFailed) return;
  state.canvasFailed = true;
  notify();
}

/** 첫 페인트 전에 인라인 스크립트가 붙인 data-intro="pending"을 지운다 */
export function clearIntroPending() {
  if (typeof document === "undefined") return;
  document.documentElement.removeAttribute("data-intro");
}

export function markIntroDone() {
  clearIntroPending();
  state.phase = "done";
  state.revealHero = true;
  syncDocumentAttrs();
  notify();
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
