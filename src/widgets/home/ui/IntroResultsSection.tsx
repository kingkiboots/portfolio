import { KeyResultsSection } from "./KeyResultsSection";

/** 소개와 핵심 성과. 문구와 수치는 기존에 확정된 것만 쓴다. */
export function IntroResultsSection() {
  return (
    <div className="section container grid grid-cols-1 gap-12 *:min-w-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
      <section aria-labelledby="intro-heading">
        <h2
          id="intro-heading"
          className="text-foreground text-2xl font-bold tracking-[-0.02em] text-balance sm:text-3xl"
        >
          소개
        </h2>
        <p className="text-foreground/85 mt-5 max-w-prose text-lg text-pretty sm:text-xl sm:leading-relaxed">
          롯데호텔 채널시스템과 케이뱅크 관리자 포털에서 프론트엔드 공통
          담당으로 아키텍처, 개발 환경, 공통 UI와 모듈, 가이드와 교육을
          맡았습니다.
        </p>
      </section>
      <KeyResultsSection />
    </div>
  );
}
