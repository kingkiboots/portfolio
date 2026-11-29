import Link from "next/link";
import { projects } from "@/features/project-card";
import {
  groupKeyResults,
  keyResults,
  splitMeta,
} from "../model/project-highlights";
import { textLinkClass } from "./link-styles";

const resultGroups = groupKeyResults(keyResults);

/** "/projects/lotte-hotel-renewal/" → 해당 프로젝트 */
function findProjectByHref(href: string) {
  const slug = href.split("/").filter(Boolean).pop();
  return projects.find((p) => p.slug === slug);
}

/**
 * 핵심 성과 — 히어로 오른쪽 열에 놓인다.
 * 가로 통계 스트립 대신 "어느 프로젝트 / 내 역할 / 성과"로 묶어 맥락과 함께 보여준다.
 */
export function KeyResultsSection() {
  return (
    <section id="summary" aria-labelledby="summary-heading" className="min-w-0">
      <h2
        id="summary-heading"
        className="text-subtle text-sm font-semibold"
      >
        핵심 성과
      </h2>
      <ul className="mt-3">
        {resultGroups.map((group) => {
          const project = findProjectByHref(group.href);
          const isPersonal = project?.category === "personal";
          const headingId = `summary-${group.href.replace(/\W+/g, "-")}`;

          return (
            <li
              key={group.href}
              className="border-border border-t py-4 first:border-t-0 first:pt-1 last:pb-0"
            >
              <article aria-labelledby={headingId}>
                <h3
                  id={headingId}
                  className="text-foreground text-sm font-semibold text-balance"
                >
                  {isPersonal ? "개인 프로젝트" : project?.title}
                </h3>
                {!isPersonal && project?.role ? (
                  <dl className="mt-1 flex gap-2 text-xs">
                    <dt className="text-subtle shrink-0">내 역할</dt>
                    <dd className="text-foreground font-medium">
                      {splitMeta(project.role).map((part) => (
                        <span key={part} className="block">
                          {part}
                        </span>
                      ))}
                    </dd>
                  </dl>
                ) : null}

                <ul className="mt-3 space-y-3">
                  {group.results.map((result) => (
                    <li key={result.value}>
                      <p className="text-foreground text-2xl leading-tight font-bold tracking-[-0.02em] tabular-nums">
                        {result.value}
                      </p>
                      <p className="text-subtle mt-1 text-sm text-pretty">
                        {result.label}
                      </p>
                      {result.note ? (
                        <p className="text-subtle mt-0.5 text-xs">
                          ※ {result.note}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>

                <Link href={group.href} className={`${textLinkClass} mt-1`}>
                  {group.linkLabel}
                </Link>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
