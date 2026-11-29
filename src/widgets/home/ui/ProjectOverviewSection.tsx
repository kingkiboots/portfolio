import Link from "next/link";
import { projects, type Project } from "@/features/project-card";
import {
  FEATURED_WORK_SLUGS,
  formatPeriod,
  formatTagLabel,
  getProjectDetailHref,
  projectHighlights,
} from "../model/project-highlights";
import { chipClass, subtleLinkClass, textLinkClass } from "./link-styles";
import { ProjectOverviewThumbnail } from "./ProjectOverviewThumbnail";

const MAX_VISIBLE_TAGS = 6;

const featuredSlugs: readonly string[] = FEATURED_WORK_SLUGS;

const workProjects = projects.filter((p) => p.category === "work");
const personalProjects = projects.filter((p) => p.category === "personal");

const featuredWork = FEATURED_WORK_SLUGS.map((slug) =>
  workProjects.find((p) => p.slug === slug),
).filter((p): p is Project => Boolean(p));
const otherWork = workProjects.filter((p) => !featuredSlugs.includes(p.slug));

interface ProjectOverviewCardProps {
  project: Project;
  featured?: boolean;
}

function ProjectOverviewCard({
  project,
  featured = false,
}: ProjectOverviewCardProps) {
  const highlight = projectHighlights[project.slug];
  const isPersonal = project.category === "personal";
  const period = project.period
    ? formatPeriod(project.period)
    : highlight?.periodFallback;
  const shortName = highlight?.shortName ?? project.title;
  const visibleTags = project.tags.slice(0, MAX_VISIBLE_TAGS);
  const hiddenTagCount = project.tags.length - visibleTags.length;
  const headingId = `project-${project.slug}-title`;

  return (
    <article
      aria-labelledby={headingId}
      className={`group border-border bg-surface flex h-full flex-col overflow-hidden border shadow-xs ${
        featured ? "rounded-2xl" : "rounded-xl"
      }`}
    >
      {/* 0. 스크린샷 (모바일·데스크톱 모두 텍스트 위) */}
      <ProjectOverviewThumbnail project={project} />

      <div className={`flex flex-1 flex-col ${featured ? "p-6" : "p-5"}`}>
        {/* 1. 대상 조직 · 기간 */}
        {isPersonal || highlight?.organization || period ? (
          <p className="text-subtle flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
            {isPersonal ? (
              <span className="border-border text-foreground rounded-sm border px-1.5 py-0.5 font-semibold">
                개인
              </span>
            ) : null}
            {highlight?.organization ? (
              <span className="text-foreground font-semibold">
                {highlight.organization}
              </span>
            ) : null}
            {highlight?.organization && period ? (
              <span aria-hidden="true">·</span>
            ) : null}
            {period ? <span className="tabular-nums">{period}</span> : null}
          </p>
        ) : null}

        {/* 2. 프로젝트명 */}
        <h3
          id={headingId}
          className={`text-foreground mt-2 font-semibold text-balance ${
            featured ? "text-lg" : "text-base"
          }`}
        >
          {project.title}
        </h3>

        {/* 3. 내 역할 */}
        {project.role ? (
          <p className="mt-2 text-sm">
            <span className="text-subtle mr-2">내 역할</span>
            <strong className="text-foreground font-semibold">
              {project.role}
            </strong>
          </p>
        ) : null}

        {/* 4. 성과·행동 불릿 (최대 3개) */}
        {highlight?.bullets.length ? (
          <ul className="text-foreground/80 marker:text-tertiary mt-3 list-disc space-y-1.5 pl-5 text-sm text-pretty">
            {highlight.bullets.slice(0, 3).map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto pt-4">
          {/* 5. 기술 태그 */}
          {visibleTags.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5" aria-label="사용 기술">
              {visibleTags.map((tag) => (
                <li key={tag} className={chipClass}>
                  {formatTagLabel(tag)}
                </li>
              ))}
              {hiddenTagCount > 0 ? (
                <li className={chipClass}>
                  <span aria-hidden="true">+{hiddenTagCount}</span>
                  <span className="sr-only">외 {hiddenTagCount}개</span>
                </li>
              ) : null}
            </ul>
          ) : null}

          {/* 6. 상세·라이브 링크 */}
          <div className="mt-2 flex flex-wrap items-center gap-x-4">
            <Link
              href={getProjectDetailHref(project.slug)}
              className={textLinkClass}
            >
              {shortName} 사례 보기
              <span aria-hidden="true">→</span>
            </Link>
            {project.links?.website ? (
              <a
                href={project.links.website}
                target="_blank"
                rel="noopener noreferrer"
                className={subtleLinkClass}
              >
                사이트 열기
                <span className="sr-only">({shortName}, 새 창)</span>
              </a>
            ) : null}
            {project.links?.github ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={subtleLinkClass}
              >
                GitHub
                <span className="sr-only">({shortName} 저장소, 새 창)</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectOverviewSection() {
  return (
    <section
      id="projects"
      className="section bg-surface-elevated/50"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <header className="mb-8 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2
            id="projects-heading"
            className="text-foreground text-2xl font-bold tracking-[-0.02em] text-balance sm:text-3xl"
          >
            프로젝트
          </h2>
          <p className="text-subtle text-sm">
            업무 {workProjects.length} · 개인 {personalProjects.length}
          </p>
        </header>

        <p
          id="projects-work-label"
          className="text-subtle mb-3 text-sm font-semibold"
        >
          업무 프로젝트
        </p>
        <ul
          aria-labelledby="projects-work-label"
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {featuredWork.map((project) => (
            <li key={project.slug}>
              <ProjectOverviewCard project={project} featured />
            </li>
          ))}
        </ul>
        <ul
          aria-label="업무 프로젝트 (계속)"
          className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {otherWork.map((project) => (
            <li key={project.slug}>
              <ProjectOverviewCard project={project} />
            </li>
          ))}
        </ul>

        <p
          id="projects-personal"
          className="text-subtle mt-10 mb-3 text-sm font-semibold"
        >
          개인 프로젝트
          <span className="ml-2 font-normal">
            AI와 설계를 결정·논의하고 구현 대부분은 바이브 코딩으로
            진행했습니다.
          </span>
        </p>
        <ul
          aria-labelledby="projects-personal"
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {personalProjects.map((project) => (
            <li key={project.slug}>
              <ProjectOverviewCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
