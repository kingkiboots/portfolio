// 기술 섹션의 묶음. 콘텐츠 근거: docs/site-content-plan.md (확정 문구만 사용)

export interface SkillGroup {
  title: string;
  evidence: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    evidence: "케이뱅크·롯데호텔·이포넷·우리은행",
    items: [
      "React",
      "TypeScript",
      "Next.js",
      "Vite",
      "TanStack Query",
      "Zustand",
      "MUI",
    ],
  },
  {
    title: "Architecture & Build",
    evidence: "케이뱅크·롯데호텔·이포넷",
    items: [
      "Turborepo",
      "Module Federation",
      "FSD",
      "pnpm",
      "Maven",
      "GitLab CI/CD",
      "Docker",
    ],
  },
  {
    title: "Quality & Docs",
    evidence: "케이뱅크·롯데호텔",
    items: ["Storybook", "Vitest", "Axios Mock Adapter", "Confluence"],
  },
  {
    title: "Others",
    evidence: "롯데호텔·우리은행·이포넷·개인 프로젝트",
    items: [
      "Puppeteer",
      "i18n",
      "Google Analytics",
      "Supabase",
      "Spring Boot",
      "C",
      "SQL",
    ],
  },
];
