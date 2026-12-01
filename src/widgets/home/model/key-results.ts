// 핵심 성과 카드의 문구. 콘텐츠 근거: docs/site-content-plan.md (확정 문구만 사용)
// 어느 프로젝트의 성과인지는 slug로만 적고, 링크 주소와 링크 문구는 projects.ts에서 만든다.
import { projects } from "@/features/project-card";
import { getProjectDetailHref } from "./project-format";

interface KeyResultSource {
  value: string;
  label: string;
  note?: string;
  /** projects.ts의 slug */
  slug: string;
}

export interface KeyResult extends KeyResultSource {
  href: string;
  /** "{shortName} 사례 보기" */
  linkLabel: string;
}

const keyResultSources: KeyResultSource[] = [
  {
    value: "250 → 2,000",
    label: "롯데호텔 Puppeteer 프리렌더링 처리량(페이지/시간, 약 8배)",
    note: "상세 자료 기재 기준",
    slug: "lotte-hotel-renewal",
  },
  {
    value: "2s → 200ms",
    label: "롯데호텔 링크 호버 청크 프리로딩 적용 화면의 전환 시간",
    note: "측정 환경: 브라우저 개발자 도구 네트워크 탭",
    slug: "lotte-hotel-renewal",
  },
  {
    value: "2026.10.26",
    label: "우리은행 텐페이 해외 QR 결제 연동 오픈",
    slug: "woori-samsung-wallet-money",
  },
  {
    value: "약 150~200명",
    label: "실시간 경매 시스템의 실제 행사 이용자",
    note: "사용자 진술",
    slug: "worth-it-auction",
  },
];

export const keyResults: KeyResult[] = keyResultSources.map((result) => {
  const project = projects.find((item) => item.slug === result.slug);
  return {
    ...result,
    href: getProjectDetailHref(result.slug),
    linkLabel: `${project?.shortName ?? project?.title ?? result.slug} 사례 보기`,
  };
});
