import { getProjectTabs } from "../model/project-tabs";
import { ProjectTabs } from "./ProjectTabs";

/** 서버 컴포넌트: 빌드 시점에 주요 프로젝트와 MDX 단계 글을 모아 탭에 넘긴다 */
export function ProjectTabsSection() {
  const tabs = getProjectTabs();
  if (tabs.length === 0) return null;
  return <ProjectTabs tabs={tabs} />;
}
