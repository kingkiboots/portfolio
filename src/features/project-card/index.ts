// features/project-card — Public API
// 프로젝트 데이터의 단일 출처(data/projects.ts)와 거기서 파생하는 함수들.
export type {
  Project,
  ProjectCategory,
  ProjectKind,
} from "./types/project.types";
export { employers, type EmployerName } from "./data/employers";
export { getProjectUrl } from "./model/get-project-url";
export { getProjectThumbnail } from "./model/get-project-thumbnail";
export { getProjectSeo } from "./model/get-project-seo";
export { projects,getProjectBySlug, getAllProjectSlugs } from "./data/projects";
