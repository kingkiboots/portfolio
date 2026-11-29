"use client";

import { ProjectThumbnail } from "@/entities/project";
import {
  getProjectUrl,
  useOgImage,
  type Project,
} from "@/features/project-card";
import { useBreakpoint } from "@/shared/lib";

interface ProjectOverviewThumbnailProps {
  project: Project;
}

// 기존 ProjectCard(a541251 ProjectsSection)와 같은 방식:
// projects.ts thumbnail → 없으면 라이브 링크 OG 이미지 → 없으면 플레이스홀더.
// featured=false로 넘겨 항상 aspect-video(16:9)를 유지해 CLS를 막는다.
export function ProjectOverviewThumbnail({
  project,
}: ProjectOverviewThumbnailProps) {
  const { ogImage, loading: ogLoading } = useOgImage(
    project.thumbnail ? null : getProjectUrl(project),
  );
  const isMd = useBreakpoint("md");

  return (
    <div className="border-border border-b">
      <ProjectThumbnail
        title={project.title}
        thumbnailSrc={project.thumbnail || ogImage}
        gif={project.gif}
        ogLoading={ogLoading}
        canHover={isMd}
      />
    </div>
  );
}
