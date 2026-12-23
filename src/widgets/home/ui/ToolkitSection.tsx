import { getBentoProjects, getMappedGroups } from "../model/toolkit-mapping";
import { ToolkitBento } from "./ToolkitBento";

/**
 * 서버 컴포넌트: 빌드 시점에 기술 → 프로젝트 연결(projects.ts의 tags)을 계산해 넘긴다.
 * 선택·검색은 클라이언트 컴포넌트(ToolkitBento)가 맡는다.
 */
export function ToolkitSection() {
  const groups = getMappedGroups();
  return <ToolkitBento groups={groups} projects={getBentoProjects(groups)} />;
}
