// 메인 페이지 "회사 프로젝트 요약" 카드(CMES Customer Success Story 방식)의 뷰 모델.
// 서버(빌드 시점)에서만 실행된다. 이름·기간·역할은 projects.ts 값을 그대로 쓰고,
// 결과 한 줄은 시트(docs/experience-master.md)나 기존 사이트 문구에 있는 내용만 적는다.
// 팀 인원·기여도(%)는 시트 근거가 없어 넣지 않는다.
import {
  getProjectThumbnail,
  projects,
  type Project,
} from "@/features/project-card";
import {
  formatPeriod,
  getProjectDetailHref,
  splitMeta,
  UNKNOWN_PERIOD,
} from "./project-format";

export interface CompanySummaryCard {
  slug: string;
  /** 회사 이름 (projects.ts shortName) */
  company: string;
  /** 프로젝트 이름 (projects.ts title) */
  title: string;
  period: string;
  roleParts: string[];
  /** 결과 또는 담당 업무 한 줄 */
  resultLines: string[];
  image?: string;
  href: string;
  linkLabel: string;
}

interface SummarySource {
  slug: string;
  resultLines: string[];
}

// 결과 한 줄의 출처:
// - 롯데호텔: projects.ts highlights, key-results.ts "2s → 200ms" / "250 → 2,000"
// - 케이뱅크: docs/experience-master.md 케이뱅크 11행 "교육 전후 소요 시간 일주일 예상 → 이틀"
// - 우리은행: 성과 수치 없음(웹뷰는 오픈하지 않고 철수). projects.ts highlights[0]의 담당 업무
const SOURCES: readonly SummarySource[] = [
  {
    slug: "lotte-hotel-renewal",
    resultLines: [
      "화면 전환 시간 2s → 200ms",
      "시간당 처리량 250 → 2,000페이지 (약 8배)",
    ],
  },
  {
    slug: "kbank-admin-portal",
    resultLines: ["운영 개발자 교육 전후 소요 시간 예상 일주일 → 이틀"],
  },
  {
    slug: "woori-samsung-wallet-money",
    resultLines: [
      "텐페이 해외 QR 결제 연동의 C 계정계 프로그램 개발, 오픈 후 안정화",
    ],
  },
];

export function getCompanySummaryCards(): CompanySummaryCard[] {
  return SOURCES.flatMap(({ slug, resultLines }) => {
    const project: Project | undefined = projects.find(
      (item) => item.slug === slug,
    );
    if (!project) return [];
    const company = project.shortName ?? project.organization ?? project.title;
    return [
      {
        slug,
        company,
        title: project.title,
        period: project.period ? formatPeriod(project.period) : UNKNOWN_PERIOD,
        roleParts: project.role ? splitMeta(project.role) : [],
        resultLines,
        image: getProjectThumbnail(project),
        href: getProjectDetailHref(slug),
        linkLabel: `${company} 사례 보기`,
      },
    ];
  });
}
