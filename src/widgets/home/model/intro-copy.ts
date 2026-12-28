// 메인 첫 화면 인트로와 히어로의 주요 스택 문구.
// 이 문구는 경험 정리 봇이 관리한다. 인트로 문장은 사용자 확정(2026-12-29), 스택은 projects.ts 태그 기준. 문구를 바꿀 때는 이 파일만 고친다.

/** 인트로 한 줄. 왼쪽은 강조색, 오른쪽은 흐린 색으로 나눠 보여 준다 */
export const introLine = {
  left: "Developer who builds",
  right: "better experiences",
} as const;

/** 인트로 건너뛰기 버튼 문구 */
export const introSkipLabel = "Skip";

/** 히어로에 인트로 뒤 나타나는 주요 스택 */
export const heroStackPills: readonly string[] = [
  "React",
  "TypeScript",
  "Next.js",
  "TanStack Query",
  "Zustand",
  "MUI",
  "Vite",
  "Turborepo",
  "Module Federation",
  "Storybook",
];
