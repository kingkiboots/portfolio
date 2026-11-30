// 프로젝트 쇼케이스(Viscose 적응)용 뷰 모델.
// projects.ts와 project-highlights.ts의 기존 필드만 쓴다. 새 문구·수치를 만들지 않는다.
import { projects, type Project } from "@/features/project-card";
import {
  formatPeriod,
  getProjectDetailHref,
  projectHighlights,
  splitMeta,
} from "./project-highlights";

export interface ShowcaseProject {
  slug: string;
  title: string;
  /** 거대 제목·우측 목록에 쓰는 짧은 이름 */
  shortName: string;
  period: string;
  roleParts: string[];
  /** 주요 성과, 최대 3개 */
  bullets: string[];
  /** 저장소 안의 로컬 이미지만. 없으면 빈 카드 */
  image?: string;
  href: string;
}

const MAX_BULLETS = 3;
const UNKNOWN_PERIOD = "기간 [ ]";

/** 외부 URL(OG 이미지 등)은 정적 배포에서 깨질 수 있어 쓰지 않는다 */
function pickLocalImage(project: Project): string | undefined {
  return [project.thumbnail, ...(project.images ?? []), project.gif].find(
    (src): src is string => Boolean(src?.startsWith("/")),
  );
}

export const showcaseProjects: ShowcaseProject[] = projects.map((project) => {
  const highlight = projectHighlights[project.slug];
  return {
    slug: project.slug,
    title: project.title,
    shortName: highlight?.shortName ?? project.title,
    period: project.period
      ? formatPeriod(project.period)
      : (highlight?.periodFallback ?? UNKNOWN_PERIOD),
    roleParts: project.role ? splitMeta(project.role) : [],
    bullets: (highlight?.bullets ?? []).slice(0, MAX_BULLETS),
    image: pickLocalImage(project),
    href: getProjectDetailHref(project.slug),
  };
});
