import {
  ContactSection,
  KeyResultsSection,
  OnePageHero,
  ProjectOverviewSection,
  ProjectTimelineSection,
  SkillGroupsSection,
} from "@/widgets/home";

export default function HomePage() {
  return (
    <main id="main-content" className="break-keep" tabIndex={-1}>
      {/* 히어로 → 핵심 성과 → 프로젝트 → 기술 → 타임라인 → 연락 */}
      <OnePageHero />
      <KeyResultsSection />
      <ProjectOverviewSection />

      <div className="section container grid grid-cols-1 gap-12 *:min-w-0 lg:grid-cols-[1.3fr_1fr_0.8fr] lg:gap-10">
        <SkillGroupsSection />
        <ProjectTimelineSection />
        <ContactSection />
      </div>
    </main>
  );
}
