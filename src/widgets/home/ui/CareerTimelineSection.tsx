import Link from "next/link";
import { RevealTitle } from "@/shared/ui";
import {
  getProjectDetailHref,
  splitMeta,
  timelineItems,
} from "../model/project-highlights";

/**
 * 경력 타임라인. 선으로 나눈 전체 폭 행 하나에 기간 / 프로젝트 / 역할을 놓는다.
 * 카드도, 스크롤에 따라 행이 떠오르는 모션도 없다(읽는 표다). 움직이는 것은 제목 링크의 밑줄뿐이다.
 * 진행 중인 항목은 기간만 액센트 색이다. 데이터는 timelineItems 그대로다.
 */
export function CareerTimelineSection() {
  return (
    <section id="timeline" className="tl" aria-labelledby="timeline-heading">
      <div className="container">
        <RevealTitle id="timeline-heading" className="sec-title">
          타임라인
        </RevealTitle>

        <ol className="tl-list">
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
              </div>
              <p className="tl-role">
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
