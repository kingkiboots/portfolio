// 히어로 이름 위 재직 정보 줄의 문구.
// 이 문구는 경험 정리 봇이 관리한다. 사용자 확정(2027-01-01): A안, 둘째 줄 이름은 "주요 프로젝트". 문구를 바꿀 때는 이 파일만 고친다.
// 재직 시작 연월은 employers.ts, 프로젝트 이름은 projects.ts의 organization에서 가져온다.

/** 첫 줄 앞 이모지 (장식, aria-hidden) */
export const heroMetaEmoji = "💼";

/** 첫 줄: "{since}부터 {회사}({영문}) 재직 · {기간}" */
export const heroMetaTenure = {
  employer: "이포넷",
  employerEn: "E4NET",
  /** since와 회사 사이 */
  from: "부터 ",
  /** 회사 뒤 */
  suffix: " 재직",
  separator: " · ",
} as const;

/** 둘째 줄 라벨 */
export const heroMetaProjectsLabel = "주요 프로젝트";

/** 둘째 줄에 적을 프로젝트의 slug (projects.ts). 이름은 해당 항목의 organization을 쓴다 */
export const heroMetaProjectSlugs = [
  "lotte-hotel-renewal",
  "kbank-admin-portal",
  "woori-samsung-wallet-money",
  "bccard-bigdata-platform",
] as const;

/** 프로젝트 이름 사이 구분자 */
export const heroMetaProjectSeparator = " · ";
