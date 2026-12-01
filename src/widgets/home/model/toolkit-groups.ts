// 기술 섹션의 뷰 모델. 서버(빌드 시점)에서 만든다.
// 묶음 이름·항목·쓴 프로젝트는 skill-groups.ts의 skillGroups 그대로이고, 여기서는 아이콘만 붙인다.
import { splitList } from "./project-format";
import { skillGroups } from "./skill-groups";
import { getTechIcon, type TechIcon } from "./tech-icons";

/** 묶음 순서대로의 구분색 이름. 색과 고른 이유는 app/globals.css의 기술 섹션 주석에 있다 */
export const TOOLKIT_TONES = ["front", "build", "quality", "etc"] as const;
export type ToolkitTone = (typeof TOOLKIT_TONES)[number];

export interface ToolkitItem {
  name: string;
  icon: TechIcon;
}

export interface ToolkitGroup {
  title: string;
  tone: ToolkitTone;
  evidence: string[];
  items: ToolkitItem[];
}

export function getToolkitGroups(): ToolkitGroup[] {
  return skillGroups.map((group, index) => ({
    title: group.title,
    tone: TOOLKIT_TONES[index % TOOLKIT_TONES.length],
    evidence: splitList(group.evidence),
    items: group.items.map((name) => ({ name, icon: getTechIcon(name) })),
  }));
}
