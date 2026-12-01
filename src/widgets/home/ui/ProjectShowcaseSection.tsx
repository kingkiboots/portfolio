import { getShowcaseProjects } from "../model/showcase-projects";
import { ProjectShowcaseStage } from "./ProjectShowcaseStage";

/**
 * 서버 컴포넌트: 빌드 시점에 카드 이미지 파일(card.webp 등) 유무를 확인해 목록을 만들고,
 * 스크롤 연출은 클라이언트 컴포넌트에 넘긴다.
 */
export function ProjectShowcaseSection() {
  return <ProjectShowcaseStage projects={getShowcaseProjects()} />;
}
