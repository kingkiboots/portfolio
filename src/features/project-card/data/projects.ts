import { type Project } from "../types/project.types";

// 콘텐츠 근거: docs/site-content-plan.md (원본: docs/experience-master.md)
// 확인되지 않은 기간·수치는 값을 채우지 않고 생략하거나 [ ]로 남긴다.
// employer는 소속 회사로, 경력 타임라인의 묶음에만 쓴다. 사용자가 확인한 프로젝트에만 적는다(2026-12-02).
export const projects: Project[] = [
  {
    slug: "woori-samsung-wallet-money",
    category: "work",
    kind: "work",
    title: "우리은행 삼성월렛머니 고도화",
    description:
      "텐페이 해외 QR 결제 연동의 C 계정계 프로그램을 개발하고 오픈 후 안정화를 맡았습니다. 모바일 웹뷰 리뉴얼에서는 카드번호 조회와 FAQ를 개발했습니다. 웹뷰는 오픈하지 않고 철수했습니다.",
    detail:
      "텐페이 해외 QR 결제 연동에서 C 계정계 프로그램을 개발하고 오픈 후 안정화를 맡았습니다. 모바일 웹뷰 리뉴얼에 합류해 카드번호 조회와 FAQ를 담당했습니다. 웹뷰는 오픈하지 않고 철수했습니다.",
    period: "2026.06 - 2026.12",
    role: "계정계 연동 개발 · 모바일 웹뷰 기능 개발",
    organization: "우리은행",
    employer: "이포넷",
    shortName: "우리은행",
    highlights: [
      "텐페이 해외 QR 결제 연동의 C 계정계 프로그램 개발, 2026.10.26 오픈 후 안정화",
      "국내 팀과 텐페이 간 기술 질의응답을 한영 양방향으로 통역",
      "모바일 웹뷰 리뉴얼에서 카드번호 조회와 FAQ를 개발했습니다. 웹뷰는 오픈하지 않고 철수했습니다.",
    ],
    size: "md",
    tags: ["C", "SQL", "Next.js", "Spring Boot", "JSP"],
    links: {},
  },
  {
    slug: "kbank-admin-portal",
    category: "work",
    kind: "work",
    title: "케이뱅크 서비스 관리자 포털 구축",
    description:
      "여러 업무 도메인을 통합하는 케이뱅크 관리자 포털의 프론트엔드 공통 담당으로 구조와 개발 환경을 설계했습니다.",
    detail:
      "여러 업무 도메인을 하나의 관리자 포털로 통합하는 프로젝트에서 프론트엔드 구조와 공통 개발 환경을 설계했습니다. Turborepo와 Module Federation으로 업무 앱과 공유 패키지를 분리하고 런타임에 통합했습니다.",
    period: "2025.12 - 2026.05",
    role: "프론트엔드 공통 담당",
    thumbnail:
      "https://www.kbanknow.com/resource/img/bim/adm_kbank_og_default_2025.png",
    organization: "케이뱅크",
    employer: "이포넷",
    shortName: "케이뱅크",
    highlights: [
      "Turborepo로 업무 앱과 공유 패키지를 분리하고 Module Federation으로 업무 앱을 런타임에 통합",
      "MDI 탭 전환 시 기존 화면을 마운트한 채 숨겨 입력값과 조회 상태 유지",
      "Confluence 가이드와 실습으로 운영 개발자를 교육했습니다. MR에서 구조와 훅 사용을 검토하고 승인했습니다.",
    ],
    size: "sm",
    tags: [
      "React",
      "TypeScript",
      "Turborepo",
      "Module Federation",
      "Vite",
      "FSD",
      "MUI",
      "TanStack Query",
      "Zustand",
      "Axios Mock Adapter",
      "Storybook",
      "Vitest",
      "Confluence",
      "GitLab",
      "Docker",
      "pnpm",
    ],
    links: {},
  },
  // 시트 기타프로젝트_경험정리 9행(사용자 제공 및 확인 2026.12.18). 소속: 이포넷, 회사 프로젝트(work)(사용자 확인 2026.12.20).
  // 역할: 풀스택 개발, 파견(사용자 확인 2026.12.20).
  {
    slug: "bccard-bigdata-platform",
    category: "work",
    kind: "work",
    title: "비씨카드 AI 기반 빅데이터플랫폼 고도화 사업",
    description:
      "Java, Spring Boot, Thymeleaf 기반으로 데이터 경진대회 REST API와 UI의 CRUD 기능을 구현했습니다.",
    period: "2025.09 - 2025.11",
    role: "풀스택 개발",
    organization: "비씨카드",
    employer: "이포넷",
    shortName: "비씨카드",
    highlights: [
      "데이터 경진대회 REST API와 UI의 CRUD 기능 구현",
      "MVC 패턴으로 경진대회 목록, 상세 페이지, 데이터 파일 제출, 리더보드 기능 개발",
      "제공받은 RMSE, MAE, F1 Score, AUC 계산식을 코드로 구현",
    ],
    size: "sm",
    tags: ["Java", "Spring Boot", "Thymeleaf"],
    links: {},
  },
  {
    slug: "lotte-hotel-renewal",
    category: "work",
    kind: "work",
    title: "롯데호텔 채널시스템 리뉴얼",
    description:
      "롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당으로 아키텍처, 빌드 환경, 공통 UI와 모듈, 앱 브릿지, 가이드와 교육을 맡았습니다.",
    detail:
      "롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당으로 아키텍처, 빌드 환경, 공통 UI와 모듈, 앱 브릿지, 가이드와 교육을 맡았습니다. Puppeteer 기반 프리렌더링으로 기존 S3에 정적 호스팅한 React 앱에서 검색용 HTML을 제공했습니다.",
    period: "2024.04 - 2025.05",
    role: "프론트엔드 공통 담당",
    thumbnail:
      "https://img.lottehotel.com/cms/asset/2025/04/16/26521/link_img.webp",
    gif: "/resources/img/projects/lotte-hotel-renewal/pc1.gif",
    organization: "롯데호텔",
    employer: "이포넷",
    shortName: "롯데호텔",
    highlights: [
      "S3에 정적 호스팅한 React 앱에서 Puppeteer로 검색용 HTML을 만들었습니다. 시간당 처리량은 250페이지에서 2,000페이지로 늘었습니다.",
      "브라우저 개발자 도구의 네트워크 탭에서 측정한 화면 전환 시간은 링크 호버 프리로딩 적용 전 2s, 적용 후 200ms였습니다.",
      "호텔과 언어에 따라 쿼리 키를 나누고 갱신 주기를 관리했습니다. Storybook에는 사용 예제와 오류 화면, 데이터가 없을 때의 화면을 담았습니다.",
    ],
    size: "md",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "TanStack Query",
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
    kind: "work",
    title: "이포넷 홈페이지 리뉴얼",
    description:
      "Express.js 기반 홈페이지를 React와 Spring Boot로 개편하면서 프론트엔드 구조와 개발 환경을 담당했습니다.",
    detail:
      "Express.js 기반 홈페이지를 React와 Spring Boot로 개편하면서 프론트엔드 구조와 TypeScript와 Vite 개발 환경을 담당했습니다. 한국어, 영어, 중국어 페이지의 중복 레이아웃을 공통 컴포넌트와 언어별 Properties로 분리하고, Maven 통합 빌드와 GitLab CI/CD 자동 배포를 구성했습니다.",
    period: "2023.10 - 2023.11",
    role: "프론트엔드 구조·개발 환경 담당",
    organization: "이포넷",
    employer: "이포넷",
    shortName: "이포넷",
    highlights: [
      "한국어, 영어, 중국어 페이지의 중복 레이아웃을 공통 컴포넌트와 언어별 Properties로 분리",
      "Maven 통합 빌드와 GitLab CI/CD 자동 배포 구성",
      "헤더와 푸터 담당",
    ],
    size: "sm",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "i18n",
      "Spring Boot",
      "Maven",
      "GitLab CI/CD",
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
    kind: "work",
    title: "Pay2.0",
    description:
      "SPC 관리자 페이지와 웹뷰, MDI 개발에 참여했습니다. 같은 업무의 파일을 여러 폴더에서 찾아야 했습니다. 이후 롯데호텔에서 FSD를 도입한 계기였습니다.",
    detail:
      "SPC 관리자 페이지와 웹뷰, MDI 개발에 참여했습니다. 관리자 페이지에서는 Recoil로 MDI를 구현하고, sheet-js와 xlsx-populate로 엑셀 변환을 만들었습니다. 웹뷰에서는 Webpack으로 React SPA를 MPA로 바꿨고, Gulp로 정적 자원을 최적화했습니다.",
    period: "2023.01 - 2023.07",
    role: "관리자 페이지 · 웹뷰 · MDI",
    thumbnail:
      "https://front.happypointcard.com/ha/resources/api/images_renewal/event/event-share-default.png",
    organization: "Sect9ine",
    employer: "이포넷",
    shortName: "Pay2.0",
    highlights: [
      "SPC 관리자 페이지와 웹뷰, MDI 개발에 참여",
      "업무 코드와 공통 코드가 흩어져 파일을 찾기 어려웠습니다. 이후 롯데호텔에서 FSD를 도입했습니다.",
    ],
    size: "sm",
    // 기술 스택 출처: 리디자인 전 projects.ts (7eefb79, 989069c)
    tags: [
      "React",
      "JavaScript",
      "Webpack",
      "Recoil",
      "Gulp",
      "Bootstrap",
      "Styled Components",
      "Git",
      "Figma",
    ],
    links: {
      website:
        "https://napi.happypointcard.com/page/gate/happypay-money.spc?returl=%252Fgateway.html%253Fview%253Dmain.html",
    },
  },
  {
    slug: "portfolio-pipeline",
    category: "personal",
    kind: "personal",
    title: "AI 협업 기반 포트폴리오 구축과 멀티 에이전트 운영 파이프라인",
    shortName: "포트폴리오 파이프라인",
    description:
      "Freeform으로 초기 화면을 설계하고 Claude Code와 포트폴리오를 구축했습니다. 경험 정리부터 화면 점검까지 4단계로 나누고 각 단계의 결과를 직접 승인합니다.",
    period: "2025.09 -",
    role: "화면 설계, 파이프라인 규칙 설계, 단계별 승인과 main 머지",
    thumbnail: "/resources/img/projects/portfolio-pipeline/thumbnail.png",
    tags: ["Next.js", "Radix UI", "FSD", "Playwright"],
    links: {
      website: "https://kingkiboots.github.io/portfolio/",
      github: "https://github.com/kingkiboots/portfolio",
    },
  },
  {
    slug: "worth-it-auction",
    category: "personal",
    kind: "personal",
    title: "실시간 경매 시스템",
    description:
      "오프라인 행사 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황을 보는 사이드프로젝트입니다. 기획, 아키텍처, 스택은 AI와 함께 결정했고 구현 대부분은 AI 기반 협업으로 진행했습니다.",
    detail:
      "오프라인 행사 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황을 보는 사이드프로젝트입니다. 기획, 아키텍처, 기술 스택을 AI와 대화하며 결정했고, 구현 대부분은 AI 기반 협업으로 진행했습니다.",
    period: "2026.07 - 2026.08",
    role: "기획·설계(AI와 공동 결정) · AI 기반 협업",
    thumbnail: "/resources/img/projects/worth-it-auction/onboarding-1.webp",
    gif: "/resources/img/projects/worth-it-auction/onboarding-2.gif",
    images: ["/resources/img/projects/worth-it-auction/onboarding-3.webp"],
    shortName: "실시간 경매 시스템",
    highlights: [
      "참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황 표시",
      "기획, 아키텍처, 스택은 AI와 함께 결정, 구현 대부분은 AI 기반 협업",
      "실제 행사 이용자 약 150명",
    ],
    size: "sm",
    tags: [
      "Next.js",
      "TypeScript",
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
    kind: "personal",
    title: "glimpse-of-epiphany",
    description:
      "행사 참가자가 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리하는 사이드프로젝트입니다. 설계는 AI와 논의했고, 레이아웃과 컴포넌트 CSS를 직접 작성했습니다. 업로드 오류를 수정한 뒤에는 사진을 다시 올려 확인했습니다.",
    detail:
      "행사 참가자가 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리하는 사이드프로젝트입니다. 기획, 구조, 스택을 AI와 논의했고 구현 대부분은 AI 기반 협업으로 진행했습니다. Figma MCP로 기본 틀을 잡은 뒤 레이아웃과 컴포넌트의 CSS는 직접 작업했습니다.",
    period: "2026.08",
    role: "기획·설계(AI와 논의) · CSS 작업 · 검증",
    shortName: "glimpse-of-epiphany",
    highlights: [
      "휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리",
      "레이아웃과 컴포넌트 CSS를 직접 작성했습니다. 업로드 오류를 수정한 뒤 iOS 카카오톡에서 사진을 다시 올려 확인했습니다.",
      "실제 행사 이용자 약 150명",
    ],
    size: "sm",
    tags: ["Vite", "Turborepo", "Supabase", "Storybook", "Figma"],
    links: {
      github: "https://github.com/kingkiboots/glimpse-of-epiphany",
    },
  },
  // ---- 아래 7개는 src/content/projects/*.mdx에 적힌 값만 옮긴 것이다 (추가 순서: 파일명 순).
  // 기간·역할은 리디자인 전 projects.ts(fa1dde6 이전)의 값이다. 시트 기타프로젝트_경험정리 탭에 먼저 반영했다(2026-12-01).
  // category: admin-typescript-migration은 회사 프로젝트(work), 나머지 6개는 개인 프로젝트(personal)라고 사용자가 확인했다(2026-12-01).
  {
    slug: "admin-typescript-migration",
    category: "work",
    kind: "work",
    title: "관리자 페이지 TypeScript 마이그레이션",
    description:
      "관리자 페이지 템플릿의 공통 레이아웃과 컴포넌트, 유틸리티를 TypeScript로 옮겼습니다.",
    period: "2023.10",
    role: "프론트엔드 개발",
    organization: "이포넷",
    employer: "이포넷",
    highlights: [
      "불필요한 리렌더링을 줄였습니다.",
      "최초 렌더링 속도를 개선했습니다.",
    ],
    size: "sm",
    tags: ["TypeScript", "React"],
    links: {},
  },
  {
    slug: "e4-edu-aos",
    category: "personal",
    kind: "education",
    title: "E4.카드결제시스템실습프로젝트-AOS",
    description:
      "사내 카드결제 실습에서 Android 로그인 화면과 회원가입 화면을 만들고, FCM으로 거래 알림을 보냈습니다.",
    thumbnail: "/resources/img/projects/e4-edu-aos/join_scr.png",
    period: "2022.12",
    role: "풀스택 개발",
    size: "sm",
    tags: ["Android", "Retrofit2", "Room Database", "FCM"],
    links: {},
  },
  {
    slug: "e4-edu-ios",
    category: "personal",
    kind: "education",
    title: "E4.카드결제시스템실습프로젝트-IOS",
    description:
      "사내 카드결제 실습에서 SwiftUI 회원가입 화면과 웹뷰의 카메라와 갤러리 연동을 구현했습니다.",
    thumbnail: "/resources/img/projects/e4-edu-ios/join_scr.png",
    period: "2022.12 - 2023.01",
    role: "풀스택 개발",
    size: "sm",
    tags: ["SwiftUI", "Alamofire", "Codable", "MVVM"],
    links: {},
  },
  {
    slug: "e4-edu-web",
    category: "personal",
    kind: "education",
    title: "E4.카드결제시스템실습프로젝트-web",
    description:
      "사내 수습 기간에 Spring Boot로 카드결제 서버를 구축하고 React.js로 웹 화면을 개발했습니다.",
    thumbnail: "/resources/img/projects/e4-edu-web/join_scr.png",
    period: "2022.11",
    role: "풀스택 개발",
    size: "sm",
    tags: [
      "React.js",
      "React Hooks",
      "Router",
      "Axios",
      "Bootstrap",
      "Spring Boot",
      "PostgreSQL",
      "Docker",
      "JPA",
      "Querydsl",
    ],
    links: {},
  },
  {
    slug: "game-matching-site",
    category: "personal",
    kind: "education",
    title: "Game Matching Site",
    description:
      "함께 게임할 사람을 찾는 서비스입니다. 카테고리 필터와 추천으로 파티를 찾고, 방을 만들어 실시간으로 대화할 수 있습니다. 게시판과 설문조사도 제공합니다.",
    thumbnail:
      "/resources/img/projects/game-matching-site/new-chat-room_scr.png",
    period: "2022.07",
    role: "풀스택 개발",
    size: "sm",
    tags: ["웹소켓", "Spring"],
    links: {},
  },
  {
    slug: "ho-eat",
    category: "personal",
    kind: "education",
    title: "Ho Eat",
    description:
      "레시피를 올리고 서로 의견을 나누는 서비스입니다. 카테고리별로 인기 레시피를 볼 수 있습니다.",
    thumbnail: "/resources/img/projects/ho-eat/main-ranking_scr.png",
    period: "2022.08",
    role: "풀스택 개발",
    size: "sm",
    tags: ["RPA(uipath)", "c3.js"],
    links: {},
  },
  {
    slug: "mr-dog-ms-cat",
    category: "personal",
    kind: "education",
    title: "Mr.강 & Ms.고",
    description:
      "부트캠프 최종 프로젝트에서 머신러닝(svm, tf-idf, knn)으로 두 가지 추천 기능을 만들었습니다. 설문 응답으로 강아지와 고양이 중 하나를 추천하고, 반려동물 소개글로 비슷한 성향의 친구를 찾았습니다. 사진 속 품종 분석에는 딥러닝(cnn)을 사용했습니다.",
    thumbnail: "/resources/img/projects/mr-dog-ms-cat/recommendation_scr.png",
    period: "2022.08 - 2022.09",
    role: "풀스택 개발 · 머신러닝 및 딥러닝 총괄",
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
