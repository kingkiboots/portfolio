# Stage 2 변경 내역 (UI 디자인·프론트엔드 구현)

브랜치 `pipeline/20261129-1812`. 근거는 `docs/site-content-plan.md`와 `docs/experience-master.md`. 보류 수치(캐시 80%·약 6분의 1, 전환 9배·10배, 프리렌더링 9,000·10,000페이지, 온보딩 60%·75%, 롯데 FCP)는 게시하지 않았고, 확인 안 된 값은 `[ ]`로 남기거나 표기를 보류했다.

## QA 기준선 이슈

- `src/views/project-detail/ui/ProjectDetailPage.tsx` — `<main id="main-content" tabIndex={-1}>`를 추가해 skip link 대상을 만들었다. 기간이 없으면 생략하고, 태그가 비면 Tech Stack 박스를 숨긴다.
- `app/not-found.tsx` (신규) — 커스텀 404. `<title>`이 하나만 나오고 `id="main-content"`를 둔다. 기본 Next.js 404의 title 중복을 없앴다.
- `src/widgets/project-detail-nav-bar/ui/ProjectDetailNavBar.tsx` — `fixed`를 문서 흐름 안의 `sticky bottom-0`으로 바꿨다. 문서 끝에서 내비바가 자기 자리를 차지하므로 뷰포트 폭과 상관없이 본문 끝을 가리지 않는다. safe-area 패딩을 넣었고, 숨김 상태에서는 클릭이 통과하며 포커스가 들어오면 다시 보인다.
- `src/widgets/project-detail-nav-bar/lib/use-nav-bar-visibility.ts` (신규) — 내비바 노출 규칙. 문서 최상단에서는 숨기고(첫 화면 하단을 가리지 않음), 문서 끝에서는 보이며, 아래로 스크롤하면 숨기고 위로 스크롤하면 보인다.
- `src/shared/lib/use-header-visibility.ts` — 위 훅을 위해 `initialVisible` 옵션을 추가했다(기본 `true`, 기존 동작 유지).

## 콘텐츠·라우팅

- `src/features/project-card/data/projects.ts` — 게시 7건으로 정리했다. 우리은행·glimpse 추가, 케이뱅크·롯데·Pay2.0·경매의 문구와 역할 수정, 삭제 후보 7건 제외, Pay2.0의 회사명·기간·스택과 경매·glimpse의 기간은 비워 두었다.
- `src/features/project-card/types/project.types.ts` — 기간을 확인할 수 없는 프로젝트가 있어 `period`를 optional로 바꿨다.
- `app/projects/[slug]/page.tsx` — `projects.ts`에 있는 slug만 생성하고 `dynamicParams = false`로 막았다. 제외한 프로젝트의 MDX는 파일만 남고 게시되지 않는다(파일 삭제는 별도 승인 사항).
- `src/shared/ui/mdx-components/index.tsx` — MDX의 내부 링크(`/...`)를 `next/link`로 렌더해 GitHub Pages basePath가 붙게 했다.
- `src/content/projects/woori-samsung-wallet-money.mdx` (신규) — 계정계·통역·안정화와 웹뷰 기능 2개를 정리했다. TBT 약 20초는 관측치로만 적고 개선 미적용을 밝혔으며, 웹뷰 오픈일과 개선 후 TBT는 `[ ]`.
- `src/content/projects/glimpse-of-epiphany.mdx` (신규) — AI와 본인의 역할을 나눠 적었다(직접 한 CSS 작업, iOS 카카오톡 업로드 검증). 이용자는 약 150~200명(진술 기준)이고 기간·동시 접속·실패율은 `[ ]`.
- `src/content/projects/kbank-admin-portal.mdx` — 과거형으로 바꾸고 독립 배포 미실현을 밝혔다. MDI 해결 방법, sessionStorage 공유·삭제 전파, 마스킹 해제, 교육·MR 리뷰를 추가하고 엉뚱한 내용이 들어가 있던 3·4절을 교체했다. 빌드 시간과 교육 전후 소요 시간은 `[ ]`.
- `src/content/projects/lotte-hotel-renewal.mdx` — 역할을 공통 담당으로 바꿨다. FCP 2.7초, 10배, 80%·6배, 10,000페이지, 60%, 0%, 100%, 30개 체인을 삭제하거나 보류했고, 전환은 2s→200ms에 측정 환경 `[ ]`를 붙였다. Sabre 통역, GA4, FSD 회고를 추가했다.
- `src/content/projects/e4net-homepage-renewal.mdx` — 헤더·푸터 담당과 GitLab CI/CD를 추가했다. 번역 수정 시 재배포가 필요하다는 점을 적었고, 검색 노출 변화는 `[ ]`. 오타도 고쳤다.
- `src/content/projects/sectanine-pay2.mdx` — 확인 안 된 회사명 '섹타나인'과 기간, 개인 구현 상세(MDI 기술 설명)를 뺐다. 경험 범위와 FSD 도입 계기가 된 구조 회고로 다시 썼고, 미확인 항목은 `[ ]`.
- `src/content/projects/worth-it-auction.mdx` — AI 공동 결정과 바이브 코딩 사실을 밝혔다. 0.001초·Zero-JS·0건·에러율 0%와 미확인 개인정보 파기 절을 삭제하고, 설계는 README 기준 의도로 바꿨다. 이용자는 약 150~200명이고 동시 접속·초당 요청은 `[ ]`.

