import {
  AchievementCardsSection,
  CareerTimelineSection,
  CompanySummarySection,
  ContactLinksSection,
  LayeredHero,
  ProjectShowcaseSection,
  ProjectTabsSection,
  ToolkitSection,
} from "@/widgets/home";

export default function HomePage() {
  return (
    <main id="main-content" className="break-keep" tabIndex={-1}>
      {/* 히어로(#about) → 핵심 성과(#summary) → 프로젝트(#projects, 어두운 면)
          → 기술(#skills) → 타임라인(#timeline) → 연락(#contact, 액센트 면) */}
      <LayeredHero />
      <CompanySummarySection />
      <AchievementCardsSection />
      <ProjectTabsSection />
      <ProjectShowcaseSection />
      <ToolkitSection />
      <CareerTimelineSection />
      <ContactLinksSection />
    </main>
  );
}
