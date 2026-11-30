"use client";

import { useRef } from "react";
import Link from "next/link";
import { useRowsReveal } from "@/shared/lib/use-rows-reveal";
import { RevealTitle } from "@/shared/ui/RevealTitle";
import {
  getProjectDetailHref,
  splitMeta,
  timelineItems,
} from "../model/project-highlights";

/**
 * 경력 타임라인(#timeline). 보이는 제목은 EXPERIENCES다(내비와 푸터의 이름은 한국어 "타임라인" 그대로).
 * 선으로 나눈 전체 폭 행 하나에 기간 / 프로젝트 / 역할을 놓는다. 카드는 없다.
 * 제목은 글자 단위로, 행은 화면에 들어올 때마다 줄 단위로 더 빠르게 올라온다.
 * 진행 중인 항목은 기간만 액센트 색이다. 데이터는 timelineItems 그대로다.
 */
export function CareerTimelineSection() {
  const listRef = useRef<HTMLOListElement>(null);
  useRowsReveal(listRef);

  return (
    <section id="timeline" className="tl" aria-labelledby="timeline-heading">
      <div className="container">
        <RevealTitle id="timeline-heading" className="sec-title">
          EXPERIENCES
        </RevealTitle>

        <ol ref={listRef} className="tl-list">
          {timelineItems.map((item) => (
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
                  href={getProjectDetailHref(item.slug)}
                  className="tl-title"
                >
                  <span data-reveal>{item.title}</span>
                </Link>
              </div>
              <p className="tl-role" data-reveal>
                {splitMeta(item.role).map((part) => (
                  <span key={part} className="block">
                    {part}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
