import HomePage from "@/views/home";
import React from "react";
import { SITE_NAME, SITE_URL } from "@/shared/config/site";
import { JsonLd } from "@/shared/ui";

// 홈 JSON-LD: Person + WebSite. email·image는 넣지 않는다.
const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}#person`,
      name: "김기현",
      alternateName: ["Kihyeon Kim", "kingkiboots"],
      jobTitle: "프론트엔드 개발자",
      description:
        "프론트엔드 개발자로서 여러 업무 화면이 함께 쓰는 컴포넌트와 라우팅을 개발했습니다.",
      url: SITE_URL,
      sameAs: [
        "https://github.com/kingkiboots",
        "https://www.linkedin.com/in/%EA%B8%B0%ED%98%84-%EA%B9%80-584a44228/",
        "https://wheatbeingdeep-codinggiliee.tistory.com/",
      ],
      knowsAbout: [
        "React",
        "TypeScript",
        "Next.js",
        "Vite",
        "TanStack Query",
        "Zustand",
        "MUI",
        "Turborepo",
        "Module Federation",
        "FSD",
        "pnpm",
        "Maven",
        "GitLab CI/CD",
        "Docker",
        "Storybook",
        "Vitest",
        "Confluence",
        "Puppeteer",
        "i18n",
        "Google Analytics",
        "Supabase",
        "Spring Boot",
        "C",
        "SQL",
      ],
      // 사용자가 2026-12-15 현재 재직을 확인했다
      worksFor: {
        "@type": "Organization",
        name: "이포넷",
        alternateName: "E4NET",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "ko-KR",
      author: { "@id": `${SITE_URL}#person` },
      publisher: { "@id": `${SITE_URL}#person` },
    },
  ],
};

const Page = () => {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      <HomePage />
    </>
  );
};

export default Page;
