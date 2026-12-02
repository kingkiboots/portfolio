"use client";

import { useRef } from "react";
import Link from "next/link";
import { useRowsReveal } from "@/shared/lib/use-rows-reveal";
import { analyticsAttrs } from "@/shared/lib/analytics/attrs";
import { useSectionView } from "@/shared/lib/analytics/use-section-view";
import type { CareerTimelineGroup } from "../model/career-timeline";

/**
 * 회사별 묶음 목록(중첩 목록: 회사 > 프로젝트). 묶음마다 선 하나와 회사명(소속 회사는 재직 시작도)이 있고,
 * 그 아래 행에 기간 / 대상 조직·프로젝트 / 역할을 놓는다. 소속 회사 묶음의 행은 세로 선 안쪽으로 들여 쓴다. 카드는 없다.
 * 회사명과 행은 화면에 들어올 때마다 줄 단위로 올라온다. 진행 중인 항목은 기간만 액센트 색이다.
 */
export function CareerTimelineList({
  groups,
}: {
  groups: CareerTimelineGroup[];
}) {
  const listRef = useRef<HTMLOListElement>(null);
  useRowsReveal(listRef, ".tl-head, .tl-item");
  useSectionView(listRef, "timeline");

  return (
    <ol ref={listRef} className="tl-list">
      {groups.map((group, index) => {
        const headingId = `timeline-org-${index}`;
        return (
          <li
            key={group.name}
            className="tl-group"
            data-employer={group.since ? "" : undefined}
          >
            <div className="tl-head">
              <h3 id={headingId} className="tl-org">
                <span data-reveal>{group.name}</span>
              </h3>
              {group.since ? (
                <p className="tl-since" data-reveal>
                  {group.since}
                </p>
              ) : null}
            </div>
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
                    {item.client ? (
                      <p className="tl-client" data-reveal>
                        {item.client}
                      </p>
                    ) : null}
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
