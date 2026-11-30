// 스크롤 연출 공통 값. app/globals.css의 같은 미디어 쿼리와 반드시 일치시킨다.
// scripting: enabled 를 넣어, JS가 꺼진 환경은 CSS만으로 정적 레이아웃이 된다.
export const MOTION_QUERY =
  "(prefers-reduced-motion: no-preference) and (scripting: enabled)";

export const DESKTOP_QUERY = "(min-width: 1024px)";

/** 히어로 3D·핀 연출은 데스크톱 폭과 충분한 높이에서만 켠다 */
export const HERO_MOTION_QUERY = `${MOTION_QUERY} and ${DESKTOP_QUERY} and (min-height: 620px)`;

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** v가 [a, b] 구간을 지나는 정도를 0~1로 */
export const range = (v: number, a: number, b: number) =>
  clamp01((v - a) / (b - a));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
