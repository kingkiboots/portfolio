import {
  ContactSection,
  IntroResultsSection,
  LayeredHero,
  ProjectShowcaseSection,
  ProjectTimelineSection,
  SkillGroupsSection,
} from "@/widgets/home";

export default function HomePage() {
  return (
    <main id="main-content" className="break-keep" tabIndex={-1}>
      {/* 히어로(#about) → 소개·핵심 성과(#summary) → 프로젝트(#projects) → 기술 → 타임라인 → 연락 */}
      <LayeredHero />
      <IntroResultsSection />
      <ProjectShowcaseSection />

      <div className="section container grid grid-cols-1 gap-12 *:min-w-0 lg:grid-cols-[1.3fr_1fr_0.8fr] lg:gap-10">
        <SkillGroupsSection />
        <ProjectTimelineSection />
        <ContactSection />
      </div>
    </main>
  );
}
