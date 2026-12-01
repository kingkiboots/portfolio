// 메인 원페이지 전용 요약 데이터
// 콘텐츠 근거: docs/site-content-plan.md (확정 문구만 사용)
// 제목·기간·역할·태그는 features/project-card의 projects.ts에서 읽는다.

export interface ProjectHighlight {
  /** 대상 조직 (개인 프로젝트는 생략) */
  organization?: string;
  /** 링크 문구용 짧은 이름 ("{shortName} 사례 보기") */
  shortName: string;
  /** projects.ts에 기간이 없을 때 표시할 문구 */
  periodFallback?: string;
  bullets: string[];
}

export const projectHighlights: Record<string, ProjectHighlight> = {
  "woori-samsung-wallet-money": {
    organization: "우리은행",
    shortName: "우리은행",
    bullets: [
      "텐페이 해외 QR 결제 연동의 C 계정계 프로그램 개발, 2026.10.26 오픈 후 안정화",
      "국내 팀과 텐페이 간 기술 질의응답을 한영 양방향으로 통역",
      "진행 중인 모바일 웹뷰 리뉴얼에서 카드번호 조회와 FAQ 개발",
    ],
  },
  "kbank-admin-portal": {
    organization: "케이뱅크",
    shortName: "케이뱅크",
    bullets: [
      "Turborepo로 업무 앱과 공유 패키지를 분리하고 Module Federation으로 업무 앱을 런타임에 통합",
      "MDI 탭 전환 시 기존 화면을 마운트한 채 숨겨 입력값과 조회 상태 유지",
      "Confluence 가이드와 실습으로 운영 개발자를 교육했습니다. MR에서 구조와 훅 사용을 검토하고 승인했습니다.",
    ],
  },
  "lotte-hotel-renewal": {
    organization: "롯데호텔",
    shortName: "롯데호텔",
    bullets: [
      "S3에 정적 호스팅한 React 앱에서 Puppeteer로 검색용 HTML을 만들었습니다. 시간당 처리량은 250페이지에서 2,000페이지로 늘었습니다.",
      "브라우저 개발자 도구의 네트워크 탭에서 측정한 화면 전환 시간은 링크 호버 프리로딩 적용 전 2s, 적용 후 200ms였습니다.",
      "호텔과 언어에 따라 쿼리 키를 나누고 갱신 주기를 관리했습니다. Storybook에는 사용 예제와 오류 화면, 데이터가 없을 때의 화면을 담았습니다.",
    ],
  },
  "e4net-homepage-renewal": {
    organization: "이포넷",
    shortName: "이포넷",
    bullets: [
      "한국어, 영어, 중국어 페이지의 중복 레이아웃을 공통 컴포넌트와 언어별 Properties로 분리",
      "Maven 통합 빌드와 GitLab CI/CD 자동 배포 구성",
      "헤더와 푸터 담당",
    ],
  },
  "sectanine-pay2": {
    organization: "Sect9ine",
    shortName: "Pay2.0",
    bullets: [
      "SPC 관리자 페이지와 웹뷰, MDI 개발에 참여",
      "업무 코드와 공통 코드가 흩어져 파일을 찾기 어려웠습니다. 이후 롯데호텔에서 FSD를 도입했습니다.",
    ],
  },
  "worth-it-auction": {
    shortName: "실시간 경매 시스템",
    bullets: [
      "참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황 표시",
      "기획, 아키텍처, 스택은 AI와 함께 결정, 구현 대부분은 바이브 코딩",
      "실제 행사 이용자 약 150~200명(사용자 진술)",
    ],
  },
  "glimpse-of-epiphany": {
    shortName: "glimpse-of-epiphany",
    bullets: [
      "휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리",
      "레이아웃과 컴포넌트 CSS를 직접 작성했습니다. 업로드 오류를 수정한 뒤 iOS 카카오톡에서 사진을 다시 올려 확인했습니다.",
      "실제 행사 이용자 약 150~200명(사용자 진술)",
    ],
  },
};

/** 큰 카드로 보여줄 대표 업무 프로젝트 (표시 순서) */
export const FEATURED_WORK_SLUGS = [
  "woori-samsung-wallet-money",
  "kbank-admin-portal",
  "lotte-hotel-renewal",
] as const;

export interface KeyResult {
  value: string;
  label: string;
  note?: string;
  href: string;
  linkLabel: string;
}

