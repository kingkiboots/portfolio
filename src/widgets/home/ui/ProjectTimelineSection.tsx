import Link from "next/link";
import {
  getProjectDetailHref,
  timelineItems,
} from "../model/project-highlights";

export function ProjectTimelineSection() {
  return (
    <section id="timeline" aria-labelledby="timeline-heading">
      <h2
        id="timeline-heading"
        className="text-foreground text-2xl font-bold tracking-[-0.02em] text-balance"
      >
        타임라인
      </h2>
      <p className="text-subtle mt-1 text-xs">기간이 확인된 프로젝트는 최신순으로 표시합니다.</p>
      <ol className="border-border mt-5 border-l">
        {timelineItems.map((item) => (
          <li key={item.slug} className="relative pb-4 pl-5 last:pb-0">
            <span
              aria-hidden="true"
              className={`absolute top-2 -left-[5px] h-2.5 w-2.5 rounded-full border-2 ${
                item.current
                  ? "border-primary bg-primary"
                  : "border-border bg-surface"
              }`}
            />
            <p className="text-subtle text-xs tabular-nums">{item.period}</p>
            <Link
              href={getProjectDetailHref(item.slug)}
              className="text-foreground hover:text-primary focus-visible:ring-primary focus-visible:ring-offset-background inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-balance underline-offset-4 transition-colors duration-150 hover:underline focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none active:opacity-70"
            >
              {item.title}
            </Link>
            <p className="text-subtle -mt-2 text-xs">{item.role}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
