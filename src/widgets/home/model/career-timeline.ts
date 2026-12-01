// 경력 타임라인의 뷰 모델. projects.ts의 회사 프로젝트(category: "work")에서만 만든다.
// 회사(organization)별로 묶고, 묶음 안과 묶음 사이 모두 기간 시작일이 최신인 것부터 놓는다.
// 여기에 문구를 따로 적지 않는다. 프로젝트를 추가·수정하려면 projects.ts만 고친다.
import { projects, type Project } from "@/features/project-card";
import {
  formatPeriod,
  getProjectDetailHref,
  splitMeta,
  UNKNOWN_PERIOD,
} from "./project-format";

export interface CareerTimelineItem {
  slug: string;
  title: string;
  period: string;
  roleParts: string[];
  href: string;
  /** 기간에 "진행 중"이 적힌 항목 */
  current: boolean;
}

export interface CareerTimelineGroup {
  /** 회사명. projects.ts에 없으면 "[ ]" */
  organization: string;
  items: CareerTimelineItem[];
}

/** 회사명이 없는 회사 프로젝트의 묶음 이름 (값을 지어내지 않는다) */
export const UNKNOWN_ORGANIZATION = "[ ]";
const CURRENT_MARK = "진행 중";

/** "2026.06 - 2026.12.04 (예정, 진행 중)" → [시작, 끝]. 비교용 숫자(연·월·일) */
function periodRange(period?: string): [start: number, end: number] {
  const dates = Array.from(
    (period ?? "").matchAll(/(\d{4})\.(\d{1,2})(?:\.(\d{1,2}))?/g),
    ([, year, month, day]) =>
      Number(year) * 10000 + Number(month) * 100 + Number(day ?? 0),
  );
  // 기간이 없는 항목은 맨 뒤로
  if (dates.length === 0) return [-Infinity, -Infinity];
  const start = dates[0];
  const end = period?.includes(CURRENT_MARK) ? Infinity : (dates[1] ?? start);
  return [start, end];
}

/** 시작일 최신순. 같으면 종료일 최신순, 그래도 같으면 projects.ts 순서 */
function byLatest(a: Project, b: Project): number {
  const [startA, endA] = periodRange(a.period);
  const [startB, endB] = periodRange(b.period);
  if (startA !== startB) return startB > startA ? 1 : -1;
  if (endA !== endB) return endB > endA ? 1 : -1;
  return 0;
}

export function getCareerTimeline(): CareerTimelineGroup[] {
  const groups = new Map<string, Project[]>();
  // 정렬된 순서로 넣으므로 묶음 순서는 각 묶음의 가장 최신 프로젝트 순서가 된다
  for (const project of projects
    .filter((item) => item.category === "work")
    .sort(byLatest)) {
    const organization = project.organization ?? UNKNOWN_ORGANIZATION;
    groups.set(organization, [...(groups.get(organization) ?? []), project]);
  }

  return Array.from(groups, ([organization, items]) => ({
    organization,
    items: items.map((project) => ({
      slug: project.slug,
      title: project.title,
      period: project.period ? formatPeriod(project.period) : UNKNOWN_PERIOD,
      roleParts: project.role ? splitMeta(project.role) : [],
      href: getProjectDetailHref(project.slug),
      current: Boolean(project.period?.includes(CURRENT_MARK)),
    })),
  }));
}
