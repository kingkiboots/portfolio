// 사이트 기준 주소와 SEO 공통 상수.
// basePath("/portfolio")는 GitHub Actions 빌드에서만 붙지만, 검색·공유용 절대 주소는 항상 배포 주소를 쓴다.

/** 배포 주소. 끝 슬래시 포함 (trailingSlash: true) */
export const SITE_URL = "https://kingkiboots.github.io/portfolio/";

export const SITE_NAME = "김기현 포트폴리오";

/** 홈 title. 상세는 "<프로젝트명> | 김기현 포트폴리오" (layout의 title.template) */
export const HOME_TITLE = "김기현 | 프론트엔드 개발자 포트폴리오";
export const TITLE_TEMPLATE = `%s | ${SITE_NAME}`;

export const HOME_DESCRIPTION =
  "프론트엔드 개발자 김기현(kingkiboots)의 포트폴리오입니다. 여러 업무 화면이 함께 쓰는 컴포넌트와 라우팅을 개발했고, 롯데호텔 채널시스템과 케이뱅크 관리자 포털에서 공통 개발을 맡았습니다.";

/** 기본 공유 이미지 (public/ 기준 경로, 1200×630) */
export const DEFAULT_OG_IMAGE = "/og/og-default.png";

export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

/**
 * 사이트 안 경로를 SITE_URL 기준 절대 주소로 바꾼다.
 * - 페이지 경로는 끝 슬래시를 붙인다: "/projects/foo" → ".../portfolio/projects/foo/"
 * - 파일 경로(확장자 있음)는 그대로 둔다: "/sitemap.xml" → ".../portfolio/sitemap.xml"
 */
export function absoluteUrl(path = "/"): string {
  const trimmed = path.replace(/^\/+/, "");
  if (!trimmed) return SITE_URL;

  const [pathname, suffix = ""] = trimmed.split(/(?=[?#])/, 2);
  const lastSegment = pathname.split("/").pop() ?? "";
  const isFile = lastSegment.includes(".");
  const normalized =
    isFile || pathname.endsWith("/") || !pathname ? pathname : `${pathname}/`;

  return `${SITE_URL}${normalized}${suffix}`;
}
