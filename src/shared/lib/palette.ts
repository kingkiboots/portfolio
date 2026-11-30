// WebGL(three, shader gradient)에 넘기는 색. app/globals.css @theme의 리디자인 토큰과 같은 값이다.
export const PALETTE = {
  /** 메인: 배경 */
  canvas: "#ecebe6",
  /** 세컨드: 본문, 어두운 면 */
  slate: "#2a2d34",
  /** 액센트 */
  accent: "#2f5bff",
  accentSoft: "#a9b9ff",
  cloud: "#f6f5f1",
  white: "#ffffff",
  /** 유리판 바탕. 밝은 배경에서 판이 보이도록 푸른 기를 준다 */
  glass: "#b9c6ee",
  /** 액센트의 인접색. 히어로 그라디언트에만 쓴다 */
  aqua: "#6fd3e6",
  /** 유리 반사에만 살짝 섞는 따뜻한 빛 */
  warm: "#e8c9a0",
} as const;
