import {
  AchievementCardsSection,
  ContactBandSection,
  ContactSection,
  LayeredHero,
  ProjectShowcaseSection,
  ProjectTimelineSection,
  ToolkitSection,
} from "@/widgets/home";

export default function HomePage() {
  return (
    <main id="main-content" className="break-keep" tabIndex={-1}>
      {/* 히어로(#about) → 핵심 성과(#summary) → 프로젝트(#projects, 어두운 면)
          → 기술(#skills) → 타임라인(#timeline) → 연락 띠 → 연락(#contact) */}
      <LayeredHero />
      <AchievementCardsSection />
      <ProjectShowcaseSection />
      <ToolkitSection />

      <div className="section container max-w-3xl">
        <ProjectTimelineSection />
      </div>

      <ContactBandSection />

      <div className="section container">
        <ContactSection />
      </div>
    </main>
  );
}
