export type ProjectCategory = "work" | "personal";

export interface Project {
  slug: string;
  category: ProjectCategory;
  title: string;
  description: string;
  detail?: string;
  /** 확인되지 않은 기간은 생략 (상세 페이지에서 표기 보류) */
  period?: string;
  role?: string;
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
