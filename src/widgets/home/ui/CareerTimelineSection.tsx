"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap, registerGsapPlugins } from "@/shared/lib/gsap-plugins";
import { MOTION_QUERY } from "@/shared/lib/motion";
import {
  getProjectDetailHref,
  splitMeta,
  timelineItems,
} from "../model/project-highlights";

/**
 * 경력 타임라인. 제목은 왼쪽에 붙어 있고 오른쪽에 기간·프로젝트·역할 행이 이어진다.
 * 진행 중인 항목은 액센트 선과 큰 제목으로 구분한다. 데이터는 timelineItems 그대로다.
 */
export function CareerTimelineSection() {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    registerGsapPlugins();

    const mm = gsap.matchMedia();
    mm.add(MOTION_QUERY, () => {
      gsap.from(list.children, {
        y: 32,
        opacity: 0,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.08,
        scrollTrigger: { trigger: list, start: "top 78%", once: true },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="timeline" className="tl" aria-labelledby="timeline-heading">
      <div className="tl-grid container">
        <div className="tl-head">
          <h2 id="timeline-heading" className="sec-title">
            타임라인
          </h2>
        </div>

        <ol ref={listRef}>
          {timelineItems.map((item) => (
            <li
              key={item.slug}
              className="tl-item"
              data-current={item.current ? "" : undefined}
            >
              <p className="tl-period">{item.period}</p>
              <div className="min-w-0">
                <Link
                  href={getProjectDetailHref(item.slug)}
                  className="tl-title"
                >
                  {item.title}
                </Link>
                <p className="mt-1 text-base">
                  {splitMeta(item.role).map((part) => (
                    <span key={part} className="block">
                      {part}
                    </span>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
