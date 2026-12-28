// 메인 첫 화면 인트로와 히어로의 핵심 역량·주요 스택 문구.
// 이 문구는 경험 정리 봇이 관리한다(시트 기반 초안, 사용자 확인 전). 문구를 바꿀 때는 이 파일만 고친다.

/** 인트로 한 줄. 왼쪽은 강조색, 오른쪽은 흐린 색으로 나눠 보여 준다 */
export const introLine = {
  left: "여러 업무 화면이 함께 쓰는",
  right: "공통 기반을 만드는 프론트엔드 개발자 김기현입니다",
} as const;

/** 인트로 건너뛰기 버튼 문구 */
export const introSkipLabel = "Skip";

export interface HeroCompetency {
  title: string;
  description: string;
}

/** 히어로에 인트로 뒤 나타나는 핵심 역량 */
export const heroCompetencies: readonly HeroCompetency[] = [
  {
    title: "프론트엔드 아키텍처 설계",
    description: "Turborepo와 Module Federation으로 관리자 포털 구성",
  },
  {
    title: "MDI와 라우팅",
    description: "탭을 전환해도 입력값과 조회 상태 유지",
  },
  {
    title: "디자인 시스템과 공통 컴포넌트",
    description: "Figma 토큰을 MUI 테마에 적용하고 Storybook 가이드 제공",
  },
  {
    title: "성능 개선",
    description: "화면 전환 2초에서 200ms, 프리렌더링 처리량 약 8배",
  },
];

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
