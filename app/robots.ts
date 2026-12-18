// /portfolio/robots.txt는 크롤러가 읽지 않는다(도메인 루트만 유효). 루트 저장소로 옮길 때 재사용
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://kingkiboots.github.io/portfolio/sitemap.xml",
  };
}
