// 기술 이름 → 아이콘. 서버(빌드 시점)에서만 불러 쓴다: simple-icons 전체가 클라이언트 번들에 들어가지 않게,
// 필요한 path와 색만 골라 props로 넘긴다.
// 브랜드 로고는 simple-icons(CC0-1.0, 각 로고의 상표권은 해당 소유자에게 있다)에서 가져온다.
// 공식 로고가 없거나 특정 제품의 로고를 쓰면 사실과 달라지는 항목은 선 아이콘으로 대신한다(글자 배지는 쓰지 않는다).
// 출처·라이선스·상표 주의는 docs/design/tech-icons.md 참고.
import {
  siApachemaven,
  siC,
  siConfluence,
  siDocker,
  siGitlab,
  siGoogleanalytics,
  siMui,
  siNextdotjs,
  siPnpm,
  siPuppeteer,
  siReact,
  siReactquery,
  siSpringboot,
  siStorybook,
  siSupabase,
  siTurborepo,
  siTypescript,
  siVite,
  siVitest,
  type SimpleIcon,
} from "simple-icons";

export type TechIcon =
  /** 브랜드 로고: 24 격자의 채움 path와 브랜드 색 */
  | { kind: "brand"; path: string; hex: string }
  /** 대체 선 아이콘: 24 격자의 선 path (굵기 1.6, 둥근 끝) */
  | { kind: "line"; path: string };

/** skillGroups의 항목 이름 → simple-icons 로고 */
const BRAND: Record<string, SimpleIcon> = {
  React: siReact,
  TypeScript: siTypescript,
  "Next.js": siNextdotjs,
  Vite: siVite,
  // TanStack Query의 로고(예전 이름 React Query로 등록되어 있다)
  "TanStack Query": siReactquery,
  MUI: siMui,
  Turborepo: siTurborepo,
  pnpm: siPnpm,
  Maven: siApachemaven,
  "GitLab CI/CD": siGitlab,
  Docker: siDocker,
  Storybook: siStorybook,
  Vitest: siVitest,
  Confluence: siConfluence,
  Puppeteer: siPuppeteer,
  "Google Analytics": siGoogleanalytics,
  Supabase: siSupabase,
  "Spring Boot": siSpringboot,
  C: siC,
};

/** 로고가 없는 항목의 선 아이콘 */
const LINE: Record<string, string> = {
  // Zustand: simple-icons에 없다 → 상태 조절(슬라이더)
  Zustand:
    "M4 6h9m4 0h3M4 12h3m4 0h9M4 18h10m4 0h2M13 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0M7 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M14 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0",
  // Module Federation: 자체 로고가 없다(특정 번들러 로고를 쓰지 않는다) → 이어진 두 모듈
  "Module Federation": "M3 4h7v7H3zM14 13h7v7h-7zM10 7.5h4.5V13",
  // FSD: 방법론이라 로고가 없다 → 레이어
  FSD: "M12 3 3 8l9 5 9-5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5",
  // Axios-Mock-Adapter: Axios와는 다른 프로젝트라 Axios 로고를 쓰지 않는다 → 주고받는 화살표
  "Axios-Mock-Adapter": "M4 8h13l-3-3M20 16H7l3 3",
  // i18n: 특정 라이브러리가 아닌 일반 개념 → 지구본
  i18n: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z",
  // SQL: 언어라 로고가 없다 → 데이터베이스
  SQL: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6",
};

/** 어느 쪽에도 없는 새 항목이 생기면 쓰는 중립 아이콘(격자) */
const UNKNOWN = "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z";

export function getTechIcon(name: string): TechIcon {
  const brand = BRAND[name];
  if (brand) return { kind: "brand", path: brand.path, hex: `#${brand.hex}` };
  return { kind: "line", path: LINE[name] ?? UNKNOWN };
}
