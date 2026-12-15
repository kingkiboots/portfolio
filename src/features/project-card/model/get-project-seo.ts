import { projectSeo } from "../data/project-seo";
import type { Project } from "../types/project.types";

export interface ResolvedProjectSeo {
  description: string;
  temporalCoverage?: string;
}

/** 프로젝트의 SEO 값. 맵에 없으면 화면용 description으로 폴백한다 */
export function getProjectSeo(project: Project): ResolvedProjectSeo {
  const seo = projectSeo[project.slug];
  return {
    description: seo?.description ?? project.description,
    temporalCoverage: seo?.temporalCoverage,
  };
}
