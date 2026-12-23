// 기술 → 프로젝트 연결. tags가 유일한 근거이며 서버(빌드 시점)에서 계산한다.
import { projects } from "@/features/project-card";
import { normalizeTech } from "./tech-aliases";
import type { TechIcon } from "./tech-icons";
import { getToolkitGroups, type ToolkitTone } from "./toolkit-groups";

export interface ProjectRef {
  slug: string;
  label: string;
  period?: string;
  href: string;
}

export interface MappedTech {
  name: string;
  key: string;
  icon: TechIcon;
  projects: ProjectRef[];
}

export interface MappedGroup {
  title: string;
  tone: ToolkitTone;
  evidence: string[];
  items: MappedTech[];
}

export interface BentoProject extends ProjectRef {
  /** 프로젝트에 적힌 tags 그대로(표시용) */
  tags: string[];
  /** 정규화한 tags(필터 비교용) */
  tagKeys: string[];
}

const toRef = (p: (typeof projects)[number]): ProjectRef => ({
  slug: p.slug,
  label: p.shortName ?? p.title,
  period: p.period,
  href: `/projects/${p.slug}/`,
});

export function getMappedGroups(): MappedGroup[] {
  const withKeys = projects.map((p) => ({
    ref: toRef(p),
    keys: new Set(p.tags.map(normalizeTech)),
  }));
  return getToolkitGroups().map((group) => ({
    ...group,
    items: group.items.map((item) => {
      const key = normalizeTech(item.name);
      return {
        name: item.name,
        key,
        icon: item.icon,
        projects: withKeys.filter((p) => p.keys.has(key)).map((p) => p.ref),
      };
    }),
  }));
}

/** 기술 섹션의 기술을 하나라도 쓴 프로젝트 (projects.ts 순서) */
export function getBentoProjects(groups: MappedGroup[]): BentoProject[] {
  const used = new Set(groups.flatMap((g) => g.items.map((i) => i.key)));
  return projects
    .filter((p) => p.tags.some((t) => used.has(normalizeTech(t))))
    .map((p) => ({
      ...toRef(p),
      tags: p.tags,
      tagKeys: p.tags.map(normalizeTech),
    }));
}