## 홈

- `src/widgets/home/ui/HeroSection.tsx` — 성과 문구를 바꿨다. 'Time to First PR 60%'와 '80%'를 빼고 '10x'는 2s → 200ms로 바꿨으며, 8배 처리량과 쿼리 키 관리 행동을 넣었다.
- `src/widgets/home/ui/CareerSection.tsx` — 시트 근거가 없는 '2022.10 - Present'와 학력 항목(가천대학교·영미어문학과)을 삭제하고, 기간은 optional로 바꿨다.
- `src/widgets/home/ui/ProjectsSection.tsx` — 두 행사 프로젝트의 AI 활용과 직접 수행 범위를 알리는 안내문을 추가했다. featured 카드 2개 사이의 빈칸을 없애려고 `grid-flow-row-dense`를 썼다.

## 원페이지 메인 (2026-11-30, 커밋 'design: 원페이지 메인 + 레퍼런스')

채용 담당자가 메인 한 페이지에서 프로젝트별 역할과 성과를 바로 볼 수 있게 홈을 다시 구성했다. 근거는 `docs/design/main-onepage-references.md`(레퍼런스·근거 자료)와 Canva 데스크톱 시안 `docs/design/canva-main-onepage-desktop.png`이다. 문구는 site-content-plan.md의 확정 문구만 썼고 보류 수치는 넣지 않았다.

- 섹션 순서: 히어로 → 핵심 성과(`#summary`) → 프로젝트(`#projects`) → 기술(`#skills`) → 타임라인(`#timeline`) → 연락(`#contact`).
- `src/widgets/home/model/project-highlights.ts` (신규) — 프로젝트별 대상 조직·불릿, 지표 카드 4개, 기술 그룹, 프로젝트 기간 기준 타임라인. 제목·기간·역할·태그는 projects.ts에서 읽는다.
- `src/widgets/home/ui/OnePageHero.tsx`, `KeyResultsSection.tsx`, `ProjectOverviewSection.tsx`, `SkillGroupsSection.tsx`, `ProjectTimelineSection.tsx`, `ContactSection.tsx`, `link-styles.ts` (신규). 기존 HeroSection·MyExpertiseSection·ProjectsSection·CareerSection은 지우지 않았고 메인에서만 빠졌다.
- `src/views/home/ui/HomePage.tsx` — 새 섹션 순서, `id="main-content"` 유지, 한국어 줄바꿈 `break-keep`.
- `src/widgets/header/ui/Header.tsx` — 내비를 앵커(요약·프로젝트·기술·타임라인·연락)로 교체. 헤더의 채워진 Contact 버튼을 빼서 한 화면 Primary 1개 유지.
- `src/widgets/footer/ui/Footer.tsx` — 연락 블록과 `id="contact"`를 메인 ContactSection으로 옮겼다(중복 id 방지). 상세 페이지 하단에는 연락 블록이 없어지고 소셜 아이콘만 남는다.
- `src/shared/ui/SocialIcon.tsx` — 44px 터치 영역, `transition-all` 제거, 아이콘 색 secondary → subtle(대비).
- `app/globals.css` — `scroll-padding-top: 5rem`, reduced-motion에서 smooth scroll 해제.
- 스크롤 등장 애니메이션은 메인에 쓰지 않았다(JS 전 opacity 0 상태가 남지 않게).
- 확인: pnpm build 통과(정적 12페이지), tsc --noEmit 오류 0, lint 오류 0·기존 no-img-element 경고 6. 390·1440·320px에서 가로 스크롤 없음, 중복 id 없음, main 안 링크·버튼 24px 미만 없음. 스크린샷은 `/workspace/portfolio-shots/main-*.png`(저장소 밖).
- 메인 프로젝트 카드 스크린샷 복원 (2026-11-30, 'design: 메인 프로젝트 카드 스크린샷 복원') — 신규 `src/widgets/home/ui/ProjectOverviewThumbnail.tsx`가 기존 ProjectCard와 같은 방식으로 `ProjectThumbnail`을 씁니다(projects.ts thumbnail·gif → 없으면 라이브 링크 OG 이미지 → 없으면 플레이스홀더). 7개 카드 모두 텍스트 위에 16:9 스크린샷을 두고, 이미지는 lazy입니다. 우리은행·glimpse-of-epiphany는 이미지가 없어 플레이스홀더로 나옵니다. 문구는 바꾸지 않았습니다.
