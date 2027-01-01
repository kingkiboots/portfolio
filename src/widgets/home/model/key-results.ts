// 핵심 성과 카드의 문구. 콘텐츠 근거: docs/site-content-plan.md (확정 문구만 사용)
// 어느 프로젝트의 성과인지는 slug로만 적고, 링크 주소와 링크 문구는 projects.ts에서 만든다.
import { projects } from "@/features/project-card";
import { getProjectDetailHref } from "./project-format";

interface KeyResultSource {
  value: string;
  /** 카드 제목 */
  title: string;
  /** 값 옆의 보조 표기 (예: "중복 API 호출") */
  sub?: string;
  /** 제목 아래 짧은 설명 */
  label?: string;
  note?: string;
  /** projects.ts의 slug */
  slug: string;
  /** 상세 페이지에서 이 성과를 설명하는 제목의 id (MDX 제목에서 자동 생성된 값). 없으면 페이지 맨 위 */
  anchor?: string;
  /** 여러 프로젝트를 묶은 카드의 프로젝트 이름 줄 (없으면 slug의 프로젝트에서 만든다) */
  projectLine?: string;
  /** 차트 대신 보여 주는 도구 배지 */
  tools?: string[];
}

export interface KeyResult extends KeyResultSource {
  href: string;
  /** "{shortName} 사례 보기" */
  linkLabel: string;
}

const keyResultSources: KeyResultSource[] = [
  {
    value: "2s → 200ms",
    title: "롯데호텔 링크 호버 청크 프리로딩",
    note: "측정 환경: 브라우저 개발자 도구 네트워크 탭",
    slug: "lotte-hotel-renewal",
    anchor: "프리로딩-적용-화면의-전환-시간",
  },
  {
    value: "250 → 2,000",
    title: "롯데호텔 프리렌더링 병렬 처리",
    sub: "페이지/시간, 약 8배",
    note: "대상 약 14,000페이지, 처리량은 Jenkins 실행 로그 기준",
    slug: "lotte-hotel-renewal",
    anchor: "처리량-약-8배",
  },
  {
    value: "FCP 79% 감소",
    title: "관리자 페이지 템플릿 TypeScript 전환과 렌더링 개선",
    note: "측정 도구: Lighthouse, 대상 로그인 화면/메인 대시보드, 데스크톱, 개선 전후 비교",
    slug: "admin-typescript-migration",
    anchor: "구현-내용",
  },
  {
    value: "6회 → 1회",
    title: "롯데호텔 TanStack Query 캐시 관리",
    sub: "중복 API 호출",
    slug: "lotte-hotel-renewal",
    anchor: "호텔과-언어별-캐시-관리",
  },
  {
    value: "3개 프로젝트",
    title: "AI 도구 활용 개발",
    label:
      "AI 도구로 기획부터 배포까지 진행, 그중 2개는 같은 실제 행사에서 약 150명이 사용",
    slug: "portfolio-pipeline",
    projectLine: "포트폴리오 파이프라인, 실시간 경매 시스템, glimpse-of-epiphany",
    tools: ["Claude Code", "Codex", "Figma MCP", "Playwright"],
  },
];

export const keyResults: KeyResult[] = keyResultSources.map((result) => {
  const project = projects.find((item) => item.slug === result.slug);
  return {
    ...result,
    href: `${getProjectDetailHref(result.slug)}${result.anchor ? `#${result.anchor}` : ""}`,
    linkLabel: `${project?.shortName ?? project?.title ?? result.slug} 사례 보기`,
  };
});
