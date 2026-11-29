import Link from "next/link";
import { projects, type Project } from "@/features/project-card";
import {
  FEATURED_WORK_SLUGS,
  formatPeriod,
  formatTagLabel,
  getProjectDetailHref,
  projectHighlights,
  splitMeta,
} from "../model/project-highlights";
import { chipClass, subtleLinkClass, textLinkClass } from "./link-styles";

const MAX_VISIBLE_TAGS = 6;

const featuredSlugs: readonly string[] = FEATURED_WORK_SLUGS;

const workProjects = projects.filter((p) => p.category === "work");
const personalProjects = projects.filter((p) => p.category === "personal");

const featuredWork = FEATURED_WORK_SLUGS.map((slug) =>
  workProjects.find((p) => p.slug === slug),
).filter((p): p is Project => Boolean(p));
const otherWork = workProjects.filter((p) => !featuredSlugs.includes(p.slug));

function getProjectView(project: Project) {
  const highlight = projectHighlights[project.slug];
  const period = project.period
    ? formatPeriod(project.period)
    : highlight?.periodFallback;
  const shortName = highlight?.shortName ?? project.title;
  const visibleTags = project.tags.slice(0, MAX_VISIBLE_TAGS);
  return {
    highlight,
    period,
    shortName,
    visibleTags,
    hiddenTagCount: project.tags.length - visibleTags.length,
    headingId: `project-${project.slug}-title`,
    isPersonal: project.category === "personal",
  };
}

/** 대상 조직과 기간을 가운뎃점 없이 줄바꿈으로 */
function ProjectMeta({ project }: { project: Project }) {
  const { highlight, period, isPersonal } = getProjectView(project);
  if (!isPersonal && !highlight?.organization && !period) return null;

  return (
    <div className="text-xs">
      {isPersonal ? (
        <p className="text-foreground font-semibold">개인</p>
      ) : highlight?.organization ? (
        <p className="text-foreground font-semibold">
          {highlight.organization}
        </p>
      ) : null}
      {period ? <p className="text-subtle mt-0.5 tabular-nums">{period}</p> : null}
    </div>
  );
}

/** 내 역할: 라벨-값 구조, " · "로 이어진 역할은 줄바꿈 */
function ProjectRole({ role }: { role?: string }) {
  if (!role) return null;
  return (
    <dl className="mt-2 flex gap-2 text-sm">
      <dt className="text-subtle shrink-0">내 역할</dt>
      <dd className="text-foreground font-semibold">
        {splitMeta(role).map((part) => (
          <span key={part} className="block">
            {part}
          </span>
        ))}
      </dd>
    </dl>
  );
}

function ProjectBullets({ bullets }: { bullets?: string[] }) {
  if (!bullets?.length) return null;
  return (
    <ul className="text-foreground/80 marker:text-tertiary list-disc space-y-1.5 pl-5 text-sm text-pretty">
      {bullets.slice(0, 3).map((bullet) => (
        <li key={bullet}>{bullet}</li>
      ))}
    </ul>
  );
}

function ProjectTags({ project }: { project: Project }) {
  const { visibleTags, hiddenTagCount } = getProjectView(project);
  if (visibleTags.length === 0) return null;
  return (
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
  );
}

/** 상세·라이브 링크 (화살표 없이 문구만) */
function ProjectLinks({ project }: { project: Project }) {
  const { shortName } = getProjectView(project);
  return (
    <div className="flex flex-wrap items-center gap-x-4">
      <Link href={getProjectDetailHref(project.slug)} className={textLinkClass}>
        {shortName} 사례 보기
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
  );
}

/** 대표 업무 프로젝트: 큰 카드 */
function FeaturedProjectCard({ project }: { project: Project }) {
  const { highlight, headingId } = getProjectView(project);

  return (
    <article
      aria-labelledby={headingId}
      className="border-border bg-surface flex h-full flex-col rounded-2xl border p-6 shadow-xs"
    >
      <ProjectMeta project={project} />
      <h3
        id={headingId}
        className="text-foreground mt-3 text-xl font-semibold text-balance"
      >
        {project.title}
      </h3>
      <ProjectRole role={project.role} />
      <div className="mt-4">
        <ProjectBullets bullets={highlight?.bullets} />
      </div>
      <div className="mt-auto space-y-2 pt-5">
        <ProjectTags project={project} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

/** 나머지 프로젝트: 카드 대신 구분선 리스트 행 (밀도를 높여 대표 카드와 위계 차이) */
function ProjectRow({ project }: { project: Project }) {
  const { highlight, headingId } = getProjectView(project);

  return (
    <article
      aria-labelledby={headingId}
      className="grid grid-cols-1 gap-x-10 gap-y-3 py-6 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]"
    >
      <div className="min-w-0">
        <ProjectMeta project={project} />
        <h3
          id={headingId}
          className="text-foreground mt-2 text-base font-semibold text-balance"
        >
          {project.title}
        </h3>
        <ProjectRole role={project.role} />
      </div>
      <div className="min-w-0 space-y-3">
        <ProjectBullets bullets={highlight?.bullets} />
        <ProjectTags project={project} />
        <ProjectLinks project={project} />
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
        <header className="mb-8 flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <h2
            id="projects-heading"
            className="text-foreground text-2xl font-bold tracking-[-0.02em] text-balance sm:text-3xl"
          >
            프로젝트
          </h2>
          <dl className="text-subtle flex gap-4 text-sm">
            <div className="flex gap-1.5">
              <dt>업무</dt>
              <dd className="text-foreground font-semibold tabular-nums">
                {workProjects.length}
              </dd>
            </div>
            <div className="flex gap-1.5">
              <dt>개인</dt>
              <dd className="text-foreground font-semibold tabular-nums">
                {personalProjects.length}
              </dd>
            </div>
          </dl>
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
            <li key={project.slug} className="min-w-0">
              <FeaturedProjectCard project={project} />
            </li>
          ))}
        </ul>
        <ul
          aria-label="업무 프로젝트 (계속)"
          className="divide-border border-border mt-6 divide-y border-y"
        >
          {otherWork.map((project) => (
            <li key={project.slug}>
              <ProjectRow project={project} />
            </li>
          ))}
        </ul>

        <div className="mt-12 mb-1">
          <p
            id="projects-personal"
            className="text-subtle text-sm font-semibold"
          >
            개인 프로젝트
          </p>
          <p className="text-subtle mt-1 text-sm">
            AI와 설계를 결정·논의하고 구현 대부분은 바이브 코딩으로 진행했습니다.
          </p>
        </div>
        <ul
          aria-labelledby="projects-personal"
          className="divide-border border-border divide-y border-y"
        >
          {personalProjects.map((project) => (
            <li key={project.slug}>
              <ProjectRow project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
