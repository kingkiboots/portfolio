// 프로젝트 쇼케이스(Viscose 적응)용 뷰 모델. 서버(빌드 시점)에서만 실행된다.
// projects.ts의 기존 필드만 쓴다. 새 문구·수치를 만들지 않는다.
//
// 카드 이미지 규칙 (features/project-card의 getProjectThumbnail):
//   1) public/resources/img/projects/<slug>/card.webp (또는 card.png, card.jpg, card.jpeg)
//   2) projects.ts의 thumbnail (외부 URL은 빌드 전에 public으로 내려받은 파일)
//   3) 접속 페이지의 OG 이미지 (빌드 전에 내려받은 파일)
//   4) 없으면 이름만 있는 빈 카드
//   파일을 넣거나 projects.ts를 고친 뒤 pnpm dev·build를 실행하면 scripts/fetch-og-thumbnails.mjs가 반영한다.
//   권장 크기: 세로형 4:5 (예: 800×1000). 카드는 object-cover로 채운다.
// gif는 projects.ts의 gif 그대로이고, 확대된 뒤 현재 슬라이드가 된 카드에서만 불러와 재생한다.
import {
  getProjectThumbnail,
  projects,
  type Project,
  type ProjectKind,
} from "@/features/project-card";
import {
  formatPeriod,
  getProjectDetailHref,
  splitMeta,
  UNKNOWN_PERIOD,
} from "./project-format";

export interface ShowcaseProject {
  slug: string;
  kind: ProjectKind;
  title: string;
  /** 거대 제목·우측 목록에 쓰는 짧은 이름 */
  shortName: string;
  period: string;
  roleParts: string[];
  /** 주요 성과, 최대 3개 */
  bullets: string[];
  /** 정지 썸네일(저장소 안의 로컬 이미지만). 없으면 빈 카드 */
  image?: string;
  /** 현재 슬라이드일 때만 재생하는 gif */
  gif?: string;
  href: string;
}

export type ProjectFilterId = "work" | "side" | "training" | "all";

export interface ProjectFilterOption {
  readonly id: ProjectFilterId;
  /** 화면 표시 라벨(영문). 라벨·분류 조합을 바꿀 때 이 상수만 수정한다. */
  readonly label: string;
  /** 포함할 프로젝트 분류 */
  readonly kinds: readonly ProjectKind[];
}

export const DEFAULT_PROJECT_FILTER: ProjectFilterId = "work";
export const PROJECT_FILTER_QUERY_KEY = "projects";

export const PROJECT_FILTERS: readonly ProjectFilterOption[] = [
  { id: "work", label: "Work", kinds: ["work"] },
  { id: "side", label: "Side Projects", kinds: ["personal"] },
  { id: "training", label: "Training", kinds: ["education"] },
  { id: "all", label: "All", kinds: ["work", "personal", "education"] },
] as const;

export function parseProjectFilter(value: string | null): ProjectFilterId | null {
  if (!value) return null;
  const matched = PROJECT_FILTERS.find((option) => option.id === value);
  return matched ? matched.id : null;
}

export function filterShowcaseProjects(
  list: readonly ShowcaseProject[],
  filterId: ProjectFilterId,
): ShowcaseProject[] {
  const option =
    PROJECT_FILTERS.find((item) => item.id === filterId) ?? PROJECT_FILTERS[0];
  const allowed = new Set<ProjectKind>(option.kinds);
  return list.filter((project) => allowed.has(project.kind));
}

/**
 * 쇼케이스 전용 순서. 여기 적힌 slug가 앞에 오고, 나머지는 projects.ts 순서를 그대로 따른다.
 * (projects.ts의 전역 배열 순서는 바꾸지 않는다.)
 */
const SHOWCASE_FIRST: readonly string[] = ["lotte-hotel-renewal"];

const MAX_BULLETS = 3;

function orderForShowcase(list: Project[]): Project[] {
  const first = SHOWCASE_FIRST.map((slug) =>
    list.find((project) => project.slug === slug),
  ).filter((project): project is Project => Boolean(project));
  return [...first, ...list.filter((project) => !first.includes(project))];
}

export function getShowcaseProjects(): ShowcaseProject[] {
  return orderForShowcase(projects).map((project) => ({
    slug: project.slug,
    kind: project.kind,
    title: project.title,
    shortName: project.shortName ?? project.title,
    period: project.period ? formatPeriod(project.period) : UNKNOWN_PERIOD,
    roleParts: project.role ? splitMeta(project.role) : [],
    bullets: (project.highlights ?? []).slice(0, MAX_BULLETS),
    image: getProjectThumbnail(project),
    gif: project.gif?.startsWith("/") ? project.gif : undefined,
    href: getProjectDetailHref(project.slug),
  }));
}
