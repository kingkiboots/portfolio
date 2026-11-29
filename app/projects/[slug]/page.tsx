import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAllProjectSlugs,
  getProjectBySlug,
} from "@/features/project-card";
import { getPostBySlug } from "@/shared/lib/mdx";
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

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.title} | 김기현 포트폴리오`,
    description: project.description,
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const post = getPostBySlug(slug);

  if (!project) notFound();

  return <ProjectDetailPage project={project} post={post} />;
}
