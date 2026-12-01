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

## 2026-11-30 메인 AI 티 제거 (hallmark/taste)

`hallmark redesign`(audit → 지정 5건)과 design-taste-frontend의 copy-tells 규칙을 메인(홈)과 메인 헤더에만 적용했다. 기존 토큰, 폰트(Inter + Pretendard), 자간·행간, `.liquid-glass`, scroll-fade는 그대로다. 문구·수치·회사명·기간·기술명은 바꾸지 않았고, 삭제한 것은 아래 5번의 안내 문장 2개뿐이다. 메인 카드에는 이미지를 넣지 않았다.

1. **통계 스트립 제거 / 히어로 한 화면 완결**
   - 독립 섹션이던 핵심 성과 4칸 가로 그리드를 없애고 히어로 오른쪽 열로 옮겼다. 성과는 같은 사례 링크끼리 묶어 "프로젝트명, 내 역할, 성과(수치, 설명, ※주석), 사례 링크" 순서로 보여준다. 롯데호텔 2건, 우리은행 1건, 개인 프로젝트 1건이다. 프로젝트명과 역할은 projects.ts 값을, 개인 묶음의 제목은 기존 '개인 프로젝트' 문구를 썼다.
   - 히어로는 lg 이상에서 `min-h-svh`이다. 1440×900에서 다음 섹션 '프로젝트' 제목이 보이지 않고, 핵심 성과는 첫 화면 안에 있다. `id="summary"`는 유지했다(헤더 '요약' 앵커).
   - 같은 사례로 가는 '롯데호텔 사례 보기'가 두 번 나오던 것은 묶음당 한 번으로 줄었다.
2. **아이브로우 제거**: 이름 위 'Web Frontend Developer' 라벨을 지우고, 같은 텍스트를 h1 둘째 줄로 옮겼다.
3. **가운뎃점·화살표 → 구조**
   - '업무 5 · 개인 2'를 `dl`(업무 5 / 개인 2) 라벨-값으로 바꿨다.
   - 카드의 '조직 · 기간'은 두 줄(조직, 기간)로 나눴다.
   - '○○ 사례 보기 →'에서 화살표만 뺐다(핵심 성과 링크 포함).
   - 역할의 ' · ' 구분(예: '계정계 연동 개발 · 모바일 웹뷰 기능 개발')은 표시할 때만 줄바꿈 목록으로 나눈다. 카드, 핵심 성과, 타임라인 모두 같다. '기획·설계'처럼 공백 없는 낱말 안 가운뎃점은 그대로 둔다.
   - 기술 섹션 근거의 '— 케이뱅크·롯데호텔·…'는 대시를 빼고 항목 목록으로 나눴다.
   - 데이터 값 '250 → 2,000', '2s → 200ms'의 화살표는 수치 표기라 유지했다.
4. **헤더**
   - 좌 이름 / 중앙 링크 / 우 테두리·아이콘 이력서 버튼의 3분할을 바꿨다. 이제 이름과 오른쪽 한 묶음의 텍스트 링크이고, 이력서는 그 묶음의 마지막 링크(primary 밑줄 텍스트)다.
   - 앵커 링크(getAssetPath로 basePath 처리), 이력서 새 창 링크, 모바일 Radix Dialog 메뉴는 유지했다. 모바일 메뉴 열기·닫기 버튼은 40px에서 44px로 키웠다.
   - 상세 페이지 헤더(ProjectDetailHeader)는 건드리지 않았다.
5. **안내 문장 삭제와 반복감 축소**
   - 삭제: ContactSection의 '연락처와 프로필 링크는 등록된 항목만 표시합니다.', ProjectTimelineSection의 '기간이 확인된 프로젝트는 최신순으로 표시합니다.'
   - 프로젝트: 대표 3건은 큰 카드로 남겼다(제목 text-xl, 내 역할 라벨-값). 나머지 업무 2건과 개인 2건은 카드 대신 구분선 리스트 행이다. 왼쪽에 조직·기간·제목·내 역할, 오른쪽에 불릿·기술·링크를 둔다.
   - 타임라인: 장식 점을 제거했다. 색만으로 '진행 중'을 표시하던 점이다. 진행 중 항목은 큰 제목의 리드 항목으로 맨 앞에 두고, 나머지는 기간 열과 제목·역할로 된 조밀한 행이다. 처음에는 리드 항목에 primary 왼쪽 선을 넣었으나, 13절 "Primary는 CTA·링크·포커스에만"에 어긋나 재점검 때 뺐다. 위계는 글자 크기와 구분선으로만 준다.

**변경 파일**

- `src/widgets/home/ui/OnePageHero.tsx`
- `src/widgets/home/ui/KeyResultsSection.tsx`
- `src/widgets/home/ui/ProjectOverviewSection.tsx`
- `src/widgets/home/ui/ProjectTimelineSection.tsx`
- `src/widgets/home/ui/SkillGroupsSection.tsx`
- `src/widgets/home/ui/ContactSection.tsx`
- `src/widgets/home/model/project-highlights.ts`: 표시용 함수 `splitMeta`, `splitList`, `groupKeyResults`만 추가했고 텍스트 값은 그대로다.
- `src/views/home/ui/HomePage.tsx`: 별도 KeyResultsSection 제거
- `src/widgets/header/ui/Header.tsx`
- `app/globals.css`: html·body의 `overflow-x: hidden`을 `clip`으로 바꿨다(sticky 보존). 처음 넣었던 Hallmark stamp 주석은 design-skills-2.md("Hallmark 스탬프는 이 코드베이스에 넣지 않는다")에 따라 없앴다.

**확인**

- `pnpm build` 통과, `npx tsc --noEmit` 오류 0, `pnpm lint` 오류 0(기존 no-img-element 경고 6).
- sloplint(정적 분석) 결과:
  - overflow FAIL은 해결했다.
  - 남은 FAIL과 REFLEX는 모두 기존 전역 토큰에서 나온다(`.liquid-glass` rgba 리터럴, `#fff` 토큰, scroll-fade, 그라데이션 텍스트). 1–12절 우선 규칙에 따라 waive했다.
  - 렌더 단계는 puppeteer가 없어 실행되지 않았다.
- 화면 확인(out 정적 빌드 캡처 `/workspace/portfolio-shots/v2-main-*.png`): 1440×900에서 '프로젝트' 제목 top=996px로 첫 화면 밖, 핵심 성과는 첫 화면 안, 320/390/1440에서 가로 스크롤 0.

**재점검 (design-taste-frontend copy-tells, hallmark redesign.md, design-skills-2.md 대조)**

- 통계 스트립, 아이브로우, 링크 화살표, 가운뎃점 메타, 3분할 헤더, 안내 문장 2개는 캡처 기준으로 남아 있지 않다.
- 고친 것: 타임라인 리드 항목의 primary 왼쪽 선 제거(`ProjectTimelineSection.tsx`, 위 5번).
- 범위 밖이라 그대로 둔 것: 푸터의 "Roughly designed in Freeform and coded in Cursor…"는 copy-tells가 말하는 푸터 사인오프에 해당하지만, 푸터는 이번 대상이 아니고 삭제 허용 문장에도 들지 않는다.
- 재점검 후 pnpm build, tsc --noEmit, lint 모두 오류 0(기존 경고 6).
- 사용자 요청으로 푸터의 "Roughly designed in Freeform and coded in Cursor…" 문장을 삭제했다(`src/widgets/footer/ui/Footer.tsx`). "Built with Next.js and Tailwind CSS."는 유지한다.
