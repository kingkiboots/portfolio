import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAllProjectSlugs,
  getProjectBySlug,
  getProjectSeo,
  type Project,
} from "@/features/project-card";
import {
  DEFAULT_OG_IMAGE,
  OG_IMAGE_SIZE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "@/shared/config/site";
import { getPostBySlug } from "@/shared/lib/mdx";
import { JsonLd } from "@/shared/ui";
import ProjectDetailPage from "@/views/project-detail";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// 게시 대상은 projects.ts에 등록된 프로젝트만.
// 목록에서 제외한 프로젝트의 MDX는 파일이 남아 있어도 페이지를 생성하지 않는다.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

// 상세 공유 이미지: public/og/projects/<slug>.png가 있으면 그것을, 없으면 기본 이미지를 쓴다.
// 빌드 시점에만 실행된다(fs는 이 서버 파일 밖으로 내보내지 않는다).
function getProjectOgImage(slug: string): string {
  const file = path.join(process.cwd(), "public", "og", "projects", `${slug}.png`);
  return fs.existsSync(file) ? `/og/projects/${slug}.png` : DEFAULT_OG_IMAGE;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const { description } = getProjectSeo(project);
  // <title>은 layout의 template이 " | 김기현 포트폴리오"를 붙인다. og/twitter에는 template이 적용되지 않아 전체 문자열을 넣는다
  const fullTitle = `${project.title} | ${SITE_NAME}`;
  const image = getProjectOgImage(slug);

  return {
    title: project.title,
    description,
    alternates: { canonical: "./" },
    openGraph: {
      type: "article",
      locale: "ko_KR",
      siteName: SITE_NAME,
      url: "./",
      title: fullTitle,
      description,
      images: [{ url: image, ...OG_IMAGE_SIZE, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

// 상세 JSON-LD: CreativeWork + BreadcrumbList(홈 > 프로젝트명). image는 넣지 않는다.
function buildProjectJsonLd(project: Project) {
  const url = absoluteUrl(`/projects/${project.slug}`);
  const { description, temporalCoverage } = getProjectSeo(project);
  const github = project.links?.github;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        name: project.title,
        description,
        url,
        inLanguage: "ko-KR",
        author: { "@id": `${SITE_URL}#person` },
        creator: { "@id": `${SITE_URL}#person` },
        isPartOf: { "@id": `${SITE_URL}#website` },
        keywords: project.tags,
        // 기간이 확정된 프로젝트만
        ...(temporalCoverage ? { temporalCoverage } : {}),
        // 공개 저장소가 있는 프로젝트만
        ...(github ? { sameAs: github } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: project.title, item: url },
        ],
      },
    ],
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const post = getPostBySlug(slug);

  if (!project) notFound();

  return (
    <>
      <JsonLd data={buildProjectJsonLd(project)} />
      <ProjectDetailPage project={project} post={post} />
    </>
  );
}
