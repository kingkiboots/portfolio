export type ProjectCategory = "work" | "personal";

/**
 * 프로젝트 성격 분류.
 * - work: 회사 실무 프로젝트
 * - personal: 개인 프로젝트
 * - education: 교육·부트캠프·실습 과정 프로젝트
 */
export type ProjectKind = "work" | "personal" | "education";

import type { EmployerName } from "../data/employers";

export interface Project {
  slug: string;
  category: ProjectCategory;
  kind: ProjectKind;
  title: string;
  description: string;
  detail?: string;
  /** 확인되지 않은 기간은 생략 (상세 페이지에서 표기 보류) */
  period?: string;
  role?: string;
  /** 대상 조직(회사 프로젝트만). 시트 값만 쓴다 */
  organization?: string;
  /** 소속 회사. 경력 타임라인에서 묶는 데만 쓴다. 확인된 프로젝트만 채운다 */
  employer?: EmployerName;
  /** 링크 문구용 짧은 이름 ("{shortName} 사례 보기"). 없으면 title */
  shortName?: string;
  /** 메인 쇼케이스 카드의 성과 요약(최대 3줄). 시트 값만 쓴다 */
  highlights?: string[];
  tags: string[];
  thumbnail?: string;
  gif?: string;
  /** 상세 페이지 갤러리에 추가로 노출할 이미지 (thumbnail·gif 다음 순서) */
  images?: string[];
  size?: "sm" | "md";
  links?: {
    demo?: string;
    website?: string;
    github?: string;
  };
}
