import { getToolkitGroups } from "../model/toolkit-groups";
import { ToolkitStage } from "./ToolkitStage";

/**
 * 서버 컴포넌트: 빌드 시점에 기술 항목마다 아이콘(브랜드 로고 path 또는 대체 선 아이콘)을 붙여 넘긴다.
 * 스크롤 연출과 3D 아이콘은 클라이언트 컴포넌트(ToolkitStage)가 맡는다.
 */
export function ToolkitSection() {
  return <ToolkitStage groups={getToolkitGroups()} />;
}
