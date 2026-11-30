import { type Project } from "../types/project.types";

// 콘텐츠 근거: docs/site-content-plan.md (원본: docs/experience-master.md)
// 확인되지 않은 기간·수치는 값을 채우지 않고 생략하거나 [ ]로 남긴다.
export const projects: Project[] = [
  {
    slug: "woori-samsung-wallet-money",
    category: "work",
    title: "우리은행 삼성월렛머니 고도화",
    description:
      "텐페이 해외 QR 결제 연동의 C 계정계 프로그램을 개발하고 오픈 후 안정화를 맡았습니다. 모바일 웹뷰 리뉴얼에서는 카드번호 조회와 FAQ를 개발했습니다.",
    detail:
      "텐페이 해외 QR 결제 연동에서 C 계정계 프로그램을 개발하고 오픈 후 안정화를 맡았습니다. 진행 중인 모바일 웹뷰 리뉴얼에 합류해 카드번호 조회와 FAQ를 담당했습니다.",
    period: "2026.06 - 2026.12.04 (예정, 진행 중)",
    role: "계정계 연동 개발 · 모바일 웹뷰 기능 개발",
    size: "md",
    tags: ["C", "SQL", "Next.JS", "Spring Boot", "JSP"],
    links: {},
  },
  {
    slug: "kbank-admin-portal",
    category: "work",
    title: "케이뱅크 서비스 관리자 포털 구축",
    description:
      "여러 업무 도메인을 통합하는 케이뱅크 관리자 포털의 프론트엔드 공통 담당으로 구조와 개발 환경을 설계했습니다.",
    detail:
      "여러 업무 도메인을 하나의 관리자 포털로 통합하는 프로젝트에서 프론트엔드 공통 담당으로 구조와 개발 환경을 설계했습니다. Turborepo·Module Federation으로 업무 앱과 공유 패키지를 분리하고 런타임에 통합했습니다.",
    period: "2025.12 - 2026.05",
    role: "프론트엔드 공통 담당",
    thumbnail:
      "https://www.kbanknow.com/resource/img/bim/adm_kbank_og_default_2025.png",
    size: "sm",
    tags: [
      "React",
      "Typescript",
      "Turborepo",
      "Module-Federation",
      "Vite",
      "FSD",
      "MUI",
      "TanStack-Query",
      "Zustand",
      "Axios-Mock-Adapter",
      "Storybook",
      "Vitest",
      "Confluence",
      "GitLab",
      "Docker",
      "pnpm",
    ],
    links: {},
  },
  {
    slug: "lotte-hotel-renewal",
    category: "work",
    title: "롯데호텔 채널시스템 리뉴얼",
    description:
      "롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당으로 아키텍처, 빌드 환경, 공통 UI·모듈, 앱 브릿지, 가이드와 교육을 맡았습니다.",
    detail:
      "롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당으로 아키텍처, 빌드 환경, 공통 UI·모듈, 앱 브릿지, 가이드와 교육을 맡았습니다. Puppeteer 기반 프리렌더링으로 기존 React·S3 정적 호스팅 환경에서 검색용 HTML을 제공했습니다.",
    period: "2024.04 - 2025.05",
    role: "프론트엔드 공통 담당",
    thumbnail:
      "https://img.lottehotel.com/cms/asset/2025/04/16/26521/link_img.webp",
    gif: "/resources/img/projects/lotte-hotel-renewal/pc1.gif",
    size: "md",
    tags: [
      "React",
      "Typescript",
      "Vite",
      "TanStack-Query",
      "Zustand",
      "Storybook",
      "FSD",
      "i18n",
      "Puppeteer",
      "Google Analytics",
    ],
    links: {
      website: "https://www.lottehotel.com",
    },
  },
  {
    slug: "e4net-homepage-renewal",
    category: "work",
    title: "이포넷 홈페이지 리뉴얼",
    description:
      "Express.js 기반 홈페이지를 React·Spring Boot로 개편하며 프론트엔드 구조와 개발 환경을 담당했습니다.",
    detail:
      "Express.js 기반 홈페이지를 React·Spring Boot로 개편하며 프론트엔드 구조와 TypeScript·Vite 개발 환경을 담당했습니다. 한국어·영어·중국어 페이지의 중복 레이아웃을 공통 컴포넌트와 언어별 Properties로 분리하고, Maven 통합 빌드와 GitLab CI/CD 자동 배포를 구성했습니다.",
    period: "2023.10 - 2023.11",
    role: "프론트엔드 구조·개발 환경 담당",
    size: "sm",
    tags: [
      "React",
      "Typescript",
      "Vite",
      "i18n",
      "Spring Boot",
      "Maven",
      "Gitlab CI/CD",
    ],
    thumbnail: "https://www.e4net.net/assets/img/custom/E4NET-CI.png",
    gif: "/resources/img/projects/e4-renewal/pc.gif",
    links: {
      website: "https://www.e4net.net",
    },
  },
  {
    slug: "sectanine-pay2",
    category: "work",
    title: "Pay2.0",
    description:
      "SPC 관리자 페이지·웹뷰·MDI 개발 경험입니다. 이때의 폴더 구조 회고가 이후 롯데호텔 FSD 도입의 계기가 됐습니다.",
    detail:
      "SPC 관리자 페이지·웹뷰·MDI 개발 경험입니다. 개인 구현 범위와 기술 스택은 [ ]입니다.",
    period: "2023.01 - 2023.07",
    role: "관리자 페이지 · 웹뷰 · MDI",
    thumbnail:
      "https://front.happypointcard.com/ha/resources/api/images_renewal/event/event-share-default.png",
    size: "sm",
    // 기술 스택은 확인 전까지 게시 보류 (site-content-plan: 기술 스택 [ ])
    tags: [],
    links: {
      website:
        "https://napi.happypointcard.com/page/gate/happypay-money.spc?returl=%252Fgateway.html%253Fview%253Dmain.html",
    },
  },
  {
    slug: "worth-it-auction",
    category: "personal",
    title: "실시간 경매 시스템",
    description:
      "오프라인 행사 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황을 보는 사이드프로젝트입니다. 기획·아키텍처·스택은 AI와 함께 결정했고 구현 대부분은 바이브 코딩으로 진행했습니다.",
    detail:
      "오프라인 행사 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황을 보는 사이드프로젝트입니다. 기획·아키텍처·기술 스택을 AI와 대화하며 결정했고, 구현 대부분은 바이브 코딩으로 진행했습니다.",
    role: "기획·설계(AI와 공동 결정) · 바이브 코딩",
    thumbnail: "/resources/img/projects/worth-it-auction/onboarding-1.webp",
    gif: "/resources/img/projects/worth-it-auction/onboarding-2.gif",
    images: ["/resources/img/projects/worth-it-auction/onboarding-3.webp"],
    size: "sm",
    tags: [
      "Next.JS",
      "Typescript",
      "Supabase",
      "FSD",
    ],
    links: {
      website: "https://worth-it-auction.vercel.app/",
      github: "https://github.com/kingkiboots/worth-it-auction",
    },
  },
  {
    slug: "glimpse-of-epiphany",
    category: "personal",
    title: "glimpse-of-epiphany",
    description:
      "행사 참가자가 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리하는 사이드프로젝트입니다. 설계는 AI와 논의했고, 레이아웃·컴포넌트 CSS와 업로드 오류 검증은 직접 했습니다.",
    detail:
      "행사 참가자가 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리하는 사이드프로젝트입니다. 기획·구조·스택을 AI와 논의했고 구현 대부분은 바이브 코딩입니다. Figma MCP로 기본 틀을 잡은 뒤 레이아웃·컴포넌트 CSS는 직접 작업했습니다.",
    role: "기획·설계(AI와 논의) · CSS 작업 · 검증",
    size: "sm",
    tags: ["Vite", "Turborepo", "Supabase", "Storybook", "Figma"],
    links: {
      github: "https://github.com/kingkiboots/glimpse-of-epiphany",
    },
  },
  // ---- 아래 7개는 src/content/projects/*.mdx에 적힌 값만 옮긴 것이다 (추가 순서: 파일명 순).
  // MDX에 기간이 없어 period는 넣지 않았다(화면에는 "기간 [ ]"). 역할도 MDX에 명시된 것만 넣었다.
  // category는 MDX에 없는 필드라 본문의 표현으로 정했다: "관리자 페이지 템플릿"·"사내 수습 기간 실습"은 work,
  // 나머지(부트캠프 프로젝트 등)는 personal.
  // admin-typescript-migration은 회사 프로젝트(work)라고 사용자가 확인했다(2026-12-01). 나머지 6개는 추론 그대로다.
  {
    slug: "admin-typescript-migration",
    category: "work",
    title: "관리자 페이지 Typescript 마이그레이션",
    description:
      "프로젝트마다 사용되는 관리자 페이지 템플릿의 공통 레이아웃, 컴포넌트 및 유틸리티를 TypeScript로 마이그레이션하여 코드 품질과 유지보수성을 향상시킨 프로젝트입니다.",
    size: "sm",
    tags: ["TypeScript", "React"],
    links: {},
  },
  {
    slug: "e4-edu-aos",
    category: "work",
    title: "E4.카드결제시스템실습프로젝트-AOS",
    description:
      "사내 수습 기간 실습 프로젝트로, Spring Boot를 통해 백엔드 서버를 구축하고, React.js를 통해 프론트엔드 애플리케이션을 개발했습니다.",
    thumbnail: "/resources/img/projects/e4-edu-aos/join_scr.png",
    size: "sm",
    tags: ["Android", "Retrofit2", "Room Database", "FCM"],
    links: {},
  },
  {
    slug: "e4-edu-ios",
    category: "work",
    title: "E4.카드결제시스템실습프로젝트-IOS",
    description:
      "사내 수습 기간 실습 프로젝트로, Spring Boot를 통해 백엔드 서버를 구축하고, React.js를 통해 프론트엔드 애플리케이션을 개발했습니다.",
    thumbnail: "/resources/img/projects/e4-edu-ios/join_scr.png",
    size: "sm",
    tags: ["SwiftUI", "Alamofire", "Codable", "MVVM"],
    links: {},
  },
  {
    slug: "e4-edu-web",
    category: "work",
    title: "E4.카드결제시스템실습프로젝트-web",
    description:
      "사내 수습 기간 실습 프로젝트로, Spring Boot를 통해 백엔드 서버를 구축하고, React.js를 통해 프론트엔드 애플리케이션을 개발했습니다.",
    thumbnail: "/resources/img/projects/e4-edu-web/join_scr.png",
    size: "sm",
    tags: [
      "React.js",
      "React Hooks",
      "Router",
      "Axios",
      "Bootstrap",
      "Spring Boot",
      "PostgresSql",
      "Docker",
      "JPA",
      "Querydsl",
    ],
    links: {},
  },
  {
    slug: "game-matching-site",
    category: "personal",
    title: "Game Matching Site",
    description:
      "사람들과의 파티를 형성하기 위한 채팅방 생성 및 실시간 채팅 기능, 카테고리 필터 기능, 추천 기능, 게시판 밀 설문조사 기능을 제공하는 플랫폼",
    thumbnail:
      "/resources/img/projects/game-matching-site/new-chat-room_scr.png",
    size: "sm",
    tags: ["웹소켓", "Spring"],
    links: {},
  },
  {
    slug: "ho-eat",
    category: "personal",
    title: "Ho Eat",
    description:
      "사람들이 자신의 음식레시피를 공유하고, 소통하며, 인기 순위를 확인할 수 있는 플랫폼입니다.",
    thumbnail: "/resources/img/projects/ho-eat/main-ranking_scr.png",
    size: "sm",
    tags: ["RPA(uipath)", "c3.js"],
    links: {},
  },
  {
    slug: "mr-dog-ms-cat",
    category: "personal",
    title: "Mr.강 & Ms.고",
    description:
      "부트캠프의 파이널 프로젝트로서, 머신러닝(svm, tf-idf, knn), 딥러닝(cnn)을 활용한 반려동물 친구 추천, 반려동물 추천, 반려동물 품종 분석 기능이 포함된 반려동물 종합 플랫폼을 개발했습니다.",
    role: "머신러닝 및 딥러닝 총괄",
    thumbnail: "/resources/img/projects/mr-dog-ms-cat/recommendation_scr.png",
    size: "sm",
    tags: ["svm", "tf-idf", "knn", "cnn", "Spring", "Django"],
    links: {},
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
