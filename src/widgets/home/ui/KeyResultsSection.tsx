import Link from "next/link";
import { keyResults } from "../model/project-highlights";
import { textLinkClass } from "./link-styles";

export function KeyResultsSection() {
  return (
    <section
      id="summary"
      className="pt-4 pb-12 sm:pb-16"
      aria-labelledby="summary-heading"
    >
      <div className="container">
        <h2
          id="summary-heading"
          className="text-subtle mb-4 text-sm font-semibold"
        >
          핵심 성과
        </h2>
        <ul className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {keyResults.map((result) => (
            <li
              key={result.value}
              className="border-border bg-surface flex flex-col rounded-xl border p-4 shadow-xs sm:p-5"
            >
              <p className="text-foreground text-xl font-bold tracking-[-0.02em] tabular-nums sm:text-2xl lg:text-3xl">
                {result.value}
              </p>
              <p className="text-subtle mt-2 text-sm text-pretty">
                {result.label}
              </p>
              {result.note ? (
                <p className="text-subtle mt-1 text-xs">※ {result.note}</p>
              ) : null}
              <div className="mt-auto pt-2">
                <Link href={result.href} className={textLinkClass}>
                  {result.linkLabel}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
