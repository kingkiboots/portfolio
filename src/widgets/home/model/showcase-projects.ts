// 프로젝트 쇼케이스(Viscose 적응)용 뷰 모델. 서버(빌드 시점)에서만 실행된다.
// projects.ts와 project-highlights.ts의 기존 필드만 쓴다. 새 문구·수치를 만들지 않는다.
//
// 카드 이미지 규칙 (코드 수정 없이 파일만 넣으면 된다):
//   1) public/resources/img/projects/<slug>/card.webp (또는 card.png, card.jpg, card.jpeg)가 있으면 그 파일을 쓴다.
//   2) 없으면 projects.ts의 thumbnail → images → gif 중 저장소 안(로컬 경로 "/"로 시작) 첫 파일을 쓴다.
//   3) 그것도 없으면 이름만 있는 빈 카드로 둔다.
//   외부 URL(OG 이미지 등)은 정적 배포에서 깨질 수 있어 쓰지 않는다.
//   권장 크기: 세로형 4:5 (예: 800×1000). 카드는 object-cover로 채운다.
import fs from "node:fs";
import path from "node:path";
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

/**
 * 쇼케이스 전용 순서. 여기 적힌 slug가 앞에 오고, 나머지는 projects.ts 순서를 그대로 따른다.
 * (projects.ts의 전역 배열 순서는 바꾸지 않는다.)
 */
const SHOWCASE_FIRST: readonly string[] = ["lotte-hotel-renewal"];

const MAX_BULLETS = 3;
const UNKNOWN_PERIOD = "기간 [ ]";
const CARD_DIR = "/resources/img/projects";
const CARD_EXTENSIONS = ["webp", "png", "jpg", "jpeg"] as const;

function findCardFile(slug: string): string | undefined {
  for (const extension of CARD_EXTENSIONS) {
    const publicPath = `${CARD_DIR}/${slug}/card.${extension}`;
    if (fs.existsSync(path.join(process.cwd(), "public", publicPath))) {
      return publicPath;
    }
  }
  return undefined;
}

function pickLocalImage(project: Project): string | undefined {
  return [project.thumbnail, ...(project.images ?? []), project.gif].find(
    (src): src is string => Boolean(src?.startsWith("/")),
  );
}

function orderForShowcase(list: Project[]): Project[] {
  const first = SHOWCASE_FIRST.map((slug) =>
    list.find((project) => project.slug === slug),
  ).filter((project): project is Project => Boolean(project));
  return [...first, ...list.filter((project) => !first.includes(project))];
}

export function getShowcaseProjects(): ShowcaseProject[] {
  return orderForShowcase(projects).map((project) => {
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
      image: findCardFile(project.slug) ?? pickLocalImage(project),
      href: getProjectDetailHref(project.slug),
    };
  });
}
