import { RevealTitle } from "@/shared/ui/RevealTitle";
import { getCareerTimeline } from "../model/career-timeline";
import { CareerTimelineList } from "./CareerTimelineList";

/**
 * 경력 타임라인(#timeline). 보이는 제목은 EXPERIENCES다(내비와 푸터의 이름은 한국어 "타임라인" 그대로).
 * 서버 컴포넌트: projects.ts의 회사 프로젝트를 회사별로 묶은 목록을 빌드 시점에 만들고,
 * 행 연출은 클라이언트 컴포넌트에 넘긴다.
 */
export function CareerTimelineSection() {
  return (
    <section id="timeline" className="tl" aria-labelledby="timeline-heading">
      <div className="container">
        <RevealTitle id="timeline-heading" className="sec-title">
          EXPERIENCES
        </RevealTitle>
        <CareerTimelineList groups={getCareerTimeline()} />
      </div>
    </section>
  );
}
