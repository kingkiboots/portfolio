// 경력 타임라인의 뷰 모델. projects.ts의 회사 프로젝트(category: "work")에서만 만든다.
// 소속 회사(employer)가 있는 프로젝트는 그 회사 묶음 하나에, 없는 프로젝트는 organization별 묶음에 넣는다.
// 묶음 안과 묶음 사이 모두 기간 시작일이 최신인 것부터 놓는다.
// 여기에 문구를 따로 적지 않는다. 프로젝트를 추가·수정하려면 projects.ts(재직 기간은 employers.ts)만 고친다.
import { employers, projects, type Project } from "@/features/project-card";
import {
  formatPeriod,
  formatSince,
  getProjectDetailHref,
  splitMeta,
  UNKNOWN_PERIOD,
} from "./project-format";

export interface CareerTimelineItem {
  slug: string;
  title: string;
  period: string;
  /** 대상 조직(organization). 묶음 이름과 같으면 되풀이하지 않으려고 비운다 */
  client?: string;
  roleParts: string[];
  href: string;
  /** 기간에 "진행 중"이 적힌 항목 */
  current: boolean;
}

export interface CareerTimelineGroup {
  /** 묶음 이름. 소속 회사(employer)가 있으면 그 이름, 없으면 organization, 둘 다 없으면 "[ ]" */
  name: string;
  /** 소속 회사 묶음의 재직 기간 표기 ("2022.10 –"). organization 묶음에는 없다 */
  since?: string;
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
    const name =
      project.employer ?? project.organization ?? UNKNOWN_ORGANIZATION;
    groups.set(name, [...(groups.get(name) ?? []), project]);
  }

  return Array.from(groups, ([name, items]) => {
    const employer = items.find((project) => project.employer === name)
      ?.employer;
    return {
      name,
      since: employer ? formatSince(employers[employer].since) : undefined,
      items: items.map((project) => ({
        slug: project.slug,
        title: project.title,
        period: project.period ? formatPeriod(project.period) : UNKNOWN_PERIOD,
        client:
          project.organization && project.organization !== name
            ? project.organization
            : undefined,
        roleParts: project.role ? splitMeta(project.role) : [],
        href: getProjectDetailHref(project.slug),
        current: Boolean(project.period?.includes(CURRENT_MARK)),
      })),
    };
  });
}
