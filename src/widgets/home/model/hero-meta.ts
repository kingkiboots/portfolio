// 히어로 재직 정보 줄의 값. 문구는 hero-meta-copy.ts, 재직 시작은 employers.ts, 이름은 projects.ts에서 가져온다.
import { employers, getProjectBySlug } from "@/features/project-card";
import {
  heroMetaProjectSlugs,
  heroMetaTenure,
} from "./hero-meta-copy";

/** "2022.10" → { year, month } */
function parseYearMonth(value: string): { year: number; month: number } {
  const [year, month] = value.split(".").map(Number);
  return { year, month };
}

/** 사이트 기준 시간대(한국)의 연·월 */
function seoulYearMonth(date: Date): { year: number; month: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "numeric",
  }).formatToParts(date);
  const get = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value);
  return { year: get("year"), month: get("month") };
}

/** 재직 기간 "N년 M개월". 개월이 0이면 "N년", 1년 미만이면 "M개월" */
export function formatTenure(since: string, now: Date = new Date()): string {
  const start = parseYearMonth(since);
  const current = seoulYearMonth(now);
  const months = Math.max(
    0,
    (current.year - start.year) * 12 + (current.month - start.month),
  );
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (years === 0) return `${rest}개월`;
  if (rest === 0) return `${years}년`;
  return `${years}년 ${rest}개월`;
}

export const heroMetaSince = employers[heroMetaTenure.employer].since;

/** 빌드 시점에 계산한 재직 기간. 정적 HTML에 들어가고, 마운트 뒤 클라이언트에서 다시 계산한다 */
export const heroMetaBuildTenure = formatTenure(heroMetaSince);

/** 둘째 줄 프로젝트 이름 (projects.ts organization) */
export const heroMetaProjectNames = heroMetaProjectSlugs
  .map((slug) => getProjectBySlug(slug)?.organization)
  .filter((name): name is string => Boolean(name));
