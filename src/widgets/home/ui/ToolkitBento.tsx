"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useSectionView } from "@/shared/lib/analytics/use-section-view";
import { useHeadingReveal } from "@/shared/lib/use-heading-reveal";
import type { BentoProject, MappedGroup } from "../model/toolkit-mapping";
import { TechGlyph } from "./TechGlyph";
import { TechSearch, matchesTech } from "./TechSearch";
import { chipClass, compactLinkClass, focusRing } from "./link-styles";
import css from "./toolkit-bento.module.css";

const SPANS = [css.span4, css.span2, css.span2, css.span4];

const filterButton = `${chipClass} min-h-11 cursor-pointer gap-2 duration-150 transition-[color,background-color,border-color] motion-reduce:transition-none hover:border-primary ${focusRing}`;
const selectedClass = "border-primary bg-primary/15 font-semibold";

/**
 * 기술(#skills). 벤토 격자의 기술 칩을 눌러 사용한 프로젝트를 본다.
 * 기술을 고르기 전에는 프로젝트 카드를 그리지 않는다.
 */
export function ToolkitBento({
  groups,
  projects,
}: {
  groups: MappedGroup[];
  projects: BentoProject[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionView(sectionRef, "skills");
  const headingRef = useRef<HTMLHeadingElement>(null);
  useHeadingReveal(headingRef);
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [cleared, setCleared] = useState(false);

  const select = (key: string | null) => {
    setSelected(key);
    setCleared(key === null);
  };

  // "선택 해제" 버튼은 누르면 사라지므로, 방금 고른 칩(보이면) 또는 검색 입력으로 포커스를 옮긴다
  const clearSelection = () => {
    const prev = selected;
    select(null);
    requestAnimationFrame(() => {
      const root = sectionRef.current;
      if (!root) return;
      const chip =
        prev === null
          ? null
          : root.querySelector<HTMLButtonElement>(`button[data-tech-key="${CSS.escape(prev)}"]`);
      const target =
        chip && chip.getClientRects().length > 0 ? chip : root.querySelector<HTMLInputElement>("input");
      target?.focus();
    });
  };

  const allItems = groups.flatMap((g) => g.items);
  const selectedTech = allItems.find((item) => item.key === selected);
  // 검색에 맞는 칩. 선택된 칩이 가려져도 선택은 유지된다
  const matched = allItems.filter((item) => matchesTech(item.name, query));
  const onSearchEnter = () => {
    if (matched.length === 1 && matched[0].projects.length > 0) {
      select(matched[0].key);
    }
  };

  const shown =
    selected === null ? [] : projects.filter((p) => p.tagKeys.includes(selected));
  const status = selectedTech
    ? `${selectedTech.name} · 프로젝트 ${shown.length}개`
    : cleared
      ? "선택이 해제되었습니다."
      : "";

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section"
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <h2 ref={headingRef} id="skills-heading" className="sec-title mb-10 md:mb-14">
          기술
        </h2>

        <TechSearch
          value={query}
          onChange={setQuery}
          onEnter={onSearchEnter}
          noMatch={matched.length === 0}
        />
        <div className={css.bento}>
          {groups.map((group, index) => (
            <div
              key={group.title}
              role="group"
              aria-labelledby={`bento-${index}`}
              className={`${css.tone} ${SPANS[index % SPANS.length]} border-border bg-surface rounded-xl border p-5 ${
                group.items.some((item) => matchesTech(item.name, query))
                  ? ""
                  : "hidden"
              }`}
              data-tone={group.tone}
            >
              <h3
                id={`bento-${index}`}
                className="flex items-center gap-2 text-base font-semibold"
              >
                <span className={css.swatch} aria-hidden="true" />
                {group.title}
              </h3>
              <p className="text-subtle mt-1 text-xs">
                {group.evidence.join(" · ")}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  if (!matchesTech(item.name, query)) return null;
                  const content = (
                    <>
                      <TechGlyph icon={item.icon} />
                      {item.name}
                    </>
                  );
                  if (item.projects.length === 0) {
                    return (
                      <li key={item.name}>
                        <span
                          className={`${chipClass} text-subtle min-h-8 gap-2 border-dashed`}
                        >
                          {content}
                          <span className="sr-only">(연결된 프로젝트 없음)</span>
                        </span>
                      </li>
                    );
                  }
                  const pressed = selected === item.key;
                  return (
                    <li key={item.name}>
                      <button
                        type="button"
                        aria-pressed={pressed}
                        data-tech-key={item.key}
                        onClick={() => select(pressed ? null : item.key)}
                        className={`${filterButton} ${pressed ? selectedClass : ""}`}
                      >
                        {content}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex min-h-11 flex-wrap items-center gap-3">
          {/* 선택 전에는 해제할 것이 없어 버튼을 두지 않는다. 자리는 비워 두어 아래가 밀리지 않는다 */}
          {selected !== null && (
            <button
              type="button"
              onClick={clearSelection}
              className={filterButton}
            >
              선택 해제
            </button>
          )}
          <p aria-live="polite" className="text-subtle min-h-5 text-sm">
            {status}
          </p>
        </div>

        {/* 안내와 카드가 같은 자리를 쓰므로 최소 높이를 잡아 둔다 */}
        <div className="mt-4 min-h-40">
          {selected === null ? (
            <p className="text-subtle border-border rounded-xl border border-dashed p-6 text-sm">
              위에서 기술을 선택하거나 검색하면 사용한 프로젝트가 표시됩니다.
            </p>
          ) : (
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {shown.map((project) => (
                <li
                  key={project.slug}
                  className="border-border bg-surface rounded-xl border p-5"
                >
                  <h3 className="text-base font-semibold">{project.label}</h3>
                  {project.period && (
                    <p className="text-subtle mt-1 text-xs">{project.period}</p>
                  )}
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.map((tag, i) => (
                      <li
                        key={tag}
                        className={`${chipClass} px-2 py-0.5 ${
                          project.tagKeys[i] === selected ? selectedClass : ""
                        }`}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={project.href}
                    className={`${compactLinkClass} mt-3 -ml-1`}
                  >
                    {project.label} 보기
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