export const keyResults: KeyResult[] = [
  {
    value: "250 → 2,000",
    label: "롯데호텔 Puppeteer 프리렌더링 처리량(페이지/시간, 약 8배)",
    note: "상세 자료 기재 기준",
    href: "/projects/lotte-hotel-renewal/",
    linkLabel: "롯데호텔 사례 보기",
  },
  {
    value: "2s → 200ms",
    label: "롯데호텔 링크 호버 청크 프리로딩 적용 화면의 전환 시간",
    note: "측정 환경: 브라우저 개발자 도구 네트워크 탭",
    href: "/projects/lotte-hotel-renewal/",
    linkLabel: "롯데호텔 사례 보기",
  },
  {
    value: "2026.10.26",
    label: "우리은행 텐페이 해외 QR 결제 연동 오픈",
    href: "/projects/woori-samsung-wallet-money/",
    linkLabel: "우리은행 사례 보기",
  },
  {
    value: "약 150~200명",
    label: "실시간 경매 시스템의 실제 행사 이용자",
    note: "사용자 진술",
    href: "/projects/worth-it-auction/",
    linkLabel: "실시간 경매 시스템 사례 보기",
  },
];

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
    title: "구조와 빌드",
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
    title: "품질과 문서",
    evidence: "케이뱅크·롯데호텔",
    items: ["Storybook", "Vitest", "Axios-Mock-Adapter", "Confluence"],
  },
  {
    title: "그 외",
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

export interface TimelineItem {
  period: string;
  slug: string;
  title: string;
  role: string;
  current?: boolean;
}

export const timelineItems: TimelineItem[] = [
  {
    period: "2026.06 – 진행 중(2026.12.04 예정)",
    slug: "woori-samsung-wallet-money",
    title: "우리은행 삼성월렛머니 고도화",
    role: "계정계 연동 개발 · 모바일 웹뷰 기능 개발",
    current: true,
  },
  {
    period: "2025.12 – 2026.05",
    slug: "kbank-admin-portal",
    title: "케이뱅크 서비스 관리자 포털 구축",
    role: "프론트엔드 공통 담당",
  },
  {
    period: "2024.04 – 2025.05",
    slug: "lotte-hotel-renewal",
    title: "롯데호텔 채널시스템 리뉴얼",
    role: "프론트엔드 공통 담당",
  },
  {
    period: "2023.10 – 2023.11",
    slug: "e4net-homepage-renewal",
    title: "이포넷 홈페이지 리뉴얼",
    role: "프론트엔드 구조와 개발 환경 담당",
  },
  {
    period: "2023.01 – 2023.07",
    slug: "sectanine-pay2",
    title: "Pay2.0",
    role: "관리자 페이지 · 웹뷰 · MDI",
  },
];

/** projects.ts 태그 표기를 화면용 표기로 맞춘다 (값 자체는 바꾸지 않음) */
const TAG_LABELS: Record<string, string> = {
  Typescript: "TypeScript",
  "Next.JS": "Next.js",
  "Module-Federation": "Module Federation",
  "TanStack-Query": "TanStack Query",
  GitLab: "GitLab",
  "Gitlab CI/CD": "GitLab CI/CD",
};

export function formatTagLabel(tag: string): string {
  return TAG_LABELS[tag] ?? tag;
}

/** "2025.12 - 2026.05" → "2025.12 – 2026.05" */
export function formatPeriod(period: string): string {
  return period.replace(" - ", " – ");
}

/**
 * " · "로 이어진 역할 문자열을 항목 배열로 나눈다 (단어는 그대로, 가운뎃점은 줄바꿈 구조로 대체)
 * "기획·설계"처럼 공백 없는 가운뎃점은 낱말 안의 표기이므로 나누지 않는다.
 */
export function splitMeta(text: string): string[] {
  return text.split(" · ");
}

/** "케이뱅크·롯데호텔·이포넷" 같은 근거 목록을 항목 배열로 나눈다 (단어는 그대로) */
export function splitList(text: string): string[] {
  return text.split("·");
}

export interface KeyResultGroup {
  href: string;
  linkLabel: string;
  results: KeyResult[];
}

/** 같은 사례(href)를 가리키는 성과를 한 묶음으로 모은다 (keyResults 순서 유지) */
export function groupKeyResults(results: KeyResult[]): KeyResultGroup[] {
  const groups: KeyResultGroup[] = [];
  for (const result of results) {
    const group = groups.find((g) => g.href === result.href);
    if (group) {
      group.results.push(result);
    } else {
      groups.push({
        href: result.href,
        linkLabel: result.linkLabel,
        results: [result],
      });
    }
  }
  return groups;
}

export function getProjectDetailHref(slug: string): string {
  return `/projects/${slug}/`;
}
