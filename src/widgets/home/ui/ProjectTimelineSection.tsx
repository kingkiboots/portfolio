import Link from "next/link";
import {
  getProjectDetailHref,
  splitMeta,
  timelineItems,
  type TimelineItem,
} from "../model/project-highlights";

const titleLinkClass =
  "text-foreground hover:text-primary focus-visible:ring-primary focus-visible:ring-offset-background inline-flex min-h-11 items-center rounded-sm font-semibold text-balance underline-offset-4 transition-colors duration-150 hover:underline focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none active:opacity-70";

function RoleLines({ role, className }: { role: string; className: string }) {
  return (
    <p className={className}>
      {splitMeta(role).map((part) => (
        <span key={part} className="block">
          {part}
        </span>
      ))}
    </p>
  );
}

/** 진행 중인 항목: 크게, 먼저 */
function LeadItem({ item }: { item: TimelineItem }) {
  return (
    <>
      <p className="text-subtle text-xs tabular-nums">{item.period}</p>
      <Link
        href={getProjectDetailHref(item.slug)}
        className={`${titleLinkClass} text-lg`}
      >
        {item.title}
      </Link>
      <RoleLines role={item.role} className="text-foreground/80 -mt-1 text-sm" />
    </>
  );
}

/** 지난 항목: 기간 열 + 제목·역할, 밀도 높게 */
function PastItem({ item }: { item: TimelineItem }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-x-4 sm:grid-cols-[7.5rem_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)] xl:grid-cols-[7.5rem_minmax(0,1fr)]">
      <p className="text-subtle pt-0 text-xs tabular-nums sm:pt-3.5 lg:pt-0 xl:pt-3.5">
        {item.period}
      </p>
      <div className="min-w-0">
        <Link
          href={getProjectDetailHref(item.slug)}
          className={`${titleLinkClass} text-sm`}
        >
          {item.title}
        </Link>
        <RoleLines role={item.role} className="text-subtle -mt-2 text-xs" />
      </div>
    </div>
  );
}

export function ProjectTimelineSection() {
  const leadItems = timelineItems.filter((item) => item.current);
  const pastItems = timelineItems.filter((item) => !item.current);

  return (
    <section id="timeline" aria-labelledby="timeline-heading">
      <h2
        id="timeline-heading"
        className="text-foreground text-2xl font-bold tracking-[-0.02em] text-balance"
      >
        타임라인
      </h2>
      <ol className="mt-5">
        {leadItems.map((item) => (
          <li key={item.slug} className="pb-5">
            <LeadItem item={item} />
          </li>
        ))}
        {pastItems.map((item) => (
          <li key={item.slug} className="border-border border-t py-2 last:pb-0">
            <PastItem item={item} />
          </li>
        ))}
      </ol>
    </section>
  );
}
