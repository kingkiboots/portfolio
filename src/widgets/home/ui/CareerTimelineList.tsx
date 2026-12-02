"use client";

import { useRef } from "react";
import Link from "next/link";
import { useRowsReveal } from "@/shared/lib/use-rows-reveal";
import { analyticsAttrs } from "@/shared/lib/analytics/attrs";
import { useSectionView } from "@/shared/lib/analytics/use-section-view";
import type { CareerTimelineGroup } from "../model/career-timeline";

/**
 * 회사별 묶음 목록. 묶음마다 선 하나와 회사명이 있고, 그 아래 전체 폭 행에 기간 / 프로젝트 / 역할을 놓는다. 카드는 없다.
 * 회사명과 행은 화면에 들어올 때마다 줄 단위로 올라온다. 진행 중인 항목은 기간만 액센트 색이다.
 */
export function CareerTimelineList({
  groups,
}: {
  groups: CareerTimelineGroup[];
}) {
  const listRef = useRef<HTMLOListElement>(null);
  useRowsReveal(listRef, ".tl-org, .tl-item");
  useSectionView(listRef, "timeline");

  return (
    <ol ref={listRef} className="tl-list">
      {groups.map((group, index) => {
        const headingId = `timeline-org-${index}`;
        return (
          <li key={group.organization} className="tl-group">
            <h3 id={headingId} className="tl-org">
              <span data-reveal>{group.organization}</span>
            </h3>
            <ol className="tl-rows" aria-labelledby={headingId}>
              {group.items.map((item) => (
                <li
                  key={item.slug}
                  className="tl-item"
                  data-current={item.current ? "" : undefined}
                >
                  <p className="tl-period" data-reveal>
                    {item.period}
                  </p>
                  <div className="min-w-0">
                    <Link
                      href={item.href}
                      className="tl-title"
                      {...analyticsAttrs("project_open", {
                        slug: item.slug,
                        source: "timeline",
                      })}
                    >
                      <span data-reveal>{item.title}</span>
                    </Link>
                  </div>
                  <p className="tl-role" data-reveal>
                    {item.roleParts.map((part) => (
                      <span key={part} className="block">
                        {part}
                      </span>
                    ))}
                  </p>
                </li>
              ))}
            </ol>
          </li>
        );
      })}
    </ol>
  );
}
