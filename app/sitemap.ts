import type { MetadataRoute } from "next";
import { getAllProjectSlugs } from "@/features/project-card";
import { absoluteUrl } from "@/shared/config/site";

// output: "export"에서 sitemap.xml을 빌드 시점에 파일로 만든다
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/") },
    ...getAllProjectSlugs().map((slug) => ({
      url: absoluteUrl(`/projects/${slug}`),
    })),
  ];
}
