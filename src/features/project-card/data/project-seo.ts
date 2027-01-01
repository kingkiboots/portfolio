// 프로젝트별 검색·공유용 메타 값. 화면 문구(projects.ts)와 따로 둔다.
// 출처: 구현 시점 SEO 콘텐츠 최종본의 description과 temporalCoverage. 문구는 그대로 옮겼다.
// temporalCoverage가 없는 프로젝트(우리은행, portfolio-pipeline)는 사이트 기간이 열려 있거나 설명이 붙어 있어 생략한다.
// 맵에 없는 slug는 projects.ts의 description을 쓰고 temporalCoverage는 출력하지 않는다.

export interface ProjectSeo {
  /** meta description, og:description, JSON-LD description */
  description?: string;
  /** JSON-LD CreativeWork.temporalCoverage (ISO 8601 구간). 기간이 확정된 프로젝트만 */
  temporalCoverage?: string;
}

export const projectSeo: Record<string, ProjectSeo> = {
  "woori-samsung-wallet-money": {
    description:
      "2026.06부터 2026.12까지 우리은행 삼성월렛머니 고도화에서 텐페이 해외 QR 결제 연동의 C 계정계 프로그램을 개발하고 오픈 후 안정화를 맡았습니다. 웹뷰에서 개발한 카드번호 조회와 FAQ는 오픈하지 않고 철수했습니다.",
    temporalCoverage: "2026-06/2026-12",
  },
  "kbank-admin-portal": {
    description:
      "2025.12부터 2026.05까지 케이뱅크 서비스 관리자 포털의 프론트엔드 공통 담당으로 구조와 개발 환경을 설계했습니다. Turborepo와 Module Federation으로 업무 앱을 런타임에 통합했습니다.",
    temporalCoverage: "2025-12/2026-05",
  },
  "bccard-bigdata-platform": {
    description:
      "2025.09부터 2025.11까지 비씨카드 AI 기반 빅데이터플랫폼 고도화 사업에서 Java, Spring Boot, Thymeleaf로 데이터 경진대회 REST API와 UI의 CRUD 기능을 구현했습니다.",
    temporalCoverage: "2025-09/2025-11",
  },
  "lotte-hotel-renewal": {
    description:
      "2024.04부터 2025.05까지 롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당으로 아키텍처, 빌드 환경, 공통 UI와 모듈, 앱 브릿지, 가이드와 교육을 맡았습니다.",
    temporalCoverage: "2024-04/2025-05",
  },
  "e4net-homepage-renewal": {
    description:
      "2023.10부터 2023.11까지 Express.js 기반 홈페이지를 React와 Spring Boot로 개편하며 구조와 개발 환경을 맡았습니다. 다국어 페이지의 중복 레이아웃을 공통 컴포넌트로 나눴습니다.",
    temporalCoverage: "2023-10/2023-11",
  },
  "sectanine-pay2": {
    description:
      "2023.01부터 2023.07까지 Sect9ine의 Pay2.0 프로젝트에서 SPC 관리자 페이지와 웹뷰, MDI 개발에 참여했습니다. 이 경험이 이후 롯데호텔에서 FSD를 도입한 계기였습니다.",
    temporalCoverage: "2023-01/2023-07",
  },
  "portfolio-pipeline": {
    description:
      "2025년 9월에 시작한 개인 포트폴리오입니다. 초기 화면을 직접 설계해 Claude Code에 UI 구현을 맡겼고, 2026년 11월 29일부터 경험 정리, 화면 점검까지 4단계 멀티 에이전트 파이프라인으로 운영합니다.",
  },
  "worth-it-auction": {
    description:
      "2026.07부터 2026.08까지 개발한 사이드프로젝트입니다. 오프라인 행사 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황을 봅니다. 기획은 AI와 함께 결정했고 구현 대부분은 AI 기반 협업으로 진행했습니다.",
    temporalCoverage: "2026-07/2026-08",
  },
  "glimpse-of-epiphany": {
    description:
      "2026.08에 개발한 사이드프로젝트입니다. 행사 참가자가 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리합니다. 레이아웃과 컴포넌트 CSS를 직접 작성했습니다.",
    temporalCoverage: "2026-08",
  },
  "admin-typescript-migration": {
    description:
      "2023.10에 관리자 페이지 템플릿의 공통 레이아웃과 컴포넌트, 유틸리티를 TypeScript로 옮겼습니다. 공통 컴포넌트의 인터페이스를 정의했고, MDI에서 비활성 탭에 React.memo를 적용했습니다.",
    temporalCoverage: "2023-10",
  },
  "e4-edu-web": {
    description:
      "2022.11 사내 수습 기간에 Spring Boot로 카드결제 서버를 구축하고 React.js로 웹 화면을 개발했습니다. 선불 머니 충전, 상품 결제와 판매는 Webview에서 처리했습니다.",
    temporalCoverage: "2022-11",
  },
  "e4-edu-aos": {
    description:
      "2022.12 사내 카드결제 실습에서 Android 로그인 화면과 회원가입 화면을 만들고, FCM으로 거래 알림을 보냈습니다. 안드로이드 Activity와 Fragment의 생명주기를 활용했습니다.",
    temporalCoverage: "2022-12",
  },
  "e4-edu-ios": {
    description:
      "2022.12부터 2023.01까지 사내 카드결제 실습에서 SwiftUI 회원가입 화면과 웹뷰의 카메라와 갤러리 연동을 구현했습니다. ViewModel에 화면 상태 관리 로직을 분리했습니다.",
    temporalCoverage: "2022-12/2023-01",
  },
  "game-matching-site": {
    description:
      "2022.07 함께 게임할 사람을 찾는 서비스입니다. 카테고리 필터와 추천으로 파티를 찾고, 방을 만들어 실시간으로 대화할 수 있습니다. 게시판과 설문조사도 제공합니다.",
    temporalCoverage: "2022-07",
  },
  "ho-eat": {
    description:
      "2022.08 레시피를 올리고 서로 의견을 나누는 서비스입니다. 카테고리별로 인기 레시피를 볼 수 있습니다. RPA(uipath)로 회원의 더미데이터를 생성하고 레시피와 이미지를 수집했습니다.",
    temporalCoverage: "2022-08",
  },
  "mr-dog-ms-cat": {
    description:
      "2022.08부터 2022.09까지 부트캠프 최종 프로젝트에서 머신러닝으로 두 가지 추천 기능을 만들었습니다. 설문 응답으로 강아지나 고양이를 추천하고, 소개글로 비슷한 성향의 친구를 찾았습니다.",
    temporalCoverage: "2022-08/2022-09",
  },
};
