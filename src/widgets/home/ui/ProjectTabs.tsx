"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { CommonImage } from "@/shared/ui/CommonImage";
import { useHeadingReveal } from "@/shared/lib/use-heading-reveal";
import type { ProjectTab } from "../model/project-tabs";
import { textLinkClass } from "./link-styles";

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * 회사 프로젝트 탭 바로가기. 탭을 고르면 그 프로젝트의 단계 목록(문제/해결/결과 등)을 보여 주고,
 * 단계 목록은 한 번에 하나만 펼친다. 고정(pin) 없이 일반 흐름에 놓는다.
 */
export function ProjectTabs({ tabs }: { tabs: ProjectTab[] }) {
  const baseId = useId();
  const [activeTab, setActiveTab] = useState(0);
  const [openStep, setOpenStep] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  useHeadingReveal(headingRef);

  const selectTab = (index: number) => {
    setActiveTab(index);
    setOpenStep(0);
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = tabs.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    selectTab(next);
    tabRefs.current[next]?.focus();
  };

  const tab = tabs[activeTab];
  if (!tab) return null;

  return (
    <section
      id="project-tabs"
      className="pt"
      aria-labelledby="project-tabs-heading"
    >
      <div className="pt-inner">
        <h2 ref={headingRef} id="project-tabs-heading" className="pt-heading">
          주요 프로젝트 바로가기
        </h2>

        <div className="pt-tablist" role="tablist" aria-label="주요 프로젝트">
          {tabs.map((item, index) => (
            <button
              key={item.slug}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.slug}`}
              className="pt-tab"
              aria-selected={index === activeTab}
              aria-controls={`${baseId}-panel`}
              tabIndex={index === activeTab ? 0 : -1}
              onClick={() => selectTab(index)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              <span className="pt-tab-num" aria-hidden="true">
                {pad(index + 1)}
              </span>
              <span className="pt-tab-name">{item.shortName}</span>
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${tab.slug}`}
          className="pt-panel"
          tabIndex={0}
        >
          <div className="pt-main">
            <p className="pt-period">{tab.period}</p>
            <h3 className="pt-title">{tab.title}</h3>
            {tab.roleParts.length > 0 ? (
              <p className="pt-role">{tab.roleParts.join(", ")}</p>
            ) : null}

            <ol className="pt-steps">
              {tab.steps.map((step, index) => {
                const open = index === openStep;
                const stepId = `${baseId}-step-${tab.slug}-${index}`;
                return (
                  <li key={step.label} className="pt-step" data-open={open ? "" : undefined}>
                    <h4 className="pt-step-heading">
                      <button
                        type="button"
                        id={`${stepId}-button`}
                        className="pt-step-button"
                        aria-expanded={open}
                        aria-controls={stepId}
                        onClick={() => setOpenStep(index)}
                      >
                        <span className="pt-step-num" aria-hidden="true">
                          {pad(index + 1)}
                        </span>
                        <span>{step.label}</span>
                      </button>
                    </h4>
                    <div
                      id={stepId}
                      role="region"
                      aria-labelledby={`${stepId}-button`}
                      className="pt-step-body"
                      hidden={!open}
                    >
                      <ul>
                        {step.lines.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="pt-links">
              <Link href={tab.href} className={textLinkClass}>
                {tab.linkLabel}
              </Link>
              {tab.showcaseId ? (
                <a href={`#${tab.showcaseId}`} className={textLinkClass}>
                  쇼케이스에서 보기
                </a>
              ) : null}
            </div>
          </div>

          <div className="pt-media">
            {tab.image ? (
              <CommonImage
                src={tab.image}
                alt={`${tab.title} 화면`}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="pt-media-name" aria-hidden="true">
                {tab.shortName}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
