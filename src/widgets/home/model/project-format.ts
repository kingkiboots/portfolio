// projects.ts 값을 화면 표기로 바꾸는 함수들. 값 자체(단어·수치)는 바꾸지 않는다.

/** projects.ts에 기간이 없을 때의 표기 (값을 지어내지 않는다) */
export const UNKNOWN_PERIOD = "기간 [ ]";

/** "2025.12 - 2026.05" → "2025.12 – 2026.05" */
export function formatPeriod(period: string): string {
  return period.replace(" - ", " – ");
}

/** 끝나지 않은 기간. "2022.10" → "2022.10 –" */
export function formatSince(start: string): string {
  return `${start} –`;
}

/**
 * " · "로 이어진 역할 문자열을 항목 배열로 나눈다 (단어는 그대로, 가운뎃점은 줄바꿈 구조로 대체)
 * "기획·설계"처럼 공백 없는 가운뎃점은 낱말 안의 표기이므로 나누지 않는다.
 */
export function splitMeta(text: string): string[] {
  return text.split(" · ");
}

/** "케이뱅크·롯데호텔·이포넷" 같은 근거 목록을 항목 배열로 나눈다 (단어는 그대로) */
export function splitList(text: string): string[] {
  return text.split("·");
}

export function getProjectDetailHref(slug: string): string {
  return `/projects/${slug}/`;
}
