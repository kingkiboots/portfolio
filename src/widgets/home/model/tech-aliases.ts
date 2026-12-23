// 프로젝트 tags의 표기와 기술 섹션(skill-groups.ts)의 표기를 맞추는 규칙.
// 저장소 데이터에서 확인된 표기 차이만 적는다. 같은 기술이라는 근거가 없는 쌍(예: Spring ↔ Spring Boot)은 넣지 않는다.

/** 키: 정규화된 별칭(소문자), 값: 정규화된 대표 이름(소문자) */
export const TECH_ALIASES: Readonly<Record<string, string>> = {
  gitlab: "gitlab ci/cd", // kbank-admin-portal tags의 "GitLab"
  "react.js": "react", // e4-edu-web tags의 "React.js"
  "axios-mock-adapter": "axios mock adapter", // 문서 표기
};

/** 대소문자·앞뒤 공백을 무시하고 별칭을 대표 이름으로 바꾼 비교용 키 */
export function normalizeTech(name: string): string {
  const key = name.trim().toLowerCase();
  return TECH_ALIASES[key] ?? key;
}
