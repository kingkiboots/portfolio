# QA Report

최종 QA 검증 결과 리포트

## 2026-11-29 기준선 (main @ bfdda9426c99377c1effcceb5e33881b196513c9)

나중에 파이프라인 브랜치 QA와 비교하기 위한 main 기준선. 코드 수정·커밋·푸시는 하지 않음.

### 환경

| 항목 | 값 |
| --- | --- |
| 점검 시각 | 2026-11-29 18:16–18:25 (Asia/Seoul, UTC+9) |
| 커밋 | `bfdda9426c99377c1effcceb5e33881b196513c9` (`bfdda94`, 2026-11-29 18:05:15 Asia/Seoul, `Merge pull request #1 from kingkiboots/cursor/shared-docs-workspace-914a`) |
| 브랜치 | `main` (origin/main과 동일) |
| OS | Linux 6.12.113+ x86_64 |
| Node | v24.22.1 |
| pnpm | 10.34.6 (`pnpm-lock.yaml` 기준, `pnpm install`) |
| Next.js | 15.5.2 (`output: "export"`, `trailingSlash: true`) |
| 빌드 플래그 | `GITHUB_ACTIONS=true` (CI/GitHub Pages와 동일하게 `basePath`·`assetPrefix`를 `/portfolio`로 설정) |
| 정적 서빙 | `/workspace/portfolio/out`을 `/tmp/portfolio-serve/portfolio`로 복사 후 `python3 -m http.server 8080 --bind 127.0.0.1`. 기준 URL `http://127.0.0.1:8080/portfolio/` |
| 브라우저 | Playwright 1.65.1 + Chromium. 뷰포트 모바일 390×844, 데스크톱 1440×900, `deviceScaleFactor=1` |
| 라이브 대조 | `https://kingkiboots.github.io/portfolio/` 메인만 (동일 뷰포트) |
| 스크린샷 저장 위치 | `/workspace/portfolio-qa/baseline-2026-11-29/` (저장소 밖, 풀페이지 32장) |

### 빌드 결과

- `pnpm install` 성공. 설치 시 경고: ignored build scripts `@tailwindcss/oxide@4.1.14`, `sharp@0.34.3`.
- `GITHUB_ACTIONS=true pnpm build` **성공** (exit 0). 컴파일·정적 페이지 생성(17/17)·export 완료.
- 생성된 라우트: `/`, `/_not-found`, `/projects/[slug]` 12개.
  - `/projects/admin-typescript-migration/`
  - `/projects/e4-edu-aos/`
  - `/projects/e4-edu-ios/`
  - `/projects/e4-edu-web/`
  - `/projects/e4net-homepage-renewal/`
  - `/projects/game-matching-site/`
  - `/projects/ho-eat/`
  - `/projects/kbank-admin-portal/`
  - `/projects/lotte-hotel-renewal/`
  - `/projects/mr-dog-ms-cat/`
  - `/projects/sectanine-pay2/`
  - `/projects/worth-it-auction/`
- `out/` HTML은 `/portfolio/_next/...` 자산 경로를 사용함 (basePath 확인).
- 빌드 경고 (에러 없음):
  - ESLint: Next.js plugin이 ESLint 설정에서 감지되지 않음.
  - `@next/next/no-img-element`: `src/entities/project/ui/ProjectTechStack.tsx:47`, `src/entities/project/ui/ProjectThumbnail.tsx:45,54,65,82`, `src/shared/ui/CommonImage.tsx:44`.
- 정적 서빙은 python http.server로 성공. `next dev` 대체는 사용하지 않음.

### 콘텐츠 대조표 (3단계)

해당 없음(기준선)

### 페이지별 결과

방문 대상: `out`의 HTML 파일 15개(홈, `404.html`, `404/`, 프로젝트 12개). 크롤링으로 추가된 미방문 내부 페이지는 없음. 모든 페이지 HTTP 200. 콘솔 에러·경고 0, `pageerror` 0, 실패한 네트워크 요청(4xx/5xx 및 requestfailed) 0. 문서 가로 스크롤(`scrollingElement.scrollWidth > clientWidth`)은 전 페이지·전 뷰포트에서 없음.

내부 링크(해시 제외 경로) 15개는 모두 HTTP 200, **내부 404 없음**. 홈의 `#` 섹션 앵커는 대상이 존재함.

| 페이지 | 콘솔 에러 | 깨진 내부 링크 | 모바일 레이아웃 (390×844) | 데스크톱 레이아웃 (1440×900) |
| --- | --- | --- | --- | --- |
| `/portfolio/` | 없음 | 없음 | 문서 가로 스크롤·뷰포트 바깥 미클립 요소 없음. 히어로 줄박스 교차 검출(시각적 글리프 충돌 없음, 아래 관찰) | 동일. 줄박스 교차 2건(시각적 글리프 충돌 없음) |
| `/portfolio/404.html`, `/portfolio/404/` | 없음 | 경로 404 없음. `#main-content` 대상 없음 | 문서 가로 스크롤 없음. 기본 Next.js 404 UI | 동일 |
| `/portfolio/projects/admin-typescript-migration/` | 없음 | 경로 404 없음. `#main-content` 대상 없음 | 문서 가로 스크롤 없음 | 고정 하단 내비바가 첫 뷰포트 하단 본문(목록 항목)을 가림 |
| `/portfolio/projects/e4-edu-aos/` | 없음 | 경로 404 없음. `#main-content` 대상 없음 | 문서 가로 스크롤 없음. 코드 블록(`pre.overflow-x-auto`) 내부 가로 스크롤 | 고정 하단 내비바가 첫 뷰포트 하단 본문과 겹침 |
| `/portfolio/projects/e4-edu-ios/` | 없음 | 경로 404 없음. `#main-content` 대상 없음 | 위와 동일(코드 블록 내부 가로 스크롤 다수) | 코드 블록 내부 가로 스크롤 + 고정 하단 내비바 겹침 |
| `/portfolio/projects/e4-edu-web/` | 없음 | 경로 404 없음. `#main-content` 대상 없음 | 코드 블록 내부 가로 스크롤. 고정 하단 내비바 겹침 | 고정 하단 내비바 겹침 |
| `/portfolio/projects/e4net-homepage-renewal/` | 없음 | 경로 404 없음. `#main-content` 대상 없음 | 고정 하단 내비바 겹침 | 고정 하단 내비바가 섹션 제목/TECH STACK 영역과 겹침. 「다음」과 태그 텍스트 박스 교차 검출 |
| `/portfolio/projects/game-matching-site/` | 없음 | 경로 404 없음. `#main-content` 대상 없음 | 코드 블록 내부 가로 스크롤. 고정 하단 내비바 겹침 | 코드 블록 내부 가로 스크롤(소수). 고정 하단 내비바 겹침 |
| `/portfolio/projects/ho-eat/` | 없음 | 경로 404 없음. `#main-content` 대상 없음 | 코드 블록 내부 가로 스크롤. 고정 하단 내비바 겹침 | 고정 하단 내비바 겹침 |
| `/portfolio/projects/kbank-admin-portal/` | 없음 | 경로 404 없음. `#main-content` 대상 없음 | 코드 블록 내부 가로 스크롤 1건 | 고정 하단 내비바가 「수행업무」 제목 영역과 겹침 |
| `/portfolio/projects/lotte-hotel-renewal/` | 없음 | 경로 404 없음. `#main-content` 대상 없음 | 고정 하단 내비바 겹침 | 고정 하단 내비바 겹침 |
| `/portfolio/projects/mr-dog-ms-cat/` | 없음 | 경로 404 없음. `#main-content` 대상 없음 | 코드 블록 내부 가로 스크롤. 고정 하단 내비바 겹침 | 고정 하단 내비바 겹침 |
| `/portfolio/projects/sectanine-pay2/` | 없음 | 경로 404 없음. `#main-content` 대상 없음 | 코드 블록 내부 가로 스크롤. 고정 하단 내비바 겹침 | 고정 하단 내비바 겹침 |
| `/portfolio/projects/worth-it-auction/` | 없음 | 경로 404 없음. `#main-content` 대상 없음 | 코드 블록 내부 가로 스크롤. 고정 하단 내비바 겹침 | 고정 하단 내비바 겹침. 「다음」과 「React」 태그 박스 교차 검출 |

프로젝트 상세 `<main>`에는 `pb-24`가 있어 문서 맨 아래 여백은 존재함. 고정 내비바 겹침은 스크롤 위치 0(첫 뷰포트 하단 57px)에서 관측됨. 내비바는 `position: fixed`, 높이 57px, 배경 `rgba(255, 255, 255, 0.85)`.

코드 블록 오버플로는 모두 `pre.border-border.bg-surface-elevated.overflow-x-auto` 또는 `overflow-hidden` 조상 안에서 발생. 미클립(조상 스크롤/히든 없이 뷰포트를 벗어난) 요소는 0건. 문서 가로 스크롤을 유발하지 않음.

### 외부 링크

고유 URL 13개. `mailto:gihyeon5631@daum.net`은 스키마 링크라 HTTP 상태 검사 대상이 아님.

| URL | 출처 | 결과 |
| --- | --- | --- |
| https://drive.google.com/file/d/1bpI9RlMSOhka54v4RBOxdbMBr_7dgzRm/view?usp=drive_link | 홈 (Resume/이력서 보기) | 200 |
| https://github.com/kingkiboots | 홈 | 200 |
| https://www.linkedin.com/in/kihyeon-kim-4b175b200/ | 홈 | **확인 불가**. 자동화 요청 HTTP 999. Chromium으로 재요청해도 status 999, `document.title` 빈 문자열 |
| https://wheatbeingdeep-codinggiliee.tistory.com/ | 홈 | 200 |
| https://github.com/kingkiboots/e4_edu/tree/KIMKIHYEON | e4-edu-aos/ios/web | 200 |
| https://www.e4net.net/ | e4net-homepage-renewal | 자동화 HEAD/GET는 **403 → 확인 불가**. Chromium 탐색 시 **200**, 제목 `E4NET에 오신걸 환영합니다.` |
| https://github.com/kingkiboots/Game_Matching_Site | game-matching-site | 200 |
| https://github.com/kingkiboots/HoEat | ho-eat | 200 |
| https://www.lottehotel.com/ | lotte-hotel-renewal | 200 |
| https://github.com/kingkiboots/kosmo113_mainProject | mr-dog-ms-cat | 200 |
| https://napi.happypointcard.com/page/gate/happypay-money.spc?returl=%252Fgateway.html%253Fview%253Dmain.html | sectanine-pay2 | 200 |
| https://worth-it-auction.vercel.app/ | worth-it-auction | 200 |
| https://github.com/kingkiboots/worth-it-auction | worth-it-auction | 200 |

확인된 깨진 외부 링크(4xx/5xx이면서 403·999·타임아웃이 아닌 것)는 없음.

### 라이브 사이트 대조 (메인만)

- `https://kingkiboots.github.io/portfolio/` 모바일·데스크톱 모두 HTTP 200. 문서 제목 `김기현 - Web Frontend Developer` (로컬과 동일).
- 콘솔 에러/경고 0, pageerror 0, 실패 네트워크 0. 문서 가로 스크롤 없음. 히어로 줄박스 교차 검출 양상은 로컬과 동일.
- 데스크톱 풀페이지 스크린샷 MD5가 로컬 `home-desktop.png`와 **동일** (`15cd11905dae264b6ce832aea85ae7e9`).
- 모바일 풀페이지는 둘 다 390×9372. 픽셀 차이 1,049/3,655,080 (0.029%), 차이 대역 y=3569–3720 (프로젝트 카드 이미지 영역). 레이아웃 차이는 관측되지 않음.

### 발견 이슈

1. **[중간][링크/접근성]** 건너뛰기 링크 대상 `#main-content` 부재  
   - 재현: 루트 레이아웃의 `SkipLink`는 `href="#main-content"`를 렌더함. `id="main-content"`는 홈(`src/views/home/ui/HomePage.tsx`의 `<main>`)에만 있음. 프로젝트 상세 `<main>`과 기본 404 페이지에는 해당 id가 없음. Playwright로 프로젝트 12개·`/404.html`·`/404/`에서 `document.getElementById('main-content')`가 `null`. 홈에서는 존재.  
   - 구분: 레이아웃·본문 텍스트가 아니라 스킵 링크 타깃 누락.

2. **[낮음][레이아웃]** 프로젝트 상세 고정 하단 내비바가 첫 뷰포트 하단 본문을 가림  
   - 재현: 모든 `/projects/...` 페이지, 스크롤 위치 0. 내비바(`ProjectDetailNavBar`, `fixed bottom-0`, 높이 57px, 배경 `rgba(255,255,255,0.85)`)가 뷰포트 하단과 겹침. 데스크톱 `admin-typescript-migration`에서는 목록 항목 「React.lazy와 코드 스플리팅을 통한 초기 로딩 시간 단축」이 내비바 뒤로 부분 가려짐. `e4net-homepage-renewal` 데스크톱에서는 「프로젝트 개요」 제목줄·TECH STACK 박스 상단과 겹침. 모바일에서도 동일 내비바가 첫 화면 하단에 고정됨.  
   - 구분: 레이아웃.  
   - 증거: `/workspace/portfolio-qa/baseline-2026-11-29/projects-admin-typescript-migration-desktop.png`, `crops/admin-desktop-navband.png`, `crops/e4net-desktop-navband.png`.

3. **[낮음][기타]** 404 문서 제목이 이중·불일치  
   - 재현: `out/404.html`에 `<title>404: This page could not be found.</title>`와 `<title>김기현 - Web Frontend Developer</title>`가 함께 있음. Playwright 로드 후 `document.title`은 `김기현 - Web Frontend Developer`. 화면에는 기본 Next.js 문구 「404 This page could not be found.」가 표시됨.  
   - 구분: 텍스트(메타 타이틀). 본문 카피 오류는 아님.

### 관찰 (이슈로 보지 않음, 기준선 비교용)

- 홈 히어로 「Hi, I'm」과 「Kihyeon Kim」줄 박스 교차(모바일 높이 2px, 데스크톱 높이 8px). 스크린샷상 글리프가 겹쳐 보이지 않음. (`crops/home-desktop-hero.png`)
- `admin-typescript-migration` 개요 문단의 `<strong>` 강조 구절끼리 bounding box 교차 검출. 스크린샷상 줄바꿈된 한 문단으로, 글자가 포개이지 않음. (`crops/admin-desktop-highlights.png`)
- 여러 프로젝트 상세의 긴 코드는 `pre.overflow-x-auto` 안에서 잘려 보이며 컨테이너 내부 가로 스크롤 구조. 코드 블록 자체는 뷰포트 너비 안에 있음. (`crops/ios-mobile-code-region.png`)
- 빌드 ESLint `@next/next/no-img-element` 경고 6건(정적 export에서 `images.unoptimized: true`). 런타임 오류는 없음.

### 스크린샷 경로

디렉터리: `/workspace/portfolio-qa/baseline-2026-11-29/`

- 홈: `home-mobile.png`, `home-desktop.png`
- 라이브 홈: `live-home-mobile.png`, `live-home-desktop.png`
- 404: `404-mobile.png`, `404-desktop.png`, `404.html-mobile.png`, `404.html-desktop.png`
- 프로젝트(각 `projects-<slug>-mobile.png` / `-desktop.png`): `admin-typescript-migration`, `e4-edu-aos`, `e4-edu-ios`, `e4-edu-web`, `e4net-homepage-renewal`, `game-matching-site`, `ho-eat`, `kbank-admin-portal`, `lotte-hotel-renewal`, `mr-dog-ms-cat`, `sectanine-pay2`, `worth-it-auction`
- 분석 크롭: `crops/` (히어로, 내비바 겹침, 코드 블록, 라이브-로컬 모바일 차이 구간)
- 원본 측정 데이터: `qa-results.json`, 실행 로그 `qa-run.log`

## 3단계 콘텐츠 대조 (2026-11-29, 기준 커밋 fa1dde6)

홈, 404, 생성된 프로젝트 상세 7개를 대상으로 했다. 아래에서 파일명만 쓴 MDX는 src/content/projects 아래에 있다. 카드·상세 헤더·태그·상세 메타데이터의 공통 원천은 src/features/project-card/data/projects.ts다. 같은 프로젝트에서 반복하는 동일 사실은 한 번 기록했다. 상세 title은 프로젝트명과 사이트 서명, description은 카드 설명이다. 이름·연락처·저작권 연도는 사이트 식별 정보이며 메뉴, 이미지 순번, 404 상태 번호는 경력 주장이 아니다. SkillsSection은 홈에서 렌더링하지 않는다.

| 페이지/파일 | 항목 | 사이트 표기 | 원본 근거(탭·문구) | 판정 | 조치 |
|---|---|---|---|---|---|
| projects.ts · woori-samsung-wallet-money | 프로젝트명·상세 title | 우리은행 삼성월렛머니 고도화 | 우리은행_경험정리 2행 「우리은행 삼성월렛머니 고도화. C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| projects.ts · woori-samsung-wallet-money | 기간 | 2026.06 - 2026.12.04 (예정, 진행 중) | 우리은행_경험정리 2행 「2026.06~2026.12.04 예정 / 진행 중」·「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| projects.ts · woori-samsung-wallet-money | 역할 | 계정계 연동 개발 · 모바일 웹뷰 기능 개발 | 우리은행_경험정리 2행 「2026.06~2026.12.04 예정 / 진행 중」·「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| projects.ts · woori-samsung-wallet-money | 기술 태그 | C | 우리은행_경험정리 3행 「전문 필드 매핑·전문 인터페이스 추가/변경, SQL 작성, C 프로그램 개발, 거래파라미터 등록」 | 일치 | 유지 |
| projects.ts · woori-samsung-wallet-money | 기술 태그 | SQL | 우리은행_경험정리 3행 「전문 필드 매핑·전문 인터페이스 추가/변경, SQL 작성, C 프로그램 개발, 거래파라미터 등록」 | 일치 | 유지 |
| projects.ts · woori-samsung-wallet-money | 기술 태그 | Next.JS | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 | 일치 | 유지 |
| projects.ts · woori-samsung-wallet-money | 기술 태그 | Spring Boot | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 | 일치 | 유지 |
| projects.ts · woori-samsung-wallet-money | 기술 태그 | JSP | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 프로젝트명·상세 title | 케이뱅크 서비스 관리자 포털 구축 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 기간 | 2025.12 - 2026.05 | 케이뱅크_경험정리 2행 「2025.12~2026.05」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 역할 | 프론트엔드 공통 담당 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 기술 태그 | React | 케이뱅크_경험정리 19행 「React」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 기술 태그 | Typescript | 케이뱅크_경험정리 19행 「TypeScript」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 기술 태그 | Turborepo | 케이뱅크_경험정리 19행 「Turborepo」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 기술 태그 | Module-Federation | 케이뱅크_경험정리 19행 「Module Federation」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 기술 태그 | Vite | 케이뱅크_경험정리 19행 「Vite」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 기술 태그 | FSD | 케이뱅크_경험정리 19행 「FSD」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 기술 태그 | MUI | 케이뱅크_경험정리 19행 「MUI」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 기술 태그 | TanStack-Query | 케이뱅크_경험정리 19행 「TanStack Query」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 기술 태그 | Zustand | 케이뱅크_경험정리 19행 「Zustand」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 기술 태그 | Axios-Mock-Adapter | 케이뱅크_경험정리 19행 「Axios-Mock-Adapter」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 기술 태그 | Storybook | 케이뱅크_경험정리 19행 「Storybook」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 기술 태그 | Vitest | 케이뱅크_경험정리 19행 「Vitest」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 기술 태그 | Confluence | 케이뱅크_경험정리 19행 「Confluence」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 기술 태그 | GitLab | 케이뱅크_경험정리 19행 「GitLab」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 기술 태그 | Docker | 케이뱅크_경험정리 19행 「Docker」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal | 기술 태그 | pnpm | 케이뱅크_경험정리 19행 「pnpm」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal | 프로젝트명·상세 title | 롯데호텔 채널시스템 리뉴얼 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal | 기간 | 2024.04 - 2025.05 | 롯데호텔_경험정리 6행 「2024.04.08~2025.05.13 (노션 기재)」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal | 역할 | 프론트엔드 공통 담당 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal | 기술 태그 | React | 롯데호텔_경험정리 11행 「기존 React와 S3 정적 호스팅, 일정 제약을 고려해 Puppeteer 기반 정적 HTML 생성 워크플로 구축. 공통 DOM 조건으로 데이터와 렌더링 완료를 기다린 뒤 HTML 생성」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal | 기술 태그 | Typescript | 롯데호텔_경험정리 18행 「React, TypeScript, Zustand, TanStack Query 교육 자료 제작」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal | 기술 태그 | Vite | 롯데호텔_경험정리 19행 「Vite 개발 서버와 빌드 스크립트, 환경 변수, Axios HTTP 클라이언트와 인터셉터, API 모킹 환경 구성」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal | 기술 태그 | TanStack-Query | 롯데호텔_경험정리 15행 「createQueryKeys로 호텔 코드, 상세 ID, 언어별 쿼리 키 관리」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal | 기술 태그 | Zustand | 롯데호텔_경험정리 18행 「React, TypeScript, Zustand, TanStack Query 교육 자료 제작」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal | 기술 태그 | Storybook | 롯데호텔_경험정리 18행 「Storybook에 props Controls, 적용 코드 스니펫, 지연과 오류 및 빈 데이터 상태의 story 제공」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal | 기술 태그 | FSD | 롯데호텔_경험정리 16행 「FSD 자체로 해시 안정성이나 순환 참조 완전 방지가 보장된다고 쓰지 않음」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal | 기술 태그 | i18n | 롯데호텔_경험정리 23행 「i18n 다국어 체계, moment 기반 날짜 표시, 환율 계산 모듈, 암복호화 유틸리티, SNS 공유 기능 구현」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal | 기술 태그 | Puppeteer | 롯데호텔_경험정리 11행 「기존 React와 S3 정적 호스팅, 일정 제약을 고려해 Puppeteer 기반 정적 HTML 생성 워크플로 구축. 공통 DOM 조건으로 데이터와 렌더링 완료를 기다린 뒤 HTML 생성」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal | 기술 태그 | Google Analytics | 롯데호텔_경험정리 4행 「웹에서는 GTM dataLayer, 앱 웹뷰에서는 Android와 iOS 네이티브 브릿지로 이벤트를 전달하도록 공통 함수 구현」 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal | 프로젝트명·상세 title | 이포넷 홈페이지 리뉴얼 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal | 기간 | 2023.10 - 2023.11 | 이포넷_경험정리 2행 「2023.10 ~ 2023.11」 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal | 역할 | 프론트엔드 구조·개발 환경 담당 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal | 기술 태그 | React | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal | 기술 태그 | Typescript | 이포넷_경험정리 2행 「React, TypeScript, Vite 기반으로 화면 개발 지원」 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal | 기술 태그 | Vite | 이포넷_경험정리 2행 「React, TypeScript, Vite 기반으로 화면 개발 지원」 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal | 기술 태그 | i18n | 이포넷_경험정리 3행 「다국어 페이지 관리 방식 개선」 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal | 기술 태그 | Spring Boot | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal | 기술 태그 | Maven | 이포넷_경험정리 5행 「Maven으로 프론트엔드와 Spring Boot 백엔드의 통합 빌드를 설정하고 GitLab CI/CD 자동 배포 환경 구축」 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal | 기술 태그 | Gitlab CI/CD | 이포넷_경험정리 5행 「Maven으로 프론트엔드와 Spring Boot 백엔드의 통합 빌드를 설정하고 GitLab CI/CD 자동 배포 환경 구축」 | 일치 | 유지 |
| projects.ts · sectanine-pay2 | 프로젝트명·상세 title | Pay2.0 | 롯데호텔_경험정리 28행 「Pay2.0 폴더 구조 경험과 FSD 도입 계기」 · 경험 리스트업 12행 「계약직/파견직」 | 일치 | 유지 |
| projects.ts · sectanine-pay2 | 역할 | 관리자 페이지 · 웹뷰 · MDI | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」 | 일치 | 유지 |
| projects.ts · worth-it-auction | 프로젝트명·상세 title | 실시간 경매 시스템 | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」 | 일치 | 유지 |
| projects.ts · worth-it-auction | 역할 | 기획·설계(AI와 공동 결정) · 바이브 코딩 | 사이드프로젝트_경험정리 2행 「구현 대부분은 바이브 코딩」 | 일치 | 유지 |
| projects.ts · worth-it-auction | 기술 태그 | Next.JS | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| projects.ts · worth-it-auction | 기술 태그 | Typescript | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| projects.ts · worth-it-auction | 기술 태그 | Supabase | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| projects.ts · worth-it-auction | 기술 태그 | FSD | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| projects.ts · glimpse-of-epiphany | 프로젝트명·상세 title | glimpse-of-epiphany | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| projects.ts · glimpse-of-epiphany | 역할 | 기획·설계(AI와 논의) · CSS 작업 · 검증 | 사이드프로젝트_경험정리 3행 「사용자: 기획·아키텍처·스택을 AI와 논의해 결정, 구현 대부분은 바이브 코딩」 | 일치 | 유지 |
| projects.ts · glimpse-of-epiphany | 기술 태그 | Vite | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| projects.ts · glimpse-of-epiphany | 기술 태그 | Turborepo | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| projects.ts · glimpse-of-epiphany | 기술 태그 | Supabase | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| projects.ts · glimpse-of-epiphany | 기술 태그 | Storybook | 사이드프로젝트_경험정리 3행 「대상 컴포넌트 수와 일정 제약을 고려하여 테스트 코드 없이 Storybook에서 직접 UI 확인」 | 일치 | 유지 |
| projects.ts · glimpse-of-epiphany | 기술 태그 | Figma | 사이드프로젝트_경험정리 3행 「Figma MCP로 UI 기본 틀 구성 후 레이아웃·컴포넌트 CSS 직접 작업」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 우리은행 | 우리은행_경험정리 2행 「우리은행 삼성월렛머니 고도화. C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 텐페이 | 우리은행_경험정리 2행 「우리은행 삼성월렛머니 고도화. C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 2026.10.26 | 우리은행_경험정리 2행 「텐페이 연동 2026.10.26 오픈. 이후 안정화·유지보수 수행. 사용자 진술 기준(2026.11.04)」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 오픈 후 안정화 | 우리은행_경험정리 2행 「2026.06~2026.12.04 예정 / 진행 중」·「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 전문 필드 매핑 | 우리은행_경험정리 3행 「전문 필드 매핑·전문 인터페이스 추가/변경, SQL 작성, C 프로그램 개발, 거래파라미터 등록」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 거래 파라미터 등록 | 우리은행_경험정리 3행 「전문 필드 매핑·전문 인터페이스 추가/변경, SQL 작성, C 프로그램 개발, 거래파라미터 등록」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 거래내역 | 우리은행_경험정리 3행 「② 해외 QR 거래내역 조회 수신」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 취소거래 처리결과 | 우리은행_경험정리 3행 「① 해외 QR 취소거래 처리결과 조회 수신」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 환율 조회 | 우리은행_경험정리 3행 「⑤ 해외 QR 환율 조회 수신(삼성전자 요청)」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 인증 전문 | 우리은행_경험정리 3행 「⑥ 해외 QR 인증 전문 통지 수신(삼성전자 요청)」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | BaaS | 우리은행_경험정리 3행 「④ 대사자료 다운로드 요청(계정계→BaaS)」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 대사자료 다운로드 링크 생성 | 우리은행_경험정리 3행 「③ 대사자료 다운로드 링크 생성 요청」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 대사자료 다운로드 요청 | 우리은행_경험정리 3행 「④ 대사자료 다운로드 요청(계정계→BaaS)」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | PM·개발 책임자 | 우리은행_경험정리 4행 「PM·개발 책임자가 작성한 CPM·MPM 시퀀스 다이어그램과 결제 업무 흐름을 숙지하여 영어로 설명」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 시퀀스 다이어그램 | 우리은행_경험정리 4행 「PM·개발 책임자가 작성한 CPM·MPM 시퀀스 다이어그램과 결제 업무 흐름을 숙지하여 영어로 설명」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 한영 양방향 통역 | 우리은행_경험정리 4행 「흐름 변경 의견, 필드 추가 요청, 오류 응답 규격 호환 여부 등 기술 질의·응답과 합의 과정의 양방향 통번역 담당」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 테스트 결과 공유 | 우리은행_경험정리 4행 「메신저로 테스트 결과 공유, 연결 테스트 방식 변경 요청, 오류 확인 및 접속정보 요청 등 개발 실무 소통 지원」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 이체확인증 마스킹 | 우리은행_경험정리 5행 「담당 계정계 프로그램 안정화. 이체확인증 마스킹 조건 변경, 머니잔액 조회 시 0 이하를 0으로 처리, 해외 결제 이용내역 상세조회 필드 추가. 기존 JSP 유지보수 및 이슈 대응」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 머니 잔액 0 이하 | 우리은행_경험정리 5행 「이체확인증 마스킹 조건 변경, 머니잔액 조회 시 0 이하를 0으로 처리, 해외 결제 이용내역 상세조회 필드 추가」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 해외 결제 이용내역 상세조회 | 우리은행_경험정리 5행 「담당 계정계 프로그램 안정화. 이체확인증 마스킹 조건 변경, 머니잔액 조회 시 0 이하를 0으로 처리, 해외 결제 이용내역 상세조회 필드 추가. 기존 JSP 유지보수 및 이슈 대응」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 모바일 웹뷰 리뉴얼 중간 합류 | 우리은행_경험정리 6행 「프로젝트 중간 합류 / 개발 참여」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 카드번호 조회 | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | FAQ | 우리은행_경험정리 6행 「카드번호 조회·FAQ의 직접 수행 범위는 각 상세 행에 기록」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 2개 | 우리은행_경험정리 6행 「Spring Boot·Next.js 모바일 웹뷰」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | DevTools | 우리은행_경험정리 7행 「DevTools Network·Performance와 Lighthouse로 JSP·Next.js 성능 비교」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | Lighthouse | 우리은행_경험정리 7행 「DevTools Network·Performance와 Lighthouse로 JSP·Next.js 성능 비교」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | TBT 약 20초 | 우리은행_경험정리 7행 「실사용에서는 큰 지연을 느끼지 못했지만 Lighthouse에서 TBT 약20초가 관측되어 원인 추적에 어려움」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 네트워크 속도 제한 | 우리은행_경험정리 7행 「Lighthouse 모바일 조건을 참고해 네트워크 속도를 커스텀 제한한 뒤 지연과 병목을 관찰하기 쉬워짐」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 컴파일 병목 후보 보고 | 우리은행_경험정리 7행 「app.js의 긴 컴파일 작업을 주요 병목 후보로 분석하여 공통 담당자에게 개선 요청」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 개선 미적용 | 우리은행_경험정리 7행 「분석·보고 완료 / 개선 미적용」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | Next.js 조회 화면 | 우리은행_경험정리 8행 「Next.js: UI, 조회용 훅·인터페이스·API 호출, 로딩·오류 처리, 토스트 및 카드번호 복사 기능 개발」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | HOC | 우리은행_경험정리 8행 「공통 HOC·컴포넌트와 기존 컨벤션을 확인하며 구현」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | Controller | 우리은행_경험정리 8행 「Spring Boot: Controller·Service 작성 및 세션 사용자 정보 조회」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | Service | 우리은행_경험정리 8행 「Spring Boot: Controller·Service 작성 및 세션 사용자 정보 조회」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 세션 사용자 정보 | 우리은행_경험정리 8행 「Spring Boot: Controller·Service 작성 및 세션 사용자 정보 조회」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 복사와 토스트 | 우리은행_경험정리 8행 「Next.js: UI, 조회용 훅·인터페이스·API 호출, 로딩·오류 처리, 토스트 및 카드번호 복사 기능 개발」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | WAS 로그 | 우리은행_경험정리 9행 「카드번호가 반환되지 않는 상황에서 계정계 소스 및 계정계·WAS 로그를 확인하여 요청 구분 파라미터를 다르게 전달해야 함을 파악하고 반영」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 요청 구분값 수정 | 우리은행_경험정리 9행 「카드번호가 반환되지 않는 상황에서 계정계 소스 및 계정계·WAS 로그를 확인하여 요청 구분 파라미터를 다르게 전달해야 함을 파악하고 반영」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 결과 대조 | 우리은행_경험정리 9행 「조회 결과를 계정계·WAS 로그의 정보와 대조」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | Android 테스트폰 | 우리은행_경험정리 10행 「PC 외에 제공받은 Android 테스트폰에서 복사 기능 검증. 시스템의 클립보드 복사 알림과 웹의 복사완료 토스트가 중복 표시되는 것을 발견하고 웹의 복사완료 토스트 제거」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 웹 토스트 제거 | 우리은행_경험정리 10행 「시스템의 클립보드 복사 알림과 웹의 복사완료 토스트가 중복 표시되는 것을 발견하고 웹의 복사완료 토스트 제거」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 쿼리스트링 | 우리은행_경험정리 11행 「쿼리스트링에 따른 초기 탭 선택 및 콘텐츠 변경 대응」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 2페이지 이후 CMS 라벨 | 우리은행_경험정리 11행 「기존 조건부 렌더링 기반 페이지네이션에서 2~N페이지의 useLabel 훅 t 함수로 CMS 라벨이 제대로 반영되지 않는 현상 확인」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | 처음부터 렌더링 | 우리은행_경험정리 11행 「단순한 하드코딩 페이지라는 범위를 고려해 모든 페이지를 처음부터 렌더링하고 CSS hidden/display:none으로 표시만 전환하도록 변경」 | 일치 | 유지 |
| woori-samsung-wallet-money.mdx | 본문·기술/역할 | CSS 표시 전환 | 우리은행_경험정리 11행 「단순한 하드코딩 페이지라는 범위를 고려해 모든 페이지를 처음부터 렌더링하고 CSS hidden/display:none으로 표시만 전환하도록 변경」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 케이뱅크 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 프론트엔드 공통 담당 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | apps/host | 케이뱅크_경험정리 3행 「도메인별 apps/host·remote와 UI·설정·유틸리티 등 공통 packages 분리. pnpm 환경 활용」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | remote | 케이뱅크_경험정리 3행 「도메인별 apps/host·remote와 UI·설정·유틸리티 등 공통 packages 분리. pnpm 환경 활용」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | packages | 케이뱅크_경험정리 3행 「도메인별 apps/host·remote와 UI·설정·유틸리티 등 공통 packages 분리. pnpm 환경 활용」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 병렬 개발 | 케이뱅크_경험정리 3행 「여러 업무 도메인을 단일 포털로 통합하며 병렬 개발과 공통 자원 공유를 지원하는 구조 구축. 기존 사례를 참고한 제안·구축이며 모든 개념을 독자 고안한 것으로 표현하지 않음」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 기존 CI/CD·테스트 환경 활용 판단 | 케이뱅크_경험정리 4행 「기존 케이뱅크 CI/CD·테스트 환경을 활용할 수 있다고 판단해 모노레포 도입 제안」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | MDI | 케이뱅크_경험정리 5행 「MDI 기능을 별도 패키지로 분리해 관련 로직의 응집도를 높이도록 구성」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 마운트 유지 | 케이뱅크_경험정리 5행 「업무 화면 전환 시 입력값·조회 상태 유지를 위해 열린 화면을 계속 마운트하고 비활성 화면은 CSS display:none으로 숨김」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | display: none | 케이뱅크_경험정리 5행 「업무 화면 전환 시 입력값·조회 상태 유지를 위해 열린 화면을 계속 마운트하고 비활성 화면은 CSS display:none으로 숨김」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 입력값과 조회 상태 유지 | 케이뱅크_경험정리 5행 「업무 화면 전환 시 입력값·조회 상태 유지를 위해 열린 화면을 계속 마운트하고 비활성 화면은 CSS display:none으로 숨김」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | Activity | 케이뱅크_경험정리 6행 「Activity 적용 시 숨김에 따른 구독 해제, 비활성 TanStack Query 캐시의 GC, 재표시 시 재조회·데이터 초기화 흐름을 확인하고 채택 중단」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 구독 해제 | 케이뱅크_경험정리 6행 「Activity 적용 시 숨김에 따른 구독 해제, 비활성 TanStack Query 캐시의 GC, 재표시 시 재조회·데이터 초기화 흐름을 확인하고 채택 중단」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | TanStack Query 캐시 정리 | 케이뱅크_경험정리 6행 「Activity 적용 시 숨김에 따른 구독 해제, 비활성 TanStack Query 캐시의 GC, 재표시 시 재조회·데이터 초기화 흐름을 확인하고 채택 중단」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | MemoryRouter | 케이뱅크_경험정리 7행 「MDIPanel에서 상위 라우팅 컨텍스트를 분리하고 패널 내부 MemoryRouter에서 Remote 앱 실행」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 탭 내부 흰 화면 | 케이뱅크_경험정리 7행 「탭 내부 경로 미인식·흰 화면 문제가 배경에 있었음」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 브라우저 URL 동기화 | 케이뱅크_경험정리 8행 「같은 탭의 목록→상세 이동도 브라우저 URL과 동기화했다고 사용자 확인」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | Zustand | 케이뱅크_경험정리 8행 「useMDIStore(Zustand)가 탭 배열·activeTabId·Remote App Map·설정 관리」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | navigate 이벤트 | 케이뱅크_경험정리 8행 「useCustomNavigate의 mdi:navigate 이벤트로 상위 라우터에 이동 전달」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 열린 탭 수 상한 | 케이뱅크_경험정리 9행 「최대 열린 탭 수 제한 적용(20개 또는 30개로 기억)」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | React.memo | 케이뱅크_경험정리 9행 「최대 열린 탭 수 제한 적용(20개 또는 30개로 기억). 초과 이동 차단은 공유 구성도에 기재. 페이지에 React.memo를 적용해 불필요한 리렌더링을 줄이도록 구성」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 코딩 컨벤션 | 케이뱅크_경험정리 10행 「FSD 개발 기준과 코딩 컨벤션 작성」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | Storybook 문서화 | 케이뱅크_경험정리 10행 「Storybook을 활용한 컴포넌트 문서화·가이드 제공」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | Confluence 실습 자료 | 케이뱅크_경험정리 11행 「React·TypeScript를 사용해보지 않았고 모노레포에도 익숙하지 않은 운영 개발자를 대상으로 워밍업·이론 설명·교육·실습을 위한 Confluence 자료 작성 및 가이드」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 운영 개발자 교육 | 케이뱅크_경험정리 11행 「React·TypeScript를 사용해보지 않았고 모노레포에도 익숙하지 않은 운영 개발자를 대상으로 워밍업·이론 설명·교육·실습을 위한 Confluence 자료 작성 및 가이드」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 화면 추가·수정 | 케이뱅크_경험정리 11행 「교육받은 운영 개발자가 가이드를 활용해 화면 추가·수정 단계까지 진행했다고 사용자 확인. 전원 독립 개발 가능 등으로 확대하지 않음」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | MR 리뷰·승인 | 케이뱅크_경험정리 12행 「MR 코드 리뷰와 승인 담당」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | FSD 구조 | 케이뱅크_경험정리 12행 「MR 코드 리뷰와 승인 담당. FSD 구조 위반 및 useCallback 등 React 훅 오사용에 피드백과 수정 요청」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | React 훅 | 케이뱅크_경험정리 12행 「MR 코드 리뷰와 승인 담당. FSD 구조 위반 및 useCallback 등 React 훅 오사용에 피드백과 수정 요청」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | Axios-Mock-Adapter | 케이뱅크_경험정리 13행 「Axios-Mock-Adapter 기반 API 모킹 시스템 구축으로 백엔드 의존을 줄이고 병렬 개발 지원」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 병렬 개발 지원 | 케이뱅크_경험정리 13행 「Axios-Mock-Adapter 기반 API 모킹 시스템 구축으로 백엔드 의존을 줄이고 병렬 개발 지원」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | Vitest | 케이뱅크_경험정리 14행 「Vitest 기반 테스트 도입」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 공통 로직 검증 | 케이뱅크_경험정리 14행 「포트폴리오에는 로직·유틸리티 테스트 및 Turborepo 파이프라인 연계 설명이 있음」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | Vite 빌드 스크립트 | 케이뱅크_경험정리 15행 「Vite·Turborepo 개발 서버/빌드 스크립트, 환경변수·캐시버스팅, TanStack Query 캐싱, Axios HTTP 클라이언트·인터셉터, RSA 유틸리티, MUI 공통 UI·헤더·사이드바, Plop 컴포넌트/Storybook 생성, 브라우저 탭 간 회원정보 동기화·세션 만료 알림, 마스킹 항목」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 캐시버스팅 | 케이뱅크_경험정리 15행 「Vite·Turborepo 개발 서버/빌드 스크립트, 환경변수·캐시버스팅, TanStack Query 캐싱, Axios HTTP 클라이언트·인터셉터, RSA 유틸리티, MUI 공통 UI·헤더·사이드바, Plop 컴포넌트/Storybook 생성, 브라우저 탭 간 회원정보 동기화·세션 만료 알림, 마스킹 항목」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | Axios | 케이뱅크_경험정리 15행 「Vite·Turborepo 개발 서버/빌드 스크립트, 환경변수·캐시버스팅, TanStack Query 캐싱, Axios HTTP 클라이언트·인터셉터, RSA 유틸리티, MUI 공통 UI·헤더·사이드바, Plop 컴포넌트/Storybook 생성, 브라우저 탭 간 회원정보 동기화·세션 만료 알림, 마스킹 항목」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 인터셉터 | 케이뱅크_경험정리 15행 「Vite·Turborepo 개발 서버/빌드 스크립트, 환경변수·캐시버스팅, TanStack Query 캐싱, Axios HTTP 클라이언트·인터셉터, RSA 유틸리티, MUI 공통 UI·헤더·사이드바, Plop 컴포넌트/Storybook 생성, 브라우저 탭 간 회원정보 동기화·세션 만료 알림, 마스킹 항목」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | RSA | 케이뱅크_경험정리 15행 「Vite·Turborepo 개발 서버/빌드 스크립트, 환경변수·캐시버스팅, TanStack Query 캐싱, Axios HTTP 클라이언트·인터셉터, RSA 유틸리티, MUI 공통 UI·헤더·사이드바, Plop 컴포넌트/Storybook 생성, 브라우저 탭 간 회원정보 동기화·세션 만료 알림, 마스킹 항목」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | MUI | 케이뱅크_경험정리 15행 「Vite·Turborepo 개발 서버/빌드 스크립트, 환경변수·캐시버스팅, TanStack Query 캐싱, Axios HTTP 클라이언트·인터셉터, RSA 유틸리티, MUI 공통 UI·헤더·사이드바, Plop 컴포넌트/Storybook 생성, 브라우저 탭 간 회원정보 동기화·세션 만료 알림, 마스킹 항목」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 헤더 | 케이뱅크_경험정리 15행 「Vite·Turborepo 개발 서버/빌드 스크립트, 환경변수·캐시버스팅, TanStack Query 캐싱, Axios HTTP 클라이언트·인터셉터, RSA 유틸리티, MUI 공통 UI·헤더·사이드바, Plop 컴포넌트/Storybook 생성, 브라우저 탭 간 회원정보 동기화·세션 만료 알림, 마스킹 항목」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 사이드바 | 케이뱅크_경험정리 15행 「Vite·Turborepo 개발 서버/빌드 스크립트, 환경변수·캐시버스팅, TanStack Query 캐싱, Axios HTTP 클라이언트·인터셉터, RSA 유틸리티, MUI 공통 UI·헤더·사이드바, Plop 컴포넌트/Storybook 생성, 브라우저 탭 간 회원정보 동기화·세션 만료 알림, 마스킹 항목」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | Plop | 케이뱅크_경험정리 15행 「Vite·Turborepo 개발 서버/빌드 스크립트, 환경변수·캐시버스팅, TanStack Query 캐싱, Axios HTTP 클라이언트·인터셉터, RSA 유틸리티, MUI 공통 UI·헤더·사이드바, Plop 컴포넌트/Storybook 생성, 브라우저 탭 간 회원정보 동기화·세션 만료 알림, 마스킹 항목」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 세션 만료 알림 | 케이뱅크_경험정리 15행 「Vite·Turborepo 개발 서버/빌드 스크립트, 환경변수·캐시버스팅, TanStack Query 캐싱, Axios HTTP 클라이언트·인터셉터, RSA 유틸리티, MUI 공통 UI·헤더·사이드바, Plop 컴포넌트/Storybook 생성, 브라우저 탭 간 회원정보 동기화·세션 만료 알림, 마스킹 항목」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | MDI 구현과 디버깅 | 케이뱅크_경험정리 16행 「본인이 MDI 구현·디버깅 및 브라우저 탭 간 sessionStorage 공유 패키지를 구현」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | Gemini 구조 검토 | 케이뱅크_경험정리 16행 「Gemini에는 구현 소스와 설명을 바탕으로 구조 검토·다이어그램·문서 정리 지원을 받음」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | sessionStorage | 케이뱅크_경험정리 20행 「packages/session-storage-share 구현」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | localStorage | 케이뱅크_경험정리 20행 「데이터 없는 탭에서 requestDataSharing(targetKey)으로 localStorage의 SHARE_KEY에 요청을 기록」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | storage 이벤트 | 케이뱅크_경험정리 20행 「다른 탭은 storage 이벤트로 요청을 받아 자신의 sessionStorage 데이터를 TRANSFER_KEY로 전달하고, 수신 탭은 handleDataReceipt로 자신의 sessionStorage에 저장」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | Provider | 케이뱅크_경험정리 20행 「요청·응답·수신 핸들러와 React 훅·Provider로 구성」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 로그아웃 삭제 전파 | 케이뱅크_경험정리 21행 「추가 설명에 따르면 서버의 토큰 관련 오류 응답을 받았을 때도 동일하게 다른 탭을 로그아웃 처리했으며, 401·403 등을 사용했던 것으로 기억함」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | boolean·콜백 | 케이뱅크_경험정리 21행 「공유 요청·공유·삭제 요청·삭제·수신 여부를 제어하는 boolean/콜백 인터페이스 제공」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | Confluence 문서화 | 케이뱅크_경험정리 21행 「직접 구현·Confluence 문서화 / 사용자 확인 2026.11.07」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 사유 입력 | 케이뱅크_경험정리 22행 「자물쇠 버튼→Zustand에 요청 정보·콜백 등록→모달에서 목적·수행업무 등 사유 입력→useManageMaskRevocation에서 createMaskRevocation API 호출→발급 토큰 저장·UI 갱신 흐름 구현」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 메뉴·URL·HTTP 메서드별 토큰 | 케이뱅크_경험정리 22행 「같은 API라도 메뉴·HTTP 메서드에 따라 마스킹 해제 토큰을 구분하는 프론트엔드 구조 구현」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 검색 조건 비교 | 케이뱅크_경험정리 23행 「Axios 요청 인터셉터 setMaskingTokenOnRequestHeader에서 메뉴·URL·메서드에 해당하는 토큰과 발급 당시 검색 조건(supplInfoCntnt)을 확인」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 토큰 헤더 주입 | 케이뱅크_경험정리 23행 「일치 시 SERVICE_PORTAL_MASK_TOKEN 헤더에 토큰 주입, 불일치 시 해당 로컬 토큰 삭제」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 마스킹 상태 감지 | 케이뱅크_경험정리 24행 「서버 응답 및 화면 변경에 맞춰 마스킹 해제 상태를 정리하는 프론트엔드 흐름」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 화면 이탈 시 토큰 정리 | 케이뱅크_경험정리 24행 「화면 검색 조건 변경·이탈에 따른 토큰 정리 로직과 Zustand 기반 잠금/해제 표시 구현」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 마스킹 해제 직접 구현·문서화 | 케이뱅크_경험정리 25행 「마스킹 해제 기능은 본인이 구현하고 동작을 설명해 Confluence에 문서화」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | Gemini 다이어그램 | 케이뱅크_경험정리 25행 「Gemini에는 다이어그램 제작만 요청했다고 사용자 명시」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 공통 기능 역할별 분리 | 케이뱅크_경험정리 26행 「공통 기능을 역할별 패키지로 묶고 필요한 앱이나 패키지에서 가져다 쓰는 방식이 적합하다고 판단」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 업무별 앱 경계 | 케이뱅크_경험정리 27행 「업무별 구조 차이를 각 앱 내부에서 수용하고 향후 도메인 추가 시 변경 범위를 구분하려 함」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 런타임 통합 | 케이뱅크_경험정리 28행 「앱 분리와 런타임 통합은 구현 경험, 독립 배포는 미실현으로 명확히 구분. 사용자는 CDN 미사용을 당시 제약으로 설명」 | 일치 | 유지 |
| kbank-admin-portal.mdx | 본문·기술/역할 | 앱별 독립 배포 미실현 | 케이뱅크_경험정리 28행 「당시 배포 인프라에서는 앱별 독립 배포를 하지 못했지만 향후 인프라 변경 가능성을 고려해 앱 경계를 분리하는 방향을 선택」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | Sabre | 롯데호텔_경험정리 2행 「SOAP API 인증 테스트에서 Sabre와 국내 개발자 간 기술 질의응답을 실시간으로 양방향 통역」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | SOAP API 인증 테스트 | 롯데호텔_경험정리 2행 「SOAP API 인증 테스트에서 Sabre와 국내 개발자 간 기술 질의응답을 실시간으로 양방향 통역」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 양방향 통역 | 롯데호텔_경험정리 2행 「SOAP API 인증 테스트에서 Sabre와 국내 개발자 간 기술 질의응답을 실시간으로 양방향 통역」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 담당 개발자와 반복 호출 점검 | 롯데호텔_경험정리 3행 「담당 개발자와 함께 불필요하게 반복되는 API 호출을 찾아 점검」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | GA4 | 롯데호텔_경험정리 4행 「웹과 앱 웹뷰의 GA4 이벤트 전송 공통 모듈」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | GTM | 롯데호텔_경험정리 4행 「웹에서는 GTM dataLayer, 앱 웹뷰에서는 Android와 iOS 네이티브 브릿지로 이벤트를 전달하도록 공통 함수 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 네이티브 브릿지 | 롯데호텔_경험정리 4행 「웹에서는 GTM dataLayer, 앱 웹뷰에서는 Android와 iOS 네이티브 브릿지로 이벤트를 전달하도록 공통 함수 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 서비스별 디렉터리 반복 | 롯데호텔_경험정리 5행 「파일 탐색과 재사용을 개선했으나 아라이, 글로벌, 체인이 한 앱의 여러 계층에 반복 배치되고 서비스별 깊이가 달라짐」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 전체 앱 빌드 | 롯데호텔_경험정리 5행 「글로벌만 변경해도 변경 없는 아라이까지 함께 빌드해야 했다는 사용자 설명과 함께 단일 앱 빌드 스크립트를 확인」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 케이뱅크 구조 검토 | 롯데호텔_경험정리 5행 「상세 계기와 효과는 28~30행, 후속 선택은 케이뱅크 탭 참조」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 롯데호텔 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 2024.04.08 | 롯데호텔_경험정리 6행 「2024.04.08~2025.05.13 (노션 기재)」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 2025.05.13 | 롯데호텔_경험정리 6행 「2024.04.08~2025.05.13 (노션 기재)」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 공통 UI·모듈 | 롯데호텔_경험정리 6행 「아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 앱 브릿지 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 가이드와 교육 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | IA | 롯데호텔_경험정리 7행 「IA 기반 라우트와 동적 import 관리」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 체인 | 롯데호텔_경험정리 7행 「체인, 글로벌, 아라이 영역으로 라우트를 나누고 RouteObject 배열로 설정과 View 분리. pages 경로 기준 동적 import 헬퍼 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 글로벌 | 롯데호텔_경험정리 7행 「체인, 글로벌, 아라이 영역으로 라우트를 나누고 RouteObject 배열로 설정과 View 분리. pages 경로 기준 동적 import 헬퍼 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 아라이 | 롯데호텔_경험정리 7행 「체인, 글로벌, 아라이 영역으로 라우트를 나누고 RouteObject 배열로 설정과 View 분리. pages 경로 기준 동적 import 헬퍼 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | RouteObject | 롯데호텔_경험정리 7행 「체인, 글로벌, 아라이 영역으로 라우트를 나누고 RouteObject 배열로 설정과 View 분리. pages 경로 기준 동적 import 헬퍼 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 동적 import | 롯데호텔_경험정리 7행 「pages 경로 기준 동적 import 헬퍼 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | Link | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크를 미리 불러오는 Link 컴포넌트와 usePreload 훅 구현. 라우트 객체를 재귀 탐색해 대상 컴포넌트 로드」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | usePreload | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크를 미리 불러오는 Link 컴포넌트와 usePreload 훅 구현. 라우트 객체를 재귀 탐색해 대상 컴포넌트 로드」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 호버 | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크를 미리 불러오는 Link 컴포넌트와 usePreload 훅 구현. 라우트 객체를 재귀 탐색해 대상 컴포넌트 로드」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 2초 | 롯데호텔_경험정리 8행 「출처에 전환 시간 2초에서 200ms로 기재. 시간 기준 90% 단축에 해당하나 측정 환경과 반복 횟수 미확인. 모바일은 호버 방식의 효과 제한」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 200ms | 롯데호텔_경험정리 8행 「출처에 전환 시간 2초에서 200ms로 기재. 시간 기준 90% 단축에 해당하나 측정 환경과 반복 횟수 미확인. 모바일은 호버 방식의 효과 제한」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 재귀 탐색 | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크를 미리 불러오는 Link 컴포넌트와 usePreload 훅 구현. 라우트 객체를 재귀 탐색해 대상 컴포넌트 로드」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | Intersection Observer (향후) | 롯데호텔_경험정리 8행 「Intersection Observer와 터치 트리거는 향후 계획이며 완료 아님」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 코드 분할 | 롯데호텔_경험정리 9행 「코드 분할과 terser 압축 적용. 인프라팀과 CloudFront 캐싱 정책 협의」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | terser | 롯데호텔_경험정리 9행 「코드 분할과 terser 압축 적용. 인프라팀과 CloudFront 캐싱 정책 협의」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | CloudFront | 롯데호텔_경험정리 9행 「코드 분할과 terser 압축 적용. 인프라팀과 CloudFront 캐싱 정책 협의」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | vite-plugin-html | 롯데호텔_경험정리 10행 「vite-plugin-html로 외부 리소스 URL에 빌드 타임스탬프 부여. vite:preloadError 감지 시 새로고침 처리」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 빌드 타임스탬프 | 롯데호텔_경험정리 10행 「vite-plugin-html로 외부 리소스 URL에 빌드 타임스탬프 부여. vite:preloadError 감지 시 새로고침 처리」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | vite:preloadError | 롯데호텔_경험정리 10행 「vite-plugin-html로 외부 리소스 URL에 빌드 타임스탬프 부여. vite:preloadError 감지 시 새로고침 처리」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 새로고침 | 롯데호텔_경험정리 10행 「vite-plugin-html로 외부 리소스 URL에 빌드 타임스탬프 부여. vite:preloadError 감지 시 새로고침 처리」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | React | 롯데호텔_경험정리 11행 「기존 React와 S3 정적 호스팅, 일정 제약을 고려해 Puppeteer 기반 정적 HTML 생성 워크플로 구축. 공통 DOM 조건으로 데이터와 렌더링 완료를 기다린 뒤 HTML 생성」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | S3 | 롯데호텔_경험정리 11행 「기존 React와 S3 정적 호스팅, 일정 제약을 고려해 Puppeteer 기반 정적 HTML 생성 워크플로 구축. 공통 DOM 조건으로 데이터와 렌더링 완료를 기다린 뒤 HTML 생성」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | Puppeteer | 롯데호텔_경험정리 11행 「기존 React와 S3 정적 호스팅, 일정 제약을 고려해 Puppeteer 기반 정적 HTML 생성 워크플로 구축. 공통 DOM 조건으로 데이터와 렌더링 완료를 기다린 뒤 HTML 생성」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | DOM 렌더링 완료 후 HTML 생성 | 롯데호텔_경험정리 11행 「공통 DOM 조건으로 데이터와 렌더링 완료를 기다린 뒤 HTML 생성」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | puppeteer-cluster | 롯데호텔_경험정리 12행 「puppeteer-cluster로 병렬 처리. OOM 발생 경험에 따라 CPU 코어 수 기준 약 75% 수준으로 병렬 작업 수 제한. 워커와 작업 ID로 로그 추적」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | OOM | 롯데호텔_경험정리 12행 「puppeteer-cluster로 병렬 처리. OOM 발생 경험에 따라 CPU 코어 수 기준 약 75% 수준으로 병렬 작업 수 제한. 워커와 작업 ID로 로그 추적」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | CPU 코어 수 기준 작업 제한 | 롯데호텔_경험정리 12행 「OOM 발생 경험에 따라 CPU 코어 수 기준 약 75% 수준으로 병렬 작업 수 제한」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 워커·작업 ID | 롯데호텔_경험정리 12행 「워커와 작업 ID로 로그 추적」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 1,000페이지 | 롯데호텔_경험정리 12행 「포트폴리오: 1,000페이지 약 4시간에서 30분 내외. 이력서: 시간당 250페이지에서 2,000페이지. 두 표현은 처리량 약 8배로 일치하나 실행 로그 미확인」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 약 4시간 | 롯데호텔_경험정리 12행 「포트폴리오: 1,000페이지 약 4시간에서 30분 내외. 이력서: 시간당 250페이지에서 2,000페이지. 두 표현은 처리량 약 8배로 일치하나 실행 로그 미확인」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 30분 내외 | 롯데호텔_경험정리 12행 「포트폴리오: 1,000페이지 약 4시간에서 30분 내외. 이력서: 시간당 250페이지에서 2,000페이지. 두 표현은 처리량 약 8배로 일치하나 실행 로그 미확인」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 시간당 250페이지 | 롯데호텔_경험정리 12행 「포트폴리오: 1,000페이지 약 4시간에서 30분 내외. 이력서: 시간당 250페이지에서 2,000페이지. 두 표현은 처리량 약 8배로 일치하나 실행 로그 미확인」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 시간당 2,000페이지 | 롯데호텔_경험정리 12행 「이력서: 시간당 250페이지에서 2,000페이지」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 처리량 약 8배 | 롯데호텔_경험정리 12행 「포트폴리오: 1,000페이지 약 4시간에서 30분 내외. 이력서: 시간당 250페이지에서 2,000페이지. 두 표현은 처리량 약 8배로 일치하나 실행 로그 미확인」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 실행 로그 미확인 | 롯데호텔_경험정리 12행 「포트폴리오: 1,000페이지 약 4시간에서 30분 내외. 이력서: 시간당 250페이지에서 2,000페이지. 두 표현은 처리량 약 8배로 일치하나 실행 로그 미확인」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | IRouteProcessor | 롯데호텔_경험정리 13행 「IRouteProcessor 인터페이스로 Route 기반과 sitemap.xml 기반의 크롤링 대상 추출 로직 분리」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | Route | 롯데호텔_경험정리 13행 「IRouteProcessor 인터페이스로 Route 기반과 sitemap.xml 기반의 크롤링 대상 추출 로직 분리」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | sitemap.xml | 롯데호텔_경험정리 13행 「IRouteProcessor 인터페이스로 Route 기반과 sitemap.xml 기반의 크롤링 대상 추출 로직 분리」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 전략 변경 시 재배포 | 롯데호텔_경험정리 13행 「실제 전략 변경 때 코드 수정과 재배포가 필요했던 한계도 기록」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | CMS | 롯데호텔_경험정리 14행 「CMS 기반 title, description, OG 태그 구성」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | User-Agent | 롯데호텔_경험정리 14행 「클라이언트 진입점의 User-Agent 분기로 프리렌더링 HTML 경로 제공」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | Structured Data | 롯데호텔_경험정리 14행 「Structured Data와 Canonical Tag 적용」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | Canonical Tag | 롯데호텔_경험정리 14행 「Structured Data와 Canonical Tag 적용」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | createQueryKeys | 롯데호텔_경험정리 15행 「createQueryKeys로 호텔 코드, 상세 ID, 언어별 쿼리 키 관리. entities의 API 커스텀 훅 제공」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 호텔 코드·상세 ID·언어 | 롯데호텔_경험정리 15행 「createQueryKeys로 호텔 코드, 상세 ID, 언어별 쿼리 키 관리」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | staleTime | 롯데호텔_경험정리 15행 「데이터 갱신 특성에 따라 staleTime과 폴링 정책 구분하고 select로 필요한 필드 구독」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 폴링 | 롯데호텔_경험정리 15행 「데이터 갱신 특성에 따라 staleTime과 폴링 정책 구분하고 select로 필요한 필드 구독」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | select | 롯데호텔_경험정리 15행 「데이터 갱신 특성에 따라 staleTime과 폴링 정책 구분하고 select로 필요한 필드 구독」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | entities | 롯데호텔_경험정리 15행 「createQueryKeys로 호텔 코드, 상세 ID, 언어별 쿼리 키 관리. entities의 API 커스텀 훅 제공」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | Controller | 롯데호텔_경험정리 16행 「백엔드 개발자에게 Controller, Service, DTO 개념과 비교하는 가이드 제공. model의 순수 JavaScript 작성 기준과 배럴 파일 제한 적용」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | Service | 롯데호텔_경험정리 16행 「백엔드 개발자에게 Controller, Service, DTO 개념과 비교하는 가이드 제공. model의 순수 JavaScript 작성 기준과 배럴 파일 제한 적용」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | DTO | 롯데호텔_경험정리 16행 「백엔드 개발자에게 Controller, Service, DTO 개념과 비교하는 가이드 제공. model의 순수 JavaScript 작성 기준과 배럴 파일 제한 적용」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 순수 JavaScript | 롯데호텔_경험정리 16행 「백엔드 개발자에게 Controller, Service, DTO 개념과 비교하는 가이드 제공. model의 순수 JavaScript 작성 기준과 배럴 파일 제한 적용」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 배럴 파일 제한 | 롯데호텔_경험정리 16행 「백엔드 개발자에게 Controller, Service, DTO 개념과 비교하는 가이드 제공. model의 순수 JavaScript 작성 기준과 배럴 파일 제한 적용」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 버튼 | 롯데호텔_경험정리 17행 「버튼, 아코디언, 모달 등 공통 컴포넌트와 반응형 헤더, 푸터, GNB, 플로팅 영역, 앱 NavBar, 공통 필터 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 아코디언 | 롯데호텔_경험정리 17행 「버튼, 아코디언, 모달 등 공통 컴포넌트와 반응형 헤더, 푸터, GNB, 플로팅 영역, 앱 NavBar, 공통 필터 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 모달 | 롯데호텔_경험정리 17행 「버튼, 아코디언, 모달 등 공통 컴포넌트와 반응형 헤더, 푸터, GNB, 플로팅 영역, 앱 NavBar, 공통 필터 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 헤더 | 롯데호텔_경험정리 17행 「버튼, 아코디언, 모달 등 공통 컴포넌트와 반응형 헤더, 푸터, GNB, 플로팅 영역, 앱 NavBar, 공통 필터 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 푸터 | 롯데호텔_경험정리 17행 「버튼, 아코디언, 모달 등 공통 컴포넌트와 반응형 헤더, 푸터, GNB, 플로팅 영역, 앱 NavBar, 공통 필터 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | GNB | 롯데호텔_경험정리 17행 「버튼, 아코디언, 모달 등 공통 컴포넌트와 반응형 헤더, 푸터, GNB, 플로팅 영역, 앱 NavBar, 공통 필터 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | NavBar | 롯데호텔_경험정리 17행 「버튼, 아코디언, 모달 등 공통 컴포넌트와 반응형 헤더, 푸터, GNB, 플로팅 영역, 앱 NavBar, 공통 필터 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 공통 필터 | 롯데호텔_경험정리 17행 「버튼, 아코디언, 모달 등 공통 컴포넌트와 반응형 헤더, 푸터, GNB, 플로팅 영역, 앱 NavBar, 공통 필터 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | Vanilla JS | 롯데호텔_경험정리 17행 「퍼블리셔와 협업하고 스크립터의 Vanilla JS 및 GSAP 애니메이션을 React 컴포넌트에 통합」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | GSAP | 롯데호텔_경험정리 17행 「퍼블리셔와 협업하고 스크립터의 Vanilla JS 및 GSAP 애니메이션을 React 컴포넌트에 통합」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 퍼블리셔 협업 | 롯데호텔_경험정리 17행 「퍼블리셔와 협업하고 스크립터의 Vanilla JS 및 GSAP 애니메이션을 React 컴포넌트에 통합」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | Controls | 롯데호텔_경험정리 18행 「Storybook에 props Controls, 적용 코드 스니펫, 지연과 오류 및 빈 데이터 상태의 story 제공」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 코드 스니펫 | 롯데호텔_경험정리 18행 「Storybook에 props Controls, 적용 코드 스니펫, 지연과 오류 및 빈 데이터 상태의 story 제공」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 지연·오류·빈 데이터 | 롯데호텔_경험정리 18행 「Storybook에 props Controls, 적용 코드 스니펫, 지연과 오류 및 빈 데이터 상태의 story 제공」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 신규 화면 가이드 | 롯데호텔_경험정리 18행 「코딩 컨벤션과 신규 화면 가이드 작성」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 교육 자료 | 롯데호텔_경험정리 18행 「React, TypeScript, Zustand, TanStack Query 교육 자료 제작」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | Playwright (향후) | 롯데호텔_경험정리 18행 「Playwright E2E와 시각 회귀 테스트 자동화는 향후 계획」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | Vite | 롯데호텔_경험정리 19행 「Vite 개발 서버와 빌드 스크립트, 환경 변수, Axios HTTP 클라이언트와 인터셉터, API 모킹 환경 구성」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | Axios | 롯데호텔_경험정리 19행 「Vite 개발 서버와 빌드 스크립트, 환경 변수, Axios HTTP 클라이언트와 인터셉터, API 모킹 환경 구성」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 인터셉터 | 롯데호텔_경험정리 19행 「Vite 개발 서버와 빌드 스크립트, 환경 변수, Axios HTTP 클라이언트와 인터셉터, API 모킹 환경 구성」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | API 모킹 | 롯데호텔_경험정리 19행 「Vite 개발 서버와 빌드 스크립트, 환경 변수, Axios HTTP 클라이언트와 인터셉터, API 모킹 환경 구성」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | MSW (향후) | 롯데호텔_경험정리 19행 「MSW는 향후 계획이므로 도입 완료로 기록하지 않음」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 미리보기 모드 API 전환 | 롯데호텔_경험정리 20행 「Axios 인터셉터에서 미리보기 모드에 따라 API 엔드포인트 전환」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | JavaScript 스키마 함수 | 롯데호텔_경험정리 21행 「앱과 웹뷰 간 브릿지 인터페이스와 JavaScript 스키마 함수, 앱 NavBar와 모바일 UI 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | Android 뒤로 가기 | 롯데호텔_경험정리 21행 「Android 단말 뒤로 가기에서 열린 모달을 닫도록 처리」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 앱 개발자 조율 | 롯데호텔_경험정리 21행 「앱 개발자와 연계 규격 조율」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 회원정보 동기화 | 롯데호텔_경험정리 22행 「브라우저 탭 간 회원정보 공유, 중복 회원 화면 이동 시 로그아웃, 화면 전환 시 세션 검증과 만료시간 갱신, 만료 알림 모달, 앱 리프레시 토큰 기반 자동 로그인 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 세션 검증 | 롯데호텔_경험정리 22행 「브라우저 탭 간 회원정보 공유, 중복 회원 화면 이동 시 로그아웃, 화면 전환 시 세션 검증과 만료시간 갱신, 만료 알림 모달, 앱 리프레시 토큰 기반 자동 로그인 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 만료시간 갱신 | 롯데호텔_경험정리 22행 「브라우저 탭 간 회원정보 공유, 중복 회원 화면 이동 시 로그아웃, 화면 전환 시 세션 검증과 만료시간 갱신, 만료 알림 모달, 앱 리프레시 토큰 기반 자동 로그인 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 만료 알림 | 롯데호텔_경험정리 22행 「브라우저 탭 간 회원정보 공유, 중복 회원 화면 이동 시 로그아웃, 화면 전환 시 세션 검증과 만료시간 갱신, 만료 알림 모달, 앱 리프레시 토큰 기반 자동 로그인 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 리프레시 토큰 | 롯데호텔_경험정리 22행 「브라우저 탭 간 회원정보 공유, 중복 회원 화면 이동 시 로그아웃, 화면 전환 시 세션 검증과 만료시간 갱신, 만료 알림 모달, 앱 리프레시 토큰 기반 자동 로그인 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | HOC | 롯데호텔_경험정리 22행 「로그인 필요 화면에 HOC 적용」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | i18n | 롯데호텔_경험정리 23행 「i18n 다국어 체계, moment 기반 날짜 표시, 환율 계산 모듈, 암복호화 유틸리티, SNS 공유 기능 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | moment | 롯데호텔_경험정리 23행 「i18n 다국어 체계, moment 기반 날짜 표시, 환율 계산 모듈, 암복호화 유틸리티, SNS 공유 기능 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 환율 계산 | 롯데호텔_경험정리 23행 「i18n 다국어 체계, moment 기반 날짜 표시, 환율 계산 모듈, 암복호화 유틸리티, SNS 공유 기능 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 암복호화 | 롯데호텔_경험정리 23행 「i18n 다국어 체계, moment 기반 날짜 표시, 환율 계산 모듈, 암복호화 유틸리티, SNS 공유 기능 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | SNS 공유 | 롯데호텔_경험정리 23행 「i18n 다국어 체계, moment 기반 날짜 표시, 환율 계산 모듈, 암복호화 유틸리티, SNS 공유 기능 구현」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 넷퍼넬 | 롯데호텔_경험정리 24행 「넷퍼넬, Facebook Pixel, 버즈빌 등 외부 인터페이스 개발과 관리. SNS 콘텐츠 연동. CMS, SEO, 예약, 광고 관련 협력사와 기술 협의」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | Facebook Pixel | 롯데호텔_경험정리 24행 「넷퍼넬, Facebook Pixel, 버즈빌 등 외부 인터페이스 개발과 관리. SNS 콘텐츠 연동. CMS, SEO, 예약, 광고 관련 협력사와 기술 협의」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 버즈빌 | 롯데호텔_경험정리 24행 「넷퍼넬, Facebook Pixel, 버즈빌 등 외부 인터페이스 개발과 관리. SNS 콘텐츠 연동. CMS, SEO, 예약, 광고 관련 협력사와 기술 협의」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | SNS 콘텐츠 | 롯데호텔_경험정리 24행 「넷퍼넬, Facebook Pixel, 버즈빌 등 외부 인터페이스 개발과 관리. SNS 콘텐츠 연동. CMS, SEO, 예약, 광고 관련 협력사와 기술 협의」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 협력사 기술 협의 | 롯데호텔_경험정리 24행 「CMS, SEO, 예약, 광고 관련 협력사와 기술 협의」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | Pay2.0의 업무·공통 코드 혼재 | 롯데호텔_경험정리 28행 「Pay2.0에서 업무 코드와 공통 코드가 섞이고, Common과 layout 등에 공통 요소가 분산된 구조를 경험」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | 파일 탐색 | 롯데호텔_경험정리 29행 「공통 코드와 설정, 업무 데이터와 UI, 사용자 기능을 역할과 추상화 수준에 따라 나누고 도메인별 슬라이스와 세그먼트로 관련 파일을 모음」 | 일치 | 유지 |
| lotte-hotel-renewal.mdx | 본문·기술/역할 | entities 모듈 재사용 | 롯데호텔_경험정리 29행 「다른 개발자가 작성한 entities 모듈도 가져다 사용」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | 이포넷 | 이포넷_경험정리 2행 「프론트엔드 아키텍처와 개발 환경」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | Express.js | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | React | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | Spring Boot | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | 프론트엔드 구조 설계 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | 화면 개발 지원 | 이포넷_경험정리 2행 「React, TypeScript, Vite 기반으로 화면 개발 지원」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | 한국어 | 이포넷_경험정리 3행 「한국어, 영어, 중국어 페이지에서 같은 레이아웃을 각각 관리하던 구조를 공통 React 컴포넌트와 언어별 Properties 파일로 분리」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | 영어 | 이포넷_경험정리 3행 「한국어, 영어, 중국어 페이지에서 같은 레이아웃을 각각 관리하던 구조를 공통 React 컴포넌트와 언어별 Properties 파일로 분리」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | 중국어 | 이포넷_경험정리 3행 「한국어, 영어, 중국어 페이지에서 같은 레이아웃을 각각 관리하던 구조를 공통 React 컴포넌트와 언어별 Properties 파일로 분리」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | 공통 React 컴포넌트 | 이포넷_경험정리 3행 「한국어, 영어, 중국어 페이지에서 같은 레이아웃을 각각 관리하던 구조를 공통 React 컴포넌트와 언어별 Properties 파일로 분리」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | Properties | 이포넷_경험정리 3행 「한국어, 영어, 중국어 페이지에서 같은 레이아웃을 각각 관리하던 구조를 공통 React 컴포넌트와 언어별 Properties 파일로 분리」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | 공통 UI 수정 위치 통합 | 이포넷_경험정리 3행 「공통 UI 변경을 한 곳에 반영하고 새 언어는 HTML 복제 없이 리소스 파일로 추가」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | 리소스 파일로 언어 추가 | 이포넷_경험정리 3행 「공통 UI 변경을 한 곳에 반영하고 새 언어는 HTML 복제 없이 리소스 파일로 추가」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | 번역 수정 후 재빌드·배포 | 이포넷_경험정리 3행 「번역 수정 시에는 재빌드와 배포 필요」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | 공통 컴포넌트 라이브러리 | 이포넷_경험정리 4행 「재사용 가능한 공통 컴포넌트 라이브러리 개발. 헤더와 푸터 등 공통 영역을 담당하고 스와이퍼와 툴팁 애니메이션 구현」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | 헤더 | 이포넷_경험정리 4행 「재사용 가능한 공통 컴포넌트 라이브러리 개발. 헤더와 푸터 등 공통 영역을 담당하고 스와이퍼와 툴팁 애니메이션 구현」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | 푸터 | 이포넷_경험정리 4행 「재사용 가능한 공통 컴포넌트 라이브러리 개발. 헤더와 푸터 등 공통 영역을 담당하고 스와이퍼와 툴팁 애니메이션 구현」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | 스와이퍼 | 이포넷_경험정리 4행 「재사용 가능한 공통 컴포넌트 라이브러리 개발. 헤더와 푸터 등 공통 영역을 담당하고 스와이퍼와 툴팁 애니메이션 구현」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | 툴팁 | 이포넷_경험정리 4행 「재사용 가능한 공통 컴포넌트 라이브러리 개발. 헤더와 푸터 등 공통 영역을 담당하고 스와이퍼와 툴팁 애니메이션 구현」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | Maven 통합 빌드 | 이포넷_경험정리 5행 「Maven으로 프론트엔드와 Spring Boot 백엔드의 통합 빌드를 설정하고 GitLab CI/CD 자동 배포 환경 구축」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | GitLab CI/CD 자동 배포 | 이포넷_경험정리 5행 「Maven으로 프론트엔드와 Spring Boot 백엔드의 통합 빌드를 설정하고 GitLab CI/CD 자동 배포 환경 구축」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | SEO | 이포넷_경험정리 6행 「다국어 홈페이지의 SEO 작업 담당」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | 언어별 URL | 이포넷_경험정리 6행 「포트폴리오에 언어별 URL, lang 속성과 메타 태그 처리를 보완 과제로 기록. 검색 노출 개선 수치는 미확인」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | lang 속성 | 이포넷_경험정리 6행 「포트폴리오에 언어별 URL, lang 속성과 메타 태그 처리를 보완 과제로 기록. 검색 노출 개선 수치는 미확인」 | 일치 | 유지 |
| e4net-homepage-renewal.mdx | 본문·기술/역할 | 메타 태그 보완 과제 | 이포넷_경험정리 6행 「포트폴리오에 언어별 URL, lang 속성과 메타 태그 처리를 보완 과제로 기록」 | 일치 | 유지 |
| sectanine-pay2.mdx | 본문·기술/역할 | SPC | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」 | 일치 | 유지 |
| sectanine-pay2.mdx | 본문·기술/역할 | 관리자 페이지 | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」 | 일치 | 유지 |
| sectanine-pay2.mdx | 본문·기술/역할 | 웹뷰 | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」 | 일치 | 유지 |
| sectanine-pay2.mdx | 본문·기술/역할 | MDI | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」 | 일치 | 유지 |
| worth-it-auction.mdx | 본문·기술/역할 | 휴대폰 입찰 | 사이드프로젝트_경험정리 2행 「참가자는 각자 휴대폰, 현장 대형 TV 활용; 관리자 운영은 노트북」 | 일치 | 유지 |
| worth-it-auction.mdx | 본문·기술/역할 | 현장 TV | 사이드프로젝트_경험정리 2행 「참가자는 각자 휴대폰, 현장 대형 TV 활용; 관리자 운영은 노트북」 | 일치 | 유지 |
| worth-it-auction.mdx | 본문·기술/역할 | 운영자 노트북 | 사이드프로젝트_경험정리 2행 「참가자는 각자 휴대폰, 현장 대형 TV 활용; 관리자 운영은 노트북」 | 일치 | 유지 |
| worth-it-auction.mdx | 본문·기술/역할 | AI와 기획·아키텍처·스택 결정 | 사이드프로젝트_경험정리 2행 「사용자: 기획·아키텍처·기술 스택을 AI와 대화하며 결정」 | 일치 | 유지 |
| worth-it-auction.mdx | 본문·기술/역할 | 구현 대부분 바이브 코딩 | 사이드프로젝트_경험정리 2행 「구현 대부분은 바이브 코딩」 | 일치 | 유지 |
| worth-it-auction.mdx | 본문·기술/역할 | App Router | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| worth-it-auction.mdx | 본문·기술/역할 | Supabase Auth | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| worth-it-auction.mdx | 본문·기술/역할 | Supabase Realtime | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| worth-it-auction.mdx | 본문·기술/역할 | Supabase RPC | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| worth-it-auction.mdx | 본문·기술/역할 | 낙관적 UI 설계 | 사이드프로젝트_경험정리 2행 「낙관적 UI 및 동시 입찰 처리 의도 기재」 | 일치 | 유지 |
| worth-it-auction.mdx | 본문·기술/역할 | 동시 입찰 처리 의도 | 사이드프로젝트_경험정리 2행 「낙관적 UI 및 동시 입찰 처리 의도 기재」 | 일치 | 유지 |
| worth-it-auction.mdx | 본문·기술/역할 | 약 150~200명 (사용자 진술) | 사이드프로젝트_경험정리 2행 「실제 행사에서 약150~200명 이용(사용자 진술, 2026-11-05)」 | 일치 | 유지 |
| glimpse-of-epiphany.mdx | 본문·기술/역할 | 참가자·프로젝터·운영자 앱 | 사이드프로젝트_경험정리 3행 「참가자·프로젝터·운영자 3앱 모노레포」 | 일치 | 유지 |
| glimpse-of-epiphany.mdx | 본문·기술/역할 | 휴대폰 사진 업로드 | 사이드프로젝트_경험정리 3행 「각자 휴대폰으로 사진 업로드, 프로젝터에 사진 표시, 관리자는 노트북 사용」 | 일치 | 유지 |
| glimpse-of-epiphany.mdx | 본문·기술/역할 | 운영자 노트북 | 사이드프로젝트_경험정리 3행 「참가자·프로젝터·운영자 3앱 모노레포」 | 일치 | 유지 |
| glimpse-of-epiphany.mdx | 본문·기술/역할 | API 공유 | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| glimpse-of-epiphany.mdx | 본문·기술/역할 | 환경설정 공유 | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| glimpse-of-epiphany.mdx | 본문·기술/역할 | AI와 기획·구조·스택 논의 | 사이드프로젝트_경험정리 3행 「사용자: 기획·아키텍처·스택을 AI와 논의해 결정, 구현 대부분은 바이브 코딩」 | 일치 | 유지 |
| glimpse-of-epiphany.mdx | 본문·기술/역할 | 구현 대부분 바이브 코딩 | 사이드프로젝트_경험정리 3행 「사용자: 기획·아키텍처·스택을 AI와 논의해 결정, 구현 대부분은 바이브 코딩」 | 일치 | 유지 |
| glimpse-of-epiphany.mdx | 본문·기술/역할 | Figma MCP | 사이드프로젝트_경험정리 3행 「Figma MCP로 UI 기본 틀 구성 후 레이아웃·컴포넌트 CSS 직접 작업」 | 일치 | 유지 |
| glimpse-of-epiphany.mdx | 본문·기술/역할 | 레이아웃·컴포넌트 CSS 직접 작업 | 사이드프로젝트_경험정리 3행 「Figma MCP로 UI 기본 틀 구성 후 레이아웃·컴포넌트 CSS 직접 작업」 | 일치 | 유지 |
| glimpse-of-epiphany.mdx | 본문·기술/역할 | Storybook 수동 검증 | 사이드프로젝트_경험정리 3행 「Storybook은 수동 UI 검증이며 자동 테스트 미작성」 | 일치 | 유지 |
| glimpse-of-epiphany.mdx | 본문·기술/역할 | 자동 테스트 미작성 | 사이드프로젝트_경험정리 3행 「Storybook은 수동 UI 검증이며 자동 테스트 미작성」 | 일치 | 유지 |
| glimpse-of-epiphany.mdx | 본문·기술/역할 | 약 150~200명 (사용자 진술) | 사이드프로젝트_경험정리 3행 「실제 행사에서 약150~200명 이용(사용자 진술, 2026-11-05)」 | 일치 | 유지 |
| glimpse-of-epiphany.mdx | 본문·기술/역할 | iOS 카카오톡 | 사이드프로젝트_경험정리 4행 「검증 기기·OS 버전, 정량 실패율 미확인」 | 일치 | 유지 |
| glimpse-of-epiphany.mdx | 본문·기술/역할 | Claude에 증상과 로그 전달 | 사이드프로젝트_경험정리 4행 「본인 또는 지인이 실기기 테스트로 업로드 실패 발견 → 본인이 증상·로그를 Claude에 전달 → Claude가 원인 분석 및 코드 수정 → 본인이 다시 업로드하여 동작 확인」 | 일치 | 유지 |
| glimpse-of-epiphany.mdx | 본문·기술/역할 | Claude가 인코딩 처리 수정 | 사이드프로젝트_경험정리 4행 「본인 또는 지인이 실기기 테스트로 업로드 실패 발견 → 본인이 증상·로그를 Claude에 전달 → Claude가 원인 분석 및 코드 수정 → 본인이 다시 업로드하여 동작 확인」 | 일치 | 유지 |
| glimpse-of-epiphany.mdx | 본문·기술/역할 | 타입·크기 검증 | 사이드프로젝트_경험정리 4행 「인코딩 지원 감지·JPEG 폴백·결과 타입/크기 검증·해상도 축소 재시도·버킷 JPEG 허용으로 변경」 | 일치 | 유지 |
| glimpse-of-epiphany.mdx | 본문·기술/역할 | 본인이 재업로드 확인 | 사이드프로젝트_경험정리 4행 「행사 전 실기기 테스트에서 업로드 실패를 발견하고 수정 후 재업로드 검증 수행(사용자 확인, 2026-11-06)」 | 일치 | 유지 |
| sectanine-pay2.mdx | 본문·기술/역할 | Pay2.0 | 롯데호텔_경험정리 28행 「Pay2.0에서 업무 코드와 공통 코드가 섞이고, Common과 layout 등에 공통 요소가 분산된 구조를 경험」 | 일치 | 유지 |
| sectanine-pay2.mdx | 본문·기술/역할 | Common | 롯데호텔_경험정리 28행 「Pay2.0에서 업무 코드와 공통 코드가 섞이고, Common과 layout 등에 공통 요소가 분산된 구조를 경험」 | 일치 | 유지 |
| sectanine-pay2.mdx | 본문·기술/역할 | layout | 롯데호텔_경험정리 28행 「Pay2.0에서 업무 코드와 공통 코드가 섞이고, Common과 layout 등에 공통 요소가 분산된 구조를 경험」 | 일치 | 유지 |
| sectanine-pay2.mdx | 본문·기술/역할 | Util | 롯데호텔_경험정리 28행 「Util과 hook에도 공통 여부가 다른 코드가 함께 있었으며 디렉터리 깊이가 일정하지 않았음」 | 일치 | 유지 |
| sectanine-pay2.mdx | 본문·기술/역할 | hook | 롯데호텔_경험정리 28행 「Util과 hook에도 공통 여부가 다른 코드가 함께 있었으며 디렉터리 깊이가 일정하지 않았음」 | 일치 | 유지 |
| sectanine-pay2.mdx | 본문·기술/역할 | 파일 탐색 문제 | 롯데호텔_경험정리 28행 「역할별 폴더와 파일명 정렬 때문에 같은 업무의 파일도 흩어져 기능을 찾으려면 여러 위치를 탐색해야 했음」 | 일치 | 유지 |
| sectanine-pay2.mdx | 본문·기술/역할 | 후속 롯데호텔 FSD 도입 | 롯데호텔_경험정리 28행 「이를 개선하려 롯데호텔에서 FSD 도입」 | 일치 | 유지 |
| sectanine-pay2.mdx | 본문·기술/역할 | 초기 렌더링 문제 회고 | 롯데호텔_경험정리 30행 「Pay2.0 초기 렌더링 성능 문제 경험을 바탕으로 롯데호텔의 모듈 분리가 청크 구성과 트리 셰이킹에도 유리할 것으로 기대」 | 일치 | 유지 |
| HeroSection.tsx | 본문·기술/역할 | 2s → 200ms | 롯데호텔_경험정리 8행 「출처에 전환 시간 2초에서 200ms로 기재」 | 일치 | 유지 |
| HeroSection.tsx | 본문·기술/역할 | 250 → 2,000 pages/hour | 롯데호텔_경험정리 12행 「이력서: 시간당 250페이지에서 2,000페이지」 | 일치 | 유지 |
| HeroSection.tsx | 본문·기술/역할 | Query keys & refresh policies per hotel·language | 롯데호텔_경험정리 15행 「createQueryKeys로 호텔 코드, 상세 ID, 언어별 쿼리 키 관리」 | 일치 | 유지 |
| MyExpertiseSection.tsx | 본문·기술/역할 | Next.js | 우리은행_경험정리 8행 「Next.js: UI, 조회용 훅·인터페이스·API 호출, 로딩·오류 처리, 토스트 및 카드번호 복사 기능 개발」 | 일치 | 유지 |
| MyExpertiseSection.tsx | 본문·기술/역할 | Spring Boot | 우리은행_경험정리 8행 「Spring Boot: Controller·Service 작성 및 세션 사용자 정보 조회」 | 일치 | 유지 |
| MyExpertiseSection.tsx | 본문·기술/역할 | shared React components | 롯데호텔_경험정리 17행 「퍼블리셔와 협업하고 스크립터의 Vanilla JS 및 GSAP 애니메이션을 React 컴포넌트에 통합」 | 일치 | 유지 |
| MyExpertiseSection.tsx | 본문·기술/역할 | preloaded page chunks on link hover | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크를 미리 불러오는 Link 컴포넌트와 usePreload 훅 구현」 | 일치 | 유지 |
| MyExpertiseSection.tsx | 본문·기술/역할 | testing frameworks | 케이뱅크_경험정리 14행 「Vitest 기반 테스트 도입」 | 일치 | 유지 |
| MyExpertiseSection.tsx | 본문·기술/역할 | documentation | 케이뱅크_경험정리 10행 「useMemo·useCallback·React.memo·캐싱 활용 가이드를 Confluence에 정리하고 개발자에게 안내」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | React | 케이뱅크_경험정리 19행 「React」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | TypeScript | 케이뱅크_경험정리 19행 「TypeScript」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | Vite | 케이뱅크_경험정리 19행 「Vite」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | Turborepo | 케이뱅크_경험정리 19행 「Turborepo」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | Zustand | 케이뱅크_경험정리 19행 「Zustand」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | Tanstack Query | 케이뱅크_경험정리 19행 「Tanstack Query」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | Storybook | 케이뱅크_경험정리 19행 「Storybook」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | Vitest | 케이뱅크_경험정리 19행 「Vitest」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | MUI | 케이뱅크_경험정리 19행 「MUI」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | Frontend Core Developer | 롯데호텔_경험정리 6행 「프로젝트 개요와 담당 범위」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | 프론트엔드 아키텍처 설계 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | 공통 UI 및 컴포넌트 | 롯데호텔_경험정리 6행 「아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | 빌드 스크립트 구성 | 케이뱅크_경험정리 15행 「Vite·Turborepo 개발 서버/빌드 스크립트, 환경변수·캐시버스팅, TanStack Query 캐싱, Axios HTTP 클라이언트·인터셉터, RSA 유틸리티, MUI 공통 UI·헤더·사이드바, Plop 컴포넌트/Storybook 생성, 브라우저 탭 간 회원정보 동기화·세션 만료 알림, 마스킹 항목」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | 공통 모듈 및 커스텀훅 | 롯데호텔_경험정리 15행 「entities의 API 커스텀 훅 제공」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | 프론트엔드 성능 최적화 | 롯데호텔_경험정리 8행 「화면 전환 프리로딩」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | 컴포넌트 문서화 | 케이뱅크_경험정리 10행 「Storybook을 활용한 컴포넌트 문서화·가이드 제공」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | 개발 가이드 | 케이뱅크_경험정리 10행 「useMemo·useCallback·React.memo·캐싱 활용 가이드를 Confluence에 정리하고 개발자에게 안내」 | 일치 | 유지 |
| CareerSection.tsx | 본문·기술/역할 | 교육 | 케이뱅크_경험정리 11행 「React·TypeScript를 사용해보지 않았고 모노레포에도 익숙하지 않은 운영 개발자를 대상으로 워밍업·이론 설명·교육·실습을 위한 Confluence 자료 작성 및 가이드」 | 일치 | 유지 |
| ProjectsSection.tsx | 본문·기술/역할 | AI와 기획·설계 | 사이드프로젝트_경험정리 2행 「사용자: 기획·아키텍처·기술 스택을 AI와 대화하며 결정」 | 일치 | 유지 |
| ProjectsSection.tsx | 본문·기술/역할 | 구현 대부분 바이브 코딩 | 사이드프로젝트_경험정리 2행 「구현 대부분은 바이브 코딩」 | 일치 | 유지 |
| ProjectsSection.tsx | 본문·기술/역할 | 레이아웃·컴포넌트 CSS | 사이드프로젝트_경험정리 3행 「Figma MCP로 UI 기본 틀 구성 후 레이아웃·컴포넌트 CSS 직접 작업」 | 일치 | 유지 |
| ProjectsSection.tsx | 본문·기술/역할 | 업로드 검증 | 사이드프로젝트_경험정리 4행 「행사 전 실기기 테스트에서 업로드 실패를 발견하고 수정 후 재업로드 검증 수행(사용자 확인, 2026-11-06)」 | 일치 | 유지 |
| app/layout.tsx | 본문·기술/역할 | Web Frontend Developer | 롯데호텔_경험정리 6행 「프로젝트 개요와 담당 범위」 | 일치 | 유지 |
| app/layout.tsx | 본문·기술/역할 | 롯데호텔 채널시스템 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| app/layout.tsx | 본문·기술/역할 | 케이뱅크 관리자 포털 프론트엔드 공통 개발 | 케이뱅크_경험정리 2행 「2025.12~2026.05」 | 일치 | 유지 |
| projects.ts · woori-samsung-wallet-money.mdx | 카드·상세 metadata.description | 텐페이 해외 QR 결제 연동의 C 계정계 프로그램을 개발하고 오픈 후 안정화를 맡았습니다. 모바일 웹뷰 리뉴얼에서는 카드번호 조회와 FAQ를 개발했습니다. | 우리은행_경험정리 2~6행 · 계정계·안정화와 웹뷰 두 기능 | 일치 | 유지 |
| projects.ts · woori-samsung-wallet-money.mdx | 상세 소개 | 텐페이 해외 QR 결제 연동에서 C 계정계 프로그램을 개발하고 오픈 후 안정화를 맡았습니다. 진행 중인 모바일 웹뷰 리뉴얼에 합류해 카드번호 조회와 FAQ를 담당했습니다. | 우리은행_경험정리 2~6행 · 계정계·안정화와 웹뷰 두 기능 | 일치 | 유지 |
| projects.ts · kbank-admin-portal.mdx | 카드·상세 metadata.description | 여러 업무 도메인을 통합하는 케이뱅크 관리자 포털의 프론트엔드 공통 담당으로 구조와 개발 환경을 설계했습니다. | 케이뱅크_경험정리 2~4·28행 · 공통 담당, 런타임 통합 | 일치 | 유지 |
| projects.ts · kbank-admin-portal.mdx | 상세 소개 | 여러 업무 도메인을 하나의 관리자 포털로 통합하는 프로젝트에서 프론트엔드 공통 담당으로 구조와 개발 환경을 설계했습니다. Turborepo·Module Federation으로 업무 앱과 공유 패키지를 분리하고 런타임에 통합했습니다. | 케이뱅크_경험정리 2~4·28행 · 공통 담당, 런타임 통합 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal.mdx | 카드·상세 metadata.description | 롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당으로 아키텍처, 빌드 환경, 공통 UI·모듈, 앱 브릿지, 가이드와 교육을 맡았습니다. | 롯데호텔_경험정리 6·11행 · 공통 담당, 정적 HTML | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal.mdx | 상세 소개 | 롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당으로 아키텍처, 빌드 환경, 공통 UI·모듈, 앱 브릿지, 가이드와 교육을 맡았습니다. Puppeteer 기반 프리렌더링으로 기존 React·S3 정적 호스팅 환경에서 검색용 HTML을 제공했습니다. | 롯데호텔_경험정리 6·11행 · 공통 담당, 정적 HTML | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal.mdx | 카드·상세 metadata.description | Express.js 기반 홈페이지를 React·Spring Boot로 개편하며 프론트엔드 구조와 개발 환경을 담당했습니다. | 이포넷_경험정리 2~5행 · 개발 환경·다국어·통합 빌드 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal.mdx | 상세 소개 | Express.js 기반 홈페이지를 React·Spring Boot로 개편하며 프론트엔드 구조와 TypeScript·Vite 개발 환경을 담당했습니다. 한국어·영어·중국어 페이지의 중복 레이아웃을 공통 컴포넌트와 언어별 Properties로 분리하고, Maven 통합 빌드와 GitLab CI/CD 자동 배포를 구성했습니다. | 이포넷_경험정리 2~5행 · 개발 환경·다국어·통합 빌드 | 일치 | 유지 |
| projects.ts · sectanine-pay2.mdx | 카드·상세 metadata.description | SPC 관리자 페이지·웹뷰·MDI 개발 경험입니다. 이때의 폴더 구조 회고가 이후 롯데호텔 FSD 도입의 계기가 됐습니다. | 경험 리스트업 12행 · SPC 관리자페이지, 웹뷰, MDI / 롯데호텔_경험정리 28행 · FSD 도입 계기 | 일치 | 유지 |
| projects.ts · sectanine-pay2.mdx | 상세 소개 | SPC 관리자 페이지·웹뷰·MDI 개발 경험입니다. 개인 구현 범위와 기술 스택은 [ ]입니다. | 경험 리스트업 12행 · SPC 관리자페이지, 웹뷰, MDI / 롯데호텔_경험정리 28행 · FSD 도입 계기 | 일치 | 유지 |
| projects.ts · worth-it-auction.mdx | 카드·상세 metadata.description | 오프라인 행사 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황을 보는 사이드프로젝트입니다. 기획·아키텍처·스택은 AI와 함께 결정했고 구현 대부분은 바이브 코딩으로 진행했습니다. | 사이드프로젝트_경험정리 2행 · 모바일 경매, AI와 설계 결정 | 일치 | 유지 |
| projects.ts · worth-it-auction.mdx | 상세 소개 | 오프라인 행사 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황을 보는 사이드프로젝트입니다. 기획·아키텍처·기술 스택을 AI와 대화하며 결정했고, 구현 대부분은 바이브 코딩으로 진행했습니다. | 사이드프로젝트_경험정리 2행 · 모바일 경매, AI와 설계 결정 | 일치 | 유지 |
| projects.ts · glimpse-of-epiphany.mdx | 카드·상세 metadata.description | 행사 참가자가 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리하는 사이드프로젝트입니다. 설계는 AI와 논의했고, 레이아웃·컴포넌트 CSS와 업로드 오류 검증은 직접 했습니다. | 사이드프로젝트_경험정리 3~4행 · 사진 행사, CSS 직접 작업·실기기 검증 | 일치 | 유지 |
| projects.ts · glimpse-of-epiphany.mdx | 상세 소개 | 행사 참가자가 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리하는 사이드프로젝트입니다. 기획·구조·스택을 AI와 논의했고 구현 대부분은 바이브 코딩입니다. Figma MCP로 기본 틀을 잡은 뒤 레이아웃·컴포넌트 CSS는 직접 작업했습니다. | 사이드프로젝트_경험정리 3~4행 · 사진 행사, CSS 직접 작업·실기기 검증 | 일치 | 유지 |
| app/layout.tsx | 소개 | 기술과 협업으로 가치를 창출 | 케이뱅크_경험정리 2행, 롯데호텔_경험정리 6행 · 공통 담당 | 근거 없음 | 두 프로젝트의 공통 개발 역할로 교체 |
| HeroSection.tsx | 성과 귀속 | Page transition | 롯데호텔_경험정리 8·12행 · 출처 기재값 | 누락 | Lotte Hotel · Reported 추가 |
| MyExpertiseSection.tsx | 연수 | over 3 years of React experience | 케이뱅크_경험정리 19행 · React, 총 연수 미기재 | 근거 없음 | 롯데호텔 공통 React UI와 청크 프리로딩으로 교체 |
| MyExpertiseSection.tsx | 역할 | architect holistic systems | 우리은행_경험정리 8행 · 조회 화면과 세션 조회 | 왜곡 | Next.js 조회 화면과 Spring Boot 연계로 한정 |
| CareerSection.tsx | 고용회사 | (주)이포넷 | 경험 리스트업 13행 · 고용 이력 공란 | 근거 없음 | 참여 프로젝트 · 롯데호텔 채널시스템 / 케이뱅크 관리자 포털 |
| CareerSection.tsx | 업무 | 애플리케이션 빌드/배포 | 케이뱅크_경험정리 15·28행 · 빌드 스크립트, 앱별 배포 미실현 | 왜곡 | 개발 환경 및 빌드 스크립트 구성 |
| ProjectsSection.tsx | 행사별 기여 | 각 상세 페이지에 직접 수행한 UI 작업과 검증 범위 | 사이드프로젝트_경험정리 2~4행 · 경매 설계 결정, 사진 CSS·재검증 | 왜곡 | 경매 설계와 사진 프로젝트의 CSS·업로드 검증을 구분 |
| kbank-admin-portal.mdx | AI 지원 대상 | 구현과 디버깅은 직접 | 케이뱅크_경험정리 16·25행 · MDI 구현·디버깅과 마스킹 문서화 | 누락 | MDI 구현과 디버깅은 직접 |
| kbank-admin-portal.mdx | 인프라·구조도 | 자동화 환경을 구성 / 싱글톤 / 개별 패키지·예시 경로 | 케이뱅크_경험정리 3~9·26~28행 · 기존 환경 활용 판단, host·remote·공유 패키지 | 왜곡 | 기존 환경을 활용할 수 있다고 판단 / 업무 앱·공유 패키지와 탭 내부 라우팅 |
| lotte-hotel-renewal.mdx | 라우트 수·깊이 | 수백 개 / 1~4단계 | 롯데호텔_경험정리 7~8행 · 라우트 수 미확인, 재귀 탐색 | 근거 없음 | IA 기반 조직과 재귀 탐색 |
| lotte-hotel-renewal.mdx | 최적화 결과 | 화이트 페이지 해소 / 서비스 중단 없이 / 휴먼 에러 감소 | 롯데호텔_경험정리 8·10·15행 · 전환 시간, 새로고침, 쿼리 키 | 왜곡 | 적용 화면의 전환 시간 / 청크 로드 실패 시 새로고침 / 쿼리 키 관리 |
| lotte-hotel-renewal.mdx | 세부 구현 | EKS 전환 / .first-txt01 / CDN 접근 권한 / SWR 비교 / staleTime: Infinity | 롯데호텔_경험정리 11·14~15행 · S3 제약, 화면 텍스트 우선순위, 갱신 특성별 정책 | 근거 없음 | 기존 인프라와 확인된 경로 분기·갱신 정책으로 한정 |
| e4net-homepage-renewal.mdx | 성과·보완 | 유지보수 비용 대폭 절감 / 즉시 적용 / CDN·Next.js 전환 계획 | 이포넷_경험정리 3·6행 · 공통 UI 변경 한 곳, 재빌드·배포 필요 | 왜곡 | 공통 UI 수정 위치 통합 / 리소스 파일 추가 / 언어별 URL·메타 태그 보완 |
| worth-it-auction.mdx | 행사명 | 삶으로 쓰는 예배 전 | 사이드프로젝트_경험정리 2행 · 모바일 실시간 경매 | 근거 없음 | 실시간 경매 시스템 |
| worth-it-auction.mdx | 구현·동시성 | place_bid·Row-level Lock / 1:N 테이블 관계 / 고정 경로 | 사이드프로젝트_경험정리 2행 · README의 낙관적 UI 및 동시 입찰 처리 의도 | 근거 없음 | Supabase RPC 설계 의도와 운영 흐름 |
| worth-it-auction.mdx | 입찰·UI 세부 표기 | 1만 원 | 사이드프로젝트_경험정리 2행 · 모바일 실시간 경매와 Auth·Realtime·RPC만 기재 | 근거 없음 | 삭제 |
| worth-it-auction.mdx | 입찰·UI 세부 표기 | +1만 | 사이드프로젝트_경험정리 2행 · 모바일 실시간 경매와 Auth·Realtime·RPC만 기재 | 근거 없음 | 삭제 |
| worth-it-auction.mdx | 입찰·UI 세부 표기 | +5만 | 사이드프로젝트_경험정리 2행 · 모바일 실시간 경매와 Auth·Realtime·RPC만 기재 | 근거 없음 | 삭제 |
| worth-it-auction.mdx | 입찰·UI 세부 표기 | +10만 | 사이드프로젝트_경험정리 2행 · 모바일 실시간 경매와 Auth·Realtime·RPC만 기재 | 근거 없음 | 삭제 |
| worth-it-auction.mdx | 입찰·UI 세부 표기 | 0.4초 | 사이드프로젝트_경험정리 2행 · 모바일 실시간 경매와 Auth·Realtime·RPC만 기재 | 근거 없음 | 삭제 |
| worth-it-auction.mdx | 입찰·UI 세부 표기 | 0.1초 | 사이드프로젝트_경험정리 2행 · 모바일 실시간 경매와 Auth·Realtime·RPC만 기재 | 근거 없음 | 삭제 |
| worth-it-auction.mdx | 입찰·UI 세부 표기 | 1등 | 사이드프로젝트_경험정리 2행 · 모바일 실시간 경매와 Auth·Realtime·RPC만 기재 | 근거 없음 | 삭제 |
| worth-it-auction.mdx | 입찰·UI 세부 표기 | Kakao OAuth | 사이드프로젝트_경험정리 2행 · 모바일 실시간 경매와 Auth·Realtime·RPC만 기재 | 근거 없음 | 삭제 |
| worth-it-auction.mdx | 입찰·UI 세부 표기 | PostgreSQL | 사이드프로젝트_경험정리 2행 · 모바일 실시간 경매와 Auth·Realtime·RPC만 기재 | 근거 없음 | 삭제 |
| worth-it-auction.mdx | 입찰·UI 세부 표기 | WebSocket | 사이드프로젝트_경험정리 2행 · 모바일 실시간 경매와 Auth·Realtime·RPC만 기재 | 근거 없음 | 삭제 |
| worth-it-auction.mdx | 입찰·UI 세부 표기 | Scroll-Snap | 사이드프로젝트_경험정리 2행 · 모바일 실시간 경매와 Auth·Realtime·RPC만 기재 | 근거 없음 | 삭제 |
| worth-it-auction.mdx | 입찰·UI 세부 표기 | Object-Fit | 사이드프로젝트_경험정리 2행 · 모바일 실시간 경매와 Auth·Realtime·RPC만 기재 | 근거 없음 | 삭제 |
| projects.ts · 롯데호텔 | 프로젝트별 기술 귀속 | react-helmet | 롯데호텔_경험정리 14·19행 · 해당 기술의 귀속 미확인 | 근거 없음 | 해당 목록에서 삭제 |
| projects.ts · 롯데호텔 | 프로젝트별 기술 귀속 | SVN | 롯데호텔_경험정리 14·19행 · 해당 기술의 귀속 미확인 | 근거 없음 | 해당 목록에서 삭제 |
| projects.ts · 이포넷 | 프로젝트별 기술 귀속 | Context API | 이포넷_경험정리 2~6행 · 해당 기술의 귀속 미확인 | 근거 없음 | 해당 목록에서 삭제 |
| projects.ts · 이포넷 | 프로젝트별 기술 귀속 | react-helmet | 이포넷_경험정리 2~6행 · 해당 기술의 귀속 미확인 | 근거 없음 | 해당 목록에서 삭제 |
| projects.ts · 이포넷 | 프로젝트별 기술 귀속 | Git | 이포넷_경험정리 2~6행 · 해당 기술의 귀속 미확인 | 근거 없음 | 해당 목록에서 삭제 |
| projects.ts · 경매 | 프로젝트별 기술 귀속 | React | 사이드프로젝트_경험정리 2행 · 해당 기술의 귀속 미확인 | 근거 없음 | 해당 목록에서 삭제 |
| projects.ts · 경매 | 프로젝트별 기술 귀속 | Tailwind CSS | 사이드프로젝트_경험정리 2행 · 해당 기술의 귀속 미확인 | 근거 없음 | 해당 목록에서 삭제 |
| projects.ts · 경매 | 프로젝트별 기술 귀속 | GSAP | 사이드프로젝트_경험정리 2행 · 해당 기술의 귀속 미확인 | 근거 없음 | 해당 목록에서 삭제 |
| CareerSection.tsx | 프로젝트별 기술 귀속 | HTML/CSS | 케이뱅크_경험정리 19행, 롯데호텔_경험정리 17~19행 · 해당 기술의 귀속 미확인 | 근거 없음 | 해당 목록에서 삭제 |
| CareerSection.tsx | 프로젝트별 기술 귀속 | Git | 케이뱅크_경험정리 19행, 롯데호텔_경험정리 17~19행 · 해당 기술의 귀속 미확인 | 근거 없음 | 해당 목록에서 삭제 |
| CareerSection.tsx | 프로젝트별 기술 귀속 | Figma | 케이뱅크_경험정리 19행, 롯데호텔_경험정리 17~19행 · 해당 기술의 귀속 미확인 | 근거 없음 | 해당 목록에서 삭제 |
| projects.ts · 케이뱅크 | 기술 태그 | Gitlab CI/CD | 케이뱅크_경험정리 19행 · GitLab | 왜곡 | GitLab |
| 우리은행 | 웹뷰 오픈일 | [ ] 또는 미기재 | 우리은행_경험정리 2·4·7·11행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 우리은행 | 개선 후 TBT | [ ] 또는 미기재 | 우리은행_경험정리 2·4·7·11행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 우리은행 | 업무 메신저 제품명 | [ ] 또는 미기재 | 우리은행_경험정리 2·4·7·11행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 우리은행 | FAQ 공통 훅 근본 원인 | [ ] 또는 미기재 | 우리은행_경험정리 2·4·7·11행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 케이뱅크 | 교육 전후 소요 시간 | [ ] 또는 미기재 | 케이뱅크_경험정리 2·3·9·11·18행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 케이뱅크 | 빌드 시간 변화 | [ ] 또는 미기재 | 케이뱅크_경험정리 2·3·9·11·18행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 케이뱅크 | 참여 인원(6명·미확인) | [ ] 또는 미기재 | 케이뱅크_경험정리 2·3·9·11·18행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 케이뱅크 | 열린 탭 상한(20개·30개) | [ ] 또는 미기재 | 케이뱅크_경험정리 2·3·9·11·18행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 롯데호텔 | 전환 시간 측정 환경 | [ ] 또는 미기재 | 롯데호텔_경험정리 6·8~9·12·15·18·30행, 경험 리스트업 19~23행, 3C 4P 2~68행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 롯데호텔 | 전환 배수(9배·10배) | [ ] 또는 미기재 | 롯데호텔_경험정리 6·8~9·12·15·18·30행, 경험 리스트업 19~23행, 3C 4P 2~68행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 롯데호텔 | 중복 호출 감소율(80%·약 6분의 1) | [ ] 또는 미기재 | 롯데호텔_경험정리 6·8~9·12·15·18·30행, 경험 리스트업 19~23행, 3C 4P 2~68행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 롯데호텔 | 프리렌더링 총 대상(9,000·10,000) | [ ] 또는 미기재 | 롯데호텔_경험정리 6·8~9·12·15·18·30행, 경험 리스트업 19~23행, 3C 4P 2~68행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 롯데호텔 | 온보딩·첫 PR 단축률(60%·75%) | [ ] 또는 미기재 | 롯데호텔_경험정리 6·8~9·12·15·18·30행, 경험 리스트업 19~23행, 3C 4P 2~68행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 롯데호텔 | FCP(2.7초·3초) | [ ] 또는 미기재 | 롯데호텔_경험정리 6·8~9·12·15·18·30행, 경험 리스트업 19~23행, 3C 4P 2~68행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 롯데호텔 | 체인 규모(30·36개) | [ ] 또는 미기재 | 롯데호텔_경험정리 6·8~9·12·15·18·30행, 경험 리스트업 19~23행, 3C 4P 2~68행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 롯데호텔 | 개인 기여도(45%) | [ ] 또는 미기재 | 롯데호텔_경험정리 6·8~9·12·15·18·30행, 경험 리스트업 19~23행, 3C 4P 2~68행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 이포넷 | SEO 후 검색 노출 변화 | [ ] 또는 미기재 | 이포넷_경험정리 6행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| Pay2.0 | 정확한 회사명 | [ ] 또는 미기재 | 경험 리스트업 12행, 롯데호텔_경험정리 28~30행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| Pay2.0 | 참여 기간 | [ ] 또는 미기재 | 경험 리스트업 12행, 롯데호텔_경험정리 28~30행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| Pay2.0 | 개인 구현 범위 | [ ] 또는 미기재 | 경험 리스트업 12행, 롯데호텔_경험정리 28~30행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| Pay2.0 | 기술 스택 | [ ] 또는 미기재 | 경험 리스트업 12행, 롯데호텔_경험정리 28~30행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| Pay2.0 | 개선 수치 | [ ] 또는 미기재 | 경험 리스트업 12행, 롯데호텔_경험정리 28~30행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 실시간 경매 | 개발 기간 | [ ] 또는 미기재 | 사이드프로젝트_경험정리 2행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 실시간 경매 | 최대 동시 접속자 수 | [ ] 또는 미기재 | 사이드프로젝트_경험정리 2행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| 실시간 경매 | 초당 요청 수 | [ ] 또는 미기재 | 사이드프로젝트_경험정리 2행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| glimpse-of-epiphany | 개발 기간 | [ ] 또는 미기재 | 사이드프로젝트_경험정리 3~8행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| glimpse-of-epiphany | 동시 접속자 수 | [ ] 또는 미기재 | 사이드프로젝트_경험정리 3~8행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| glimpse-of-epiphany | 업로드 실패율 | [ ] 또는 미기재 | 사이드프로젝트_경험정리 3~8행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |
| glimpse-of-epiphany | 작은 화면·Safari·크론 사례 개인 수정 범위 | [ ] 또는 미기재 | 사이드프로젝트_경험정리 3~8행 · 미측정·미확인 또는 기록 불일치 | 보류 | 확정값 게시 보류 |

**미노출**

- admin-typescript-migration.mdx — 미노출
- e4-edu-aos.mdx — 미노출
- e4-edu-ios.mdx — 미노출
- e4-edu-web.mdx — 미노출
- game-matching-site.mdx — 미노출
- ho-eat.mdx — 미노출
- mr-dog-ms-cat.mdx — 미노출

### 고친 항목

- app/layout.tsx: 기술과 협업으로 가치를 창출 → 두 프로젝트의 공통 개발 역할로 교체
- HeroSection.tsx: Page transition → Lotte Hotel · Reported 추가
- MyExpertiseSection.tsx: over 3 years of React experience → 롯데호텔 공통 React UI와 청크 프리로딩으로 교체
- MyExpertiseSection.tsx: architect holistic systems → Next.js 조회 화면과 Spring Boot 연계로 한정
- CareerSection.tsx: (주)이포넷 → 참여 프로젝트 · 롯데호텔 채널시스템 / 케이뱅크 관리자 포털
- CareerSection.tsx: 애플리케이션 빌드/배포 → 개발 환경 및 빌드 스크립트 구성
- ProjectsSection.tsx: 각 상세 페이지에 직접 수행한 UI 작업과 검증 범위 → 경매 설계와 사진 프로젝트의 CSS·업로드 검증을 구분
- kbank-admin-portal.mdx: 구현과 디버깅은 직접 → MDI 구현과 디버깅은 직접
- kbank-admin-portal.mdx: 자동화 환경을 구성 / 싱글톤 / 개별 패키지·예시 경로 → 기존 환경을 활용할 수 있다고 판단 / 업무 앱·공유 패키지와 탭 내부 라우팅
- lotte-hotel-renewal.mdx: 수백 개 / 1~4단계 → IA 기반 조직과 재귀 탐색
- lotte-hotel-renewal.mdx: 화이트 페이지 해소 / 서비스 중단 없이 / 휴먼 에러 감소 → 적용 화면의 전환 시간 / 청크 로드 실패 시 새로고침 / 쿼리 키 관리
- lotte-hotel-renewal.mdx: EKS 전환 / .first-txt01 / CDN 접근 권한 / SWR 비교 / staleTime: Infinity → 기존 인프라와 확인된 경로 분기·갱신 정책으로 한정
- e4net-homepage-renewal.mdx: 유지보수 비용 대폭 절감 / 즉시 적용 / CDN·Next.js 전환 계획 → 공통 UI 수정 위치 통합 / 리소스 파일 추가 / 언어별 URL·메타 태그 보완
- worth-it-auction.mdx: 삶으로 쓰는 예배 전 → 실시간 경매 시스템
- worth-it-auction.mdx: place_bid·Row-level Lock / 1:N 테이블 관계 / 고정 경로 → Supabase RPC 설계 의도와 운영 흐름
- worth-it-auction.mdx: 1만 원 → 삭제
- worth-it-auction.mdx: +1만 → 삭제
- worth-it-auction.mdx: +5만 → 삭제
- worth-it-auction.mdx: +10만 → 삭제
- worth-it-auction.mdx: 0.4초 → 삭제
- worth-it-auction.mdx: 0.1초 → 삭제
- worth-it-auction.mdx: 1등 → 삭제
- worth-it-auction.mdx: Kakao OAuth → 삭제
- worth-it-auction.mdx: PostgreSQL → 삭제
- worth-it-auction.mdx: WebSocket → 삭제
- worth-it-auction.mdx: Scroll-Snap → 삭제
- worth-it-auction.mdx: Object-Fit → 삭제
- projects.ts · 롯데호텔: react-helmet → 해당 목록에서 삭제
- projects.ts · 롯데호텔: SVN → 해당 목록에서 삭제
- projects.ts · 이포넷: Context API → 해당 목록에서 삭제
- projects.ts · 이포넷: react-helmet → 해당 목록에서 삭제
- projects.ts · 이포넷: Git → 해당 목록에서 삭제
- projects.ts · 경매: React → 해당 목록에서 삭제
- projects.ts · 경매: Tailwind CSS → 해당 목록에서 삭제
- projects.ts · 경매: GSAP → 해당 목록에서 삭제
- CareerSection.tsx: HTML/CSS → 해당 목록에서 삭제
- CareerSection.tsx: Git → 해당 목록에서 삭제
- CareerSection.tsx: Figma → 해당 목록에서 삭제
- projects.ts · 케이뱅크: Gitlab CI/CD → GitLab

### 남은 [ ] / 보류

- 우리은행 — 웹뷰 오픈일 / 개선 후 TBT / 업무 메신저 제품명 / FAQ 공통 훅 근본 원인
- 케이뱅크 — 교육 전후 소요 시간 / 빌드 시간 변화 / 참여 인원(6명·미확인) / 열린 탭 상한(20개·30개)
- 롯데호텔 — 전환 시간 측정 환경 / 전환 배수(9배·10배) / 중복 호출 감소율(80%·약 6분의 1) / 프리렌더링 총 대상(9,000·10,000) / 온보딩·첫 PR 단축률(60%·75%) / FCP(2.7초·3초) / 체인 규모(30·36개) / 개인 기여도(45%)
- 이포넷 — SEO 후 검색 노출 변화
- Pay2.0 — 정확한 회사명 / 참여 기간 / 개인 구현 범위 / 기술 스택 / 개선 수치
- 실시간 경매 — 개발 기간 / 최대 동시 접속자 수 / 초당 요청 수
- glimpse-of-epiphany — 개발 기간 / 동시 접속자 수 / 업로드 실패율 / 작은 화면·Safari·크론 사례 개인 수정 범위

검증 결과 — pnpm build 통과(기존 img 린트 경고 6건), npx tsc --noEmit 통과. 정적 출력의 프로젝트 상세 7개와 게시 목록이 일치했다.

## 3단계 보완 대조 (2026-11-30, 기준 커밋 0913616)

851ec43 이후 원페이지에서 새로 읽히는 문구를 대조했다. 사이트 표기는 수정 전 기준이다. 카드·성과·기술·타임라인은 표시 컴포넌트와 데이터 파일을 함께 적었다. 탐색·접근성 문구는 실제 링크와 표시 조건으로 확인했다.

| 파일 | 항목 | 사이트 표기 | 원본 근거 | 판정 | 조치 |
|---|---|---|---|---|---|
| project-highlights.ts · ProjectOverviewSection.tsx | 사례 링크 | 우리은행 사례 보기 | 우리은행_경험정리 2행 「우리은행 삼성월렛머니 고도화. C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 대상 조직 | 우리은행 | 우리은행_경험정리 2행 「우리은행 삼성월렛머니 고도화. C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 우리은행 · 프로젝트명·상세 title | 우리은행 삼성월렛머니 고도화 | 우리은행_경험정리 2행 「우리은행 삼성월렛머니 고도화. C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 우리은행 · 기간 | 2026.06 – 2026.12.04 (예정, 진행 중) | 우리은행_경험정리 2행 「2026.06~2026.12.04 예정 / 진행 중」·「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 우리은행 · 역할 | 계정계 연동 개발 · 모바일 웹뷰 기능 개발 | 우리은행_경험정리 2행 「2026.06~2026.12.04 예정 / 진행 중」·「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 우리은행 · 기술 태그 | C | 우리은행_경험정리 3행 「전문 필드 매핑·전문 인터페이스 추가/변경, SQL 작성, C 프로그램 개발, 거래파라미터 등록」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 우리은행 · 기술 태그 | SQL | 우리은행_경험정리 3행 「전문 필드 매핑·전문 인터페이스 추가/변경, SQL 작성, C 프로그램 개발, 거래파라미터 등록」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 우리은행 · 기술 태그 | Next.js | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 우리은행 · 기술 태그 | Spring Boot | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 우리은행 · 기술 태그 | JSP | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 우리은행 · 프로젝트명·상세 title | 우리은행 삼성월렛머니 고도화 | 우리은행_경험정리 2행 「우리은행 삼성월렛머니 고도화. C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 우리은행 · 역할 | 계정계 연동 개발 · 모바일 웹뷰 기능 개발 | 우리은행_경험정리 2행 「2026.06~2026.12.04 예정 / 진행 중」·「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 우리은행 · 기간 | 2026.06 – 진행 중(2026.12.04 예정) | 우리은행_경험정리 2행 「2026.06~2026.12.04 예정 / 진행 중」·「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 우리은행 · 수행 내용 | 텐페이 해외 QR 결제 연동의 C 계정계 프로그램 개발, 2026.10.26 오픈 후 안정화 | 우리은행_경험정리 2·3·5행 「텐페이 연동 2026.10.26 오픈」「SQL 작성, C 프로그램 개발」「담당 계정계 프로그램 안정화」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 우리은행 · 수행 내용 | 국내 팀과 텐페이 간 기술 질의응답을 한영 양방향으로 통역 | 우리은행_경험정리 4행 「기술 질의·응답과 합의 과정의 양방향 통번역 담당」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 우리은행 · 수행 내용 | 진행 중인 모바일 웹뷰 리뉴얼에서 카드번호 조회와 FAQ 개발 | 우리은행_경험정리 6·8·11행 「카드번호 조회·자주하는 질문 개발」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 사례 링크 | 케이뱅크 사례 보기 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 대상 조직 | 케이뱅크 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 프로젝트명·상세 title | 케이뱅크 서비스 관리자 포털 구축 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 기간 | 2025.12 – 2026.05 | 케이뱅크_경험정리 2행 「2025.12~2026.05」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 역할 | 프론트엔드 공통 담당 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 기술 태그 | React | 케이뱅크_경험정리 19행 「React」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 기술 태그 | TypeScript | 케이뱅크_경험정리 19행 「TypeScript」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 기술 태그 | Turborepo | 케이뱅크_경험정리 19행 「Turborepo」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 기술 태그 | Module Federation | 케이뱅크_경험정리 19행 「Module Federation」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 기술 태그 | Vite | 케이뱅크_경험정리 19행 「Vite」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 기술 태그 | FSD | 케이뱅크_경험정리 19행 「FSD」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 추가 태그 | +10 / 외 10개 | projects.ts 기술 태그 16개 중 앞 6개 표시 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 케이뱅크 · 프로젝트명·상세 title | 케이뱅크 서비스 관리자 포털 구축 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 케이뱅크 · 역할 | 프론트엔드 공통 담당 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 케이뱅크 · 기간 | 2025.12 – 2026.05 | 케이뱅크_경험정리 2행 「2025.12~2026.05」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 케이뱅크 · 구조 | Turborepo·Module Federation으로 업무 앱과 공유 패키지를 분리하고 런타임에 통합 | 케이뱅크_경험정리 3·26·28행 「공통 packages 분리」「업무별로 나눈 앱을 하나의 포털 레이아웃에서 통합」 | 왜곡 | Turborepo로 업무 앱과 공유 패키지를 분리하고 Module Federation으로 업무 앱을 런타임에 통합 |
| project-highlights.ts · ProjectOverviewSection.tsx | 케이뱅크 · 수행 내용 | MDI 탭 전환 시 기존 화면을 마운트한 채 숨겨 입력값과 조회 상태 유지 | 케이뱅크_경험정리 5행 「열린 화면을 계속 마운트하고 비활성 화면은 CSS display:none으로 숨김」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 케이뱅크 · 수행 내용 | Confluence 가이드·실습으로 운영 개발자 교육, MR에서 구조와 훅 사용을 리뷰하고 승인 | 케이뱅크_경험정리 10~12행 「실습을 위한 Confluence 자료」「MR 코드 리뷰와 승인」「구조 위반 및 … React 훅 오사용」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 사례 링크 | 롯데호텔 사례 보기 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 대상 조직 | 롯데호텔 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 프로젝트명·상세 title | 롯데호텔 채널시스템 리뉴얼 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 기간 | 2024.04 – 2025.05 | 롯데호텔_경험정리 6행 「2024.04.08~2025.05.13 (노션 기재)」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 역할 | 프론트엔드 공통 담당 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 기술 태그 | React | 롯데호텔_경험정리 11행 「기존 React와 S3 정적 호스팅, 일정 제약을 고려해 Puppeteer 기반 정적 HTML 생성 워크플로 구축. 공통 DOM 조건으로 데이터와 렌더링 완료를 기다린 뒤 HTML 생성」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 기술 태그 | TypeScript | 롯데호텔_경험정리 18행 「React, TypeScript, Zustand, TanStack Query 교육 자료 제작」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 기술 태그 | Vite | 롯데호텔_경험정리 19행 「Vite 개발 서버와 빌드 스크립트, 환경 변수, Axios HTTP 클라이언트와 인터셉터, API 모킹 환경 구성」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 기술 태그 | TanStack Query | 롯데호텔_경험정리 15행 「createQueryKeys로 호텔 코드, 상세 ID, 언어별 쿼리 키 관리」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 기술 태그 | Zustand | 롯데호텔_경험정리 18행 「React, TypeScript, Zustand, TanStack Query 교육 자료 제작」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 기술 태그 | Storybook | 롯데호텔_경험정리 18행 「Storybook에 props Controls, 적용 코드 스니펫, 지연과 오류 및 빈 데이터 상태의 story 제공」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 추가 태그 | +4 / 외 4개 | projects.ts 기술 태그 10개 중 앞 6개 표시 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 롯데호텔 · 프로젝트명·상세 title | 롯데호텔 채널시스템 리뉴얼 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 롯데호텔 · 역할 | 프론트엔드 공통 담당 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 롯데호텔 · 기간 | 2024.04 – 2025.05 | 롯데호텔_경험정리 6행 「2024.04.08~2025.05.13 (노션 기재)」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 롯데호텔 · 수행 내용 | Puppeteer 프리렌더링으로 기존 React·S3 정적 호스팅에서 검색용 HTML 제공, 처리량 250→2,000페이지/시간 | 롯데호텔_경험정리 11·12행 「기존 React와 S3 정적 호스팅」「Puppeteer 기반 정적 HTML」「시간당 250페이지에서 2,000페이지」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 롯데호텔 · 수행 내용 | 링크 호버 시 청크를 미리 불러와 적용 화면 전환 2s→200ms(측정 환경 [ ]) | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크」「2초에서 200ms」「측정 환경과 반복 횟수 미확인」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 롯데호텔 · 수행 내용 | 호텔·언어별 쿼리 키와 갱신 주기 관리, Storybook에 사용 예제와 오류·빈 데이터 상태 제공 | 롯데호텔_경험정리 15·18행 「호텔 코드, 상세 ID, 언어별 쿼리 키」「staleTime과 폴링 정책」「지연과 오류 및 빈 데이터 상태」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 사례 링크 | 이포넷 사례 보기 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 대상 조직 | 이포넷 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 프로젝트명·상세 title | 이포넷 홈페이지 리뉴얼 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 기간 | 2023.10 – 2023.11 | 이포넷_경험정리 2행 「2023.10 ~ 2023.11」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 역할 | 프론트엔드 구조·개발 환경 담당 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 기술 태그 | React | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 기술 태그 | TypeScript | 이포넷_경험정리 2행 「React, TypeScript, Vite 기반으로 화면 개발 지원」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 기술 태그 | Vite | 이포넷_경험정리 2행 「React, TypeScript, Vite 기반으로 화면 개발 지원」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 기술 태그 | i18n | 이포넷_경험정리 3행 「다국어 페이지 관리 방식 개선」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 기술 태그 | Spring Boot | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 기술 태그 | Maven | 이포넷_경험정리 5행 「Maven으로 프론트엔드와 Spring Boot 백엔드의 통합 빌드를 설정하고 GitLab CI/CD 자동 배포 환경 구축」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 추가 태그 | +1 / 외 1개 | projects.ts 기술 태그 7개 중 앞 6개 표시 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 이포넷 · 프로젝트명·상세 title | 이포넷 홈페이지 리뉴얼 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 이포넷 · 역할 | 프론트엔드 구조·개발 환경 담당 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 이포넷 · 기간 | 2023.10 – 2023.11 | 이포넷_경험정리 2행 「2023.10 ~ 2023.11」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 이포넷 · 수행 내용 | 한국어·영어·중국어 페이지의 중복 레이아웃을 공통 컴포넌트와 언어별 Properties로 분리 | 이포넷_경험정리 3행 「한국어, 영어, 중국어」「공통 React 컴포넌트와 언어별 Properties 파일로 분리」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 이포넷 · 수행 내용 | Maven 통합 빌드와 GitLab CI/CD 자동 배포 구성 | 이포넷_경험정리 5행 「Maven으로 … 통합 빌드를 설정하고 GitLab CI/CD 자동 배포 환경 구축」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 이포넷 · 수행 내용 | 헤더·푸터 담당 | 이포넷_경험정리 4행 「헤더와 푸터 등 공통 영역을 담당」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 사례 링크 | Pay2.0 사례 보기 | 롯데호텔_경험정리 28행 「Pay2.0 폴더 구조 경험과 FSD 도입 계기」 · 경험 리스트업 12행 「계약직/파견직」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | Pay2.0 조직명 | SPC | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」에 업무 맥락만 기재. 회사명 미확인 | 근거 없음 | [ ] |
| ProjectOverviewSection.tsx | Pay2.0 · 프로젝트명·상세 title | Pay2.0 | 롯데호텔_경험정리 28행 「Pay2.0 폴더 구조 경험과 FSD 도입 계기」 · 경험 리스트업 12행 「계약직/파견직」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | Pay2.0 · 역할 | 관리자 페이지 · 웹뷰 · MDI | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | Pay2.0 · 프로젝트명·상세 title | Pay2.0 | 롯데호텔_경험정리 28행 「Pay2.0 폴더 구조 경험과 FSD 도입 계기」 · 경험 리스트업 12행 「계약직/파견직」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | Pay2.0 · 역할 | 관리자 페이지 · 웹뷰 · MDI | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx · ProjectOverviewSection.tsx | Pay2.0 · 기간 | 기간 [ ] | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」에 기간 없음 | 보류 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | Pay2.0 · 수행 내용 | SPC 관리자 페이지·웹뷰·MDI 개발 경험 | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | Pay2.0 · 수행 내용 | 업무·공통 코드가 섞인 폴더 구조 회고가 이후 롯데호텔 FSD 도입의 계기 | 롯데호텔_경험정리 28행 「업무 코드와 공통 코드가 섞이고」「이를 개선하려 롯데호텔에서 FSD 도입」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 사례 링크 | 실시간 경매 시스템 사례 보기 | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 실시간 경매 시스템 · 프로젝트명·상세 title | 실시간 경매 시스템 | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 실시간 경매 시스템 · 역할 | 기획·설계(AI와 공동 결정) · 바이브 코딩 | 사이드프로젝트_경험정리 2행 「구현 대부분은 바이브 코딩」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 실시간 경매 시스템 · 기술 태그 | Next.js | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 실시간 경매 시스템 · 기술 태그 | TypeScript | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 실시간 경매 시스템 · 기술 태그 | Supabase | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 실시간 경매 시스템 · 기술 태그 | FSD | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 실시간 경매 시스템 · 수행 내용 | 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황 표시 | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」「각자 휴대폰, 현장 대형 TV 활용」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 실시간 경매 시스템 · 수행 내용 | 기획·아키텍처·스택은 AI와 함께 결정, 구현 대부분은 바이브 코딩 | 사이드프로젝트_경험정리 2행 「기획·아키텍처·기술 스택을 AI와 대화하며 결정. 구현 대부분은 바이브 코딩」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 실시간 경매 시스템 · 수행 내용 | 실제 행사 이용자 약 150~200명(사용자 진술) | 사이드프로젝트_경험정리 2행 「실제 행사에서 약150~200명 이용(사용자 진술, 2026-11-05)」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 사례 링크 | glimpse-of-epiphany 사례 보기 | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | glimpse-of-epiphany · 프로젝트명·상세 title | glimpse-of-epiphany | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | glimpse-of-epiphany · 역할 | 기획·설계(AI와 논의) · CSS 작업 · 검증 | 사이드프로젝트_경험정리 3행 「사용자: 기획·아키텍처·스택을 AI와 논의해 결정, 구현 대부분은 바이브 코딩」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | glimpse-of-epiphany · 기술 태그 | Vite | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | glimpse-of-epiphany · 기술 태그 | Turborepo | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | glimpse-of-epiphany · 기술 태그 | Supabase | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | glimpse-of-epiphany · 기술 태그 | Storybook | 사이드프로젝트_경험정리 3행 「대상 컴포넌트 수와 일정 제약을 고려하여 테스트 코드 없이 Storybook에서 직접 UI 확인」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | glimpse-of-epiphany · 기술 태그 | Figma | 사이드프로젝트_경험정리 3행 「Figma MCP로 UI 기본 틀 구성 후 레이아웃·컴포넌트 CSS 직접 작업」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | glimpse-of-epiphany · 수행 내용 | 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리 | 사이드프로젝트_경험정리 3행 「각자 휴대폰으로 사진 업로드, 프로젝터에 사진 표시, 관리자는 노트북 사용」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | glimpse-of-epiphany · 수행 내용 | 레이아웃·컴포넌트 CSS를 직접 작성하고, iOS 카카오톡 업로드 실패 수정을 재업로드로 검증 | 사이드프로젝트_경험정리 3·4행 「레이아웃·컴포넌트 CSS 직접 작업」「Claude가 원인 분석 및 코드 수정 → 본인이 다시 업로드하여 동작 확인」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | glimpse-of-epiphany · 수행 내용 | 실제 행사 이용자 약 150~200명(사용자 진술) | 사이드프로젝트_경험정리 3행 「실제 행사에서 약150~200명 이용(사용자 진술, 2026-11-05)」 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 값 | 250 → 2,000 | 롯데호텔_경험정리 11·12행 「기존 React와 S3 정적 호스팅」「Puppeteer 기반 정적 HTML」「시간당 250페이지에서 2,000페이지」 · 두 자료의 처리량 약 8배, 실행 로그 미확인 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 대상·단위 | 롯데호텔 Puppeteer 프리렌더링 처리량(페이지/시간, 약 8배) | 롯데호텔_경험정리 11·12행 「기존 React와 S3 정적 호스팅」「Puppeteer 기반 정적 HTML」「시간당 250페이지에서 2,000페이지」 · 두 자료의 처리량 약 8배, 실행 로그 미확인 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 근거 한계 | 상세 자료 기재 기준 | 롯데호텔_경험정리 11·12행 「기존 React와 S3 정적 호스팅」「Puppeteer 기반 정적 HTML」「시간당 250페이지에서 2,000페이지」 · 두 자료의 처리량 약 8배, 실행 로그 미확인 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 사례 링크 | 롯데호텔 사례 보기 | 롯데호텔_경험정리 11·12행 「기존 React와 S3 정적 호스팅」「Puppeteer 기반 정적 HTML」「시간당 250페이지에서 2,000페이지」 · 두 자료의 처리량 약 8배, 실행 로그 미확인 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 값 | 2s → 200ms | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크」「2초에서 200ms」「측정 환경과 반복 횟수 미확인」 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 대상·단위 | 롯데호텔 링크 호버 청크 프리로딩 적용 화면의 전환 시간 | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크」「2초에서 200ms」「측정 환경과 반복 횟수 미확인」 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 근거 한계 | 측정 환경 [ ] | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크」「2초에서 200ms」「측정 환경과 반복 횟수 미확인」 | 보류 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 사례 링크 | 롯데호텔 사례 보기 | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크」「2초에서 200ms」「측정 환경과 반복 횟수 미확인」 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 값 | 2026.10.26 | 우리은행_경험정리 2·3·5행 「텐페이 연동 2026.10.26 오픈」「SQL 작성, C 프로그램 개발」「담당 계정계 프로그램 안정화」 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 대상·단위 | 우리은행 텐페이 해외 QR 결제 연동 오픈 | 우리은행_경험정리 2·3·5행 「텐페이 연동 2026.10.26 오픈」「SQL 작성, C 프로그램 개발」「담당 계정계 프로그램 안정화」 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 사례 링크 | 우리은행 사례 보기 | 우리은행_경험정리 2·3·5행 「텐페이 연동 2026.10.26 오픈」「SQL 작성, C 프로그램 개발」「담당 계정계 프로그램 안정화」 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 값 | 약 150~200명 | 사이드프로젝트_경험정리 2·3행에 각각 「실제 행사에서 약150~200명 이용(사용자 진술)」 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 대상·단위 | 개인 행사 프로젝트 2건의 실제 이용자 | 사이드프로젝트_경험정리 2·3행에 각각 「실제 행사에서 약150~200명 이용(사용자 진술)」 | 왜곡 | 개인 프로젝트별 실제 행사 이용자 |
| project-highlights.ts · KeyResultsSection.tsx | 근거 한계 | 사용자 진술 | 사이드프로젝트_경험정리 2·3행에 각각 「실제 행사에서 약150~200명 이용(사용자 진술)」 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 사례 링크 | 실시간 경매 시스템 사례 보기 | 사이드프로젝트_경험정리 2·3행에 각각 「실제 행사에서 약150~200명 이용(사용자 진술)」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | Frontend · 기술 | React | 케이뱅크_경험정리 19행 「React」 / 롯데호텔_경험정리 11행 「기존 React와 S3 정적 호스팅, 일정 제약을 고려해 Puppeteer 기반 정적 HTML 생성 워크플로 구축. 공통 DOM 조건으로 데이터와 렌더링 완료를 기다린 뒤 HTML 생성」 / 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | Frontend · 기술 | TypeScript | 케이뱅크_경험정리 19행 「TypeScript」 / 롯데호텔_경험정리 18행 「React, TypeScript, Zustand, TanStack Query 교육 자료 제작」 / 이포넷_경험정리 2행 「React, TypeScript, Vite 기반으로 화면 개발 지원」 / 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | Frontend · 기술 | Next.js | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 / 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | Frontend · 기술 | Vite | 케이뱅크_경험정리 19행 「Vite」 / 롯데호텔_경험정리 19행 「Vite 개발 서버와 빌드 스크립트, 환경 변수, Axios HTTP 클라이언트와 인터셉터, API 모킹 환경 구성」 / 이포넷_경험정리 2행 「React, TypeScript, Vite 기반으로 화면 개발 지원」 / 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | Frontend · 기술 | TanStack Query | 케이뱅크_경험정리 19행 「TanStack Query」 / 롯데호텔_경험정리 15행 「createQueryKeys로 호텔 코드, 상세 ID, 언어별 쿼리 키 관리」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | Frontend · 기술 | Zustand | 케이뱅크_경험정리 19행 「Zustand」 / 롯데호텔_경험정리 18행 「React, TypeScript, Zustand, TanStack Query 교육 자료 제작」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | Frontend · 기술 | MUI | 케이뱅크_경험정리 19행 「MUI」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 기술 그룹과 근거 프로젝트 | Frontend — 케이뱅크·롯데호텔·이포넷·우리은행 | 위 기술별 탭·행의 프로젝트를 묶어 표시 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 구조·빌드 · 기술 | Turborepo | 케이뱅크_경험정리 19행 「Turborepo」 / 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 구조·빌드 · 기술 | Module Federation | 케이뱅크_경험정리 19행 「Module Federation」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 구조·빌드 · 기술 | FSD | 케이뱅크_경험정리 19행 「FSD」 / 롯데호텔_경험정리 16행 「FSD 자체로 해시 안정성이나 순환 참조 완전 방지가 보장된다고 쓰지 않음」 / 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 구조·빌드 · 기술 | pnpm | 케이뱅크_경험정리 19행 「pnpm」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 구조·빌드 · 기술 | Maven | 이포넷_경험정리 5행 「Maven으로 프론트엔드와 Spring Boot 백엔드의 통합 빌드를 설정하고 GitLab CI/CD 자동 배포 환경 구축」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 구조·빌드 · 기술 | GitLab CI/CD | 이포넷_경험정리 5행 「Maven으로 프론트엔드와 Spring Boot 백엔드의 통합 빌드를 설정하고 GitLab CI/CD 자동 배포 환경 구축」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 구조·빌드 · 기술 | Docker | 케이뱅크_경험정리 19행 「Docker」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 기술 그룹과 근거 프로젝트 | 구조·빌드 — 케이뱅크·롯데호텔·이포넷 | 위 기술별 탭·행의 프로젝트를 묶어 표시 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 품질·문서 · 기술 | Storybook | 케이뱅크_경험정리 19행 「Storybook」 / 롯데호텔_경험정리 18행 「Storybook에 props Controls, 적용 코드 스니펫, 지연과 오류 및 빈 데이터 상태의 story 제공」 / 사이드프로젝트_경험정리 3행 「대상 컴포넌트 수와 일정 제약을 고려하여 테스트 코드 없이 Storybook에서 직접 UI 확인」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 품질·문서 · 기술 | Vitest | 케이뱅크_경험정리 19행 「Vitest」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 품질·문서 · 기술 | Axios-Mock-Adapter | 케이뱅크_경험정리 19행 「Axios-Mock-Adapter」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 품질·문서 · 기술 | Confluence | 케이뱅크_경험정리 19행 「Confluence」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 기술 그룹과 근거 프로젝트 | 품질·문서 — 케이뱅크·롯데호텔 | 위 기술별 탭·행의 프로젝트를 묶어 표시 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 그 외 · 기술 | Puppeteer | 롯데호텔_경험정리 11행 「기존 React와 S3 정적 호스팅, 일정 제약을 고려해 Puppeteer 기반 정적 HTML 생성 워크플로 구축. 공통 DOM 조건으로 데이터와 렌더링 완료를 기다린 뒤 HTML 생성」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 그 외 · 기술 | i18n | 롯데호텔_경험정리 23행 「i18n 다국어 체계, moment 기반 날짜 표시, 환율 계산 모듈, 암복호화 유틸리티, SNS 공유 기능 구현」 / 이포넷_경험정리 3행 「다국어 페이지 관리 방식 개선」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 그 외 · 기술 | Google Analytics | 롯데호텔_경험정리 4행 「웹에서는 GTM dataLayer, 앱 웹뷰에서는 Android와 iOS 네이티브 브릿지로 이벤트를 전달하도록 공통 함수 구현」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 그 외 · 기술 | Supabase | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 / 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 그 외 · 기술 | Spring Boot | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 / 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 그 외 · 기술 | C | 우리은행_경험정리 3행 「전문 필드 매핑·전문 인터페이스 추가/변경, SQL 작성, C 프로그램 개발, 거래파라미터 등록」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 그 외 · 기술 | SQL | 우리은행_경험정리 3행 「전문 필드 매핑·전문 인터페이스 추가/변경, SQL 작성, C 프로그램 개발, 거래파라미터 등록」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 기술 그룹과 근거 프로젝트 | 그 외 — 롯데호텔·우리은행·이포넷·개인 프로젝트 | 위 기술별 탭·행의 프로젝트를 묶어 표시 | 일치 | 유지 |
| OnePageHero.tsx | 직무 | Web Frontend Developer | 롯데호텔_경험정리 6행 「프론트엔드 공통 담당」 | 일치 | 유지 |
| OnePageHero.tsx | 담당 범위 | 롯데호텔 채널시스템과 케이뱅크 관리자 포털에서 프론트엔드 공통 담당으로 아키텍처, 개발 환경, 공통 UI·모듈, 가이드와 교육을 맡았습니다. | 롯데호텔_경험정리 6행 「공통 모듈과 UI … 개발 가이드와 교육」 / 케이뱅크_경험정리 2·3·10~12·15행 「프론트엔드 공통 담당」「MUI 공통 UI」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 목록 건수 | 업무 5 · 개인 2 | 승인 계획의 게시 프로젝트 7건과 projects.ts 분류별 길이 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 개인 프로젝트 공통 기여 | AI와 설계를 결정·논의하고 구현 대부분은 바이브 코딩으로 진행했습니다. | 사이드프로젝트_경험정리 2행 「기획·아키텍처·기술 스택을 AI와 대화하며 결정. 구현 대부분은 바이브 코딩」 / 사이드프로젝트_경험정리 3행 「기획·아키텍처·스택을 AI와 논의해 결정, 구현 대부분은 바이브 코딩」 | 일치 | 유지 |
| ProjectTimelineSection.tsx | 기간 안내 | 프로젝트 기간 기준, 최신순 | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」에 기간 없음. 기간 확인 4건만 정렬 검증 가능 | 왜곡 | 기간이 확인된 프로젝트는 최신순으로 표시합니다. |
| ContactSection.tsx | 연락 가능 채널 | 이메일, GitHub, LinkedIn, 블로그로 연락하실 수 있습니다. | 환경값이 있는 링크만 표시. 모든 채널의 연락 가능 여부는 확인되지 않음 | 근거 없음 | 연락처와 프로필 링크는 등록된 항목만 표시합니다. |
| OnePageHero.tsx · Footer.tsx | 작성자 | 김기현 / Kihyeon Kim / © 현재 연도 Kihyeon Kim | 기존 사이트 제목·작성자 표기, 푸터의 getFullYear() | 일치 | 유지 |
| OnePageHero.tsx | 탐색 | 주요 링크 / 이력서 보기 / 프로젝트 보기 / 이메일 보내기 / 소셜 미디어 링크 / (새 창) | 이력서·연락처 조건과 프로젝트 앵커 | 일치 | 유지 |
| Header.tsx | 데스크톱·모바일 | 요약 / 프로젝트 / 기술 / 타임라인 / 연락 / 이력서 / (새 창) | 섹션 앵커 5개와 이력서 링크 | 일치 | 유지 |
| Footer.tsx | 접근성 | 사이트 정보 / 소셜 미디어 링크 | footer 역할과 설정된 프로필 목록. Freeform·Cursor·Next.js·Tailwind CSS 크레딧은 기존 문구 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 제목·탐색 | 프로젝트 / 업무 프로젝트 / 업무 프로젝트 (계속) / 개인 프로젝트 / 개인 / 내 역할 / 사용 기술 / 사이트 열기 / GitHub / (새 창) / (저장소, 새 창) | 업무·개인 분류, 각 카드의 제목과 상세·외부 링크 | 일치 | 유지 |
| ContactSection.tsx | 제목·버튼 | 연락 / 이메일 보내기 / GitHub / LinkedIn / 블로그 / 이력서 보기 / (새 창) | 메일·프로필·이력서별 링크와 새 창 속성 | 일치 | 유지 |
| KeyResultsSection.tsx · ProjectTimelineSection.tsx · SkillGroupsSection.tsx | 섹션·목록 이름 | 핵심 성과 / 타임라인 / 기술 / {그룹명} 기술 | 각 섹션의 제목과 기술 그룹 접근성 이름 | 일치 | 유지 |

HomePage.tsx는 여섯 섹션을 조합한다. globals.css, SocialIcon.tsx, home/index.ts, link-styles.ts의 변경에는 새 화면 문구가 없다.

### 고친 항목

- project-highlights.ts: Turborepo·Module Federation으로 업무 앱과 공유 패키지를 분리하고 런타임에 통합 → Turborepo로 업무 앱과 공유 패키지를 분리하고 Module Federation으로 업무 앱을 런타임에 통합
- project-highlights.ts: SPC → [ ]
- project-highlights.ts: 개인 행사 프로젝트 2건의 실제 이용자 → 개인 프로젝트별 실제 행사 이용자
- ProjectTimelineSection.tsx: 프로젝트 기간 기준, 최신순 → 기간이 확인된 프로젝트는 최신순으로 표시합니다.
- ContactSection.tsx: 이메일, GitHub, LinkedIn, 블로그로 연락하실 수 있습니다. → 연락처와 프로필 링크는 등록된 항목만 표시합니다.

### 남은 [ ] / 보류

- Pay2.0 조직명과 참여 기간은 [ ]. 개인 구현 범위·스택·개선 수치도 보류한다. SPC 관리자 페이지·웹뷰·MDI 경험과 폴더 구조 회고는 유지했다. 배열 항목 삭제는 없었다.
- 롯데호텔은 적용 화면 전환 시간 2초→200ms만 기재한다. 측정 환경은 [ ]. 9배/10배, 캐시 80%/약 6분의 1, 프리렌더링 총량 9,000/10,000페이지, 온보딩 60%/75%, FCP 2.7초/3초는 확정하지 않았다. 홈의 10x/80%/60% 카피도 사용하지 않았다. 시간당 처리량 약 8배는 상세 자료 기재 기준이며 실행 로그는 미확인이다.
- 두 개인 프로젝트의 개발 기간과 동시 접속 규모는 미확인이다. 프로젝트별 약 150~200명은 사용자 진술에 따른 실제 행사 이용자 수다.

검증 결과 — `pnpm build` 통과(정적 페이지 12개 생성, 기존 ESLint 경고 있음), `npx tsc --noEmit` 통과.

## 2026-11-30 최종 QA (pipeline/20261129-1812 @ f25e36137c81760061180ffb249ace4f57e161d1)

`pipeline/20261129-1812` HEAD `f25e361` (`pipeline: 3 content (보완 대조)`, 2026-11-30 07:54:15 Asia/Seoul) 기준. 코드는 수정하지 않음. 3단계 보완 대조(0913616 기준, 수정은 f25e361에 반영) 뒤에 이 섹션을 추가한다.

### 환경

| 항목 | 값 |
| --- | --- |
| 점검 시각 | 2026-11-30 08:02–08:06 (Asia/Seoul, UTC+9) |
| 커밋 | `f25e36137c81760061180ffb249ace4f57e161d1` |
| 브랜치 | `pipeline/20261129-1812` (작업 트리 깨끗함을 확인 후 시작) |
| Node | v24.22.1 |
| pnpm | 10.34.6 |
| Next.js | 15.5.2 (`output: "export"`, `trailingSlash: true`) |
| 빌드 플래그 | `GITHUB_ACTIONS=true` (`basePath`·`assetPrefix` = `/portfolio`) |
| 정적 서빙 | `/workspace/portfolio/out`을 `/tmp/portfolio-serve/portfolio`로 복사 후 `python3 -m http.server 8080 --bind 127.0.0.1`. 기준 URL `http://127.0.0.1:8080/portfolio/` |
| 브라우저 | Playwright 1.65.1 + Chromium. 뷰포트 모바일 390×844, 데스크톱 1440×900 |
| 스크린샷 | `/workspace/portfolio-qa/final-2026-11-30/` (저장소 밖) |

### 빌드 / 타입 / lint

- `pnpm exec tsc --noEmit`: 성공 (exit 0, 출력 없음).
- `pnpm lint` (`eslint src/`): 성공 (exit 0). 에러 0, 경고 6 — 기준선과 동일 (`@next/next/no-img-element`: `ProjectTechStack.tsx:47`, `ProjectThumbnail.tsx:45,54,65,82`, `CommonImage.tsx:44`).
- `GITHUB_ACTIONS=true pnpm build`: 성공 (exit 0). 컴파일·정적 페이지 12/12·export 완료.
- 빌드 중 추가 경고: ESLint 설정에서 Next.js plugin 미감지. `no-img-element` 6건은 lint와 동일.
- 생성된 라우트: `/`, `/_not-found`, `/projects/[slug]` 7개 (`woori-samsung-wallet-money`, `kbank-admin-portal`, `lotte-hotel-renewal`, `e4net-homepage-renewal`, `sectanine-pay2`, `worth-it-auction`, `glimpse-of-epiphany`).
- 정적 서빙은 python http.server로 성공.

### 페이지별 결과

방문: `out` HTML 10개(홈, `404.html`, `404/`, 프로젝트 7). 크롤링으로 추가된 미방문 내부 페이지는 없음. 모든 방문 페이지 HTTP 200. 콘솔 에러·경고 0, `pageerror` 0, 실패 네트워크(4xx/5xx·requestfailed) 0. 문서 가로 스크롤 없음. 미클립 뷰포트 오버플로 0.

내부 링크 경로 10개는 모두 HTTP 200. 인페이지 해시 중 1건 대상 없음(아래 신규 이슈). 홈 섹션 앵커 `#summary` `#projects` `#skills` `#timeline` `#contact` 및 `#main-content`는 존재.

| 페이지 | 콘솔 에러 | 깨진 내부 링크 | 모바일 레이아웃 (390×844) | 데스크톱 레이아웃 (1440×900) |
| --- | --- | --- | --- | --- |
| `/portfolio/` | 없음 | 없음. 섹션 앵커·`#main-content` 존재 | 문서 가로 스크롤 없음. 스킵 링크 대상 있음 | 동일 |
| `/portfolio/404.html`, `/portfolio/404/` | 없음 | 없음. `#main-content` 존재 | 문서 가로 스크롤 없음. 커스텀 404 UI | 동일. title 1개: `페이지를 찾을 수 없습니다 \| 김기현 포트폴리오` |
| `/portfolio/projects/woori-samsung-wallet-money/` | 없음 | 경로 404 없음. `#main-content` 존재 | 가로 스크롤 없음 | 동일 |
| `/portfolio/projects/kbank-admin-portal/` | 없음 | 경로 404 없음. 본문 TOC 해시 4건 모두 대상 존재 | 가로 스크롤 없음 | 동일 |
| `/portfolio/projects/lotte-hotel-renewal/` | 없음 | 목차 「수행 업무」 해시 `#-수행-업무`의 대상 없음(실제 heading id는 `수행-업무`). 나머지 TOC 5건은 존재 | 가로 스크롤 없음 | 동일 |
| `/portfolio/projects/e4net-homepage-renewal/` | 없음 | 경로 404 없음. `#main-content` 존재 | 가로 스크롤 없음 | 동일 |
| `/portfolio/projects/sectanine-pay2/` | 없음 | 경로 404 없음. `#main-content` 존재 | 가로 스크롤 없음 | 동일 |
| `/portfolio/projects/worth-it-auction/` | 없음 | 경로 404 없음. `#main-content` 존재 | 가로 스크롤 없음 | 동일 |
| `/portfolio/projects/glimpse-of-epiphany/` | 없음 | 경로 404 없음. `#main-content` 존재 | 가로 스크롤 없음 | 동일 |

### 추가 점검: 앵커 이동, 헤더 가림, sticky 내비

**메인 헤더 앵커 (홈, 390·1440)**  
`getAssetPath`가 붙은 헤더 링크 클릭 후 URL은 `http://127.0.0.1:8080/portfolio/#summary|projects|skills|timeline|contact`. 각 섹션 제목(`핵심 성과` / `프로젝트` / `기술` / `타임라인` / `연락`)의 top과 고정 헤더 bottom을 비교했을 때 `covered=false`. 헤더가 보일 때 간격은 107–163px(모바일), 111–154px(데스크톱). `html`에 `scroll-padding-top: 5rem`이 있음. 데스크톱에서 기술·타임라인·연락은 `lg` 3열 그리라 같은 세로 위치(scrollY=2013)로 이동한다.

**프로젝트 상세 → 메인**  
프로젝트 상세 헤더(`ProjectDetailHeader`)에는 메인의 다섯 앵커(요약/프로젝트/기술/타임라인/연락)가 없다. 있는 링크는 모바일 `프로젝트 목록으로`(`href="/portfolio/#projects"`)와 데스크톱 로고 `홈으로 이동`(`href="/portfolio/"`)뿐이다.  
- 모바일 390: `프로젝트 목록으로` 클릭 → `http://127.0.0.1:8080/portfolio/#projects`, `basePath` 포함, 「프로젝트」 제목 top=176 / 헤더 bottom=65, `covered=false`.  
- 데스크톱 1440: 로고 클릭 → `http://127.0.0.1:8080/portfolio/`, `basePath` 포함. (모바일의 목록 링크는 `md:hidden`, 데스크톱 로고는 `hidden md:block`이라 반대 뷰포트에서는 비가시.)

**ProjectDetailNavBar (kbank·glimpse, 390·1440)**  
`position: sticky; bottom: 0`. 노출 규칙: 문서 최상단 숨김, 스크롤 다운 숨김, 스크롤 업 노출, 문서 끝 노출.  
- 스크롤 0: `translate-y-full`로 숨김, 본문 가림 0.  
- 스크롤 업(중간): 뷰포트 하단에 노출. 그 순간의 본문과 부분 겹침이 관측됨(예: kbank 모바일 다이어그램 하단 「업무 앱」「공유 패키지」 14px, glimpse 모바일 문장 15px·데스크톱 「약 150~200명」 22px). sticky 하단 바의 일반적인 중간 스크롤 오버레이.  
- 문서 끝: 내비바가 문서 흐름 자리를 차지. kbank 데스크톱·모바일에서 마지막 본문 bottom이 내비바 top보다 64px 위, 가림 0. 증거: `nav-trueend-kbank-admin-portal-desktop.png`.

### 외부 링크

고유 URL 10개. `mailto:`는 HTTP 검사 대상 아님.

| URL | 결과 |
| --- | --- |
| https://drive.google.com/file/d/1bpI9RlMSOhka54v4RBOxdbMBr_7dgzRm/view?usp=drive_link | 200 |
| https://github.com/kingkiboots | 200 |
| https://www.linkedin.com/in/kihyeon-kim-4b175b200/ | 확인 불가. 자동화·Chromium 모두 HTTP 999, title 빈 문자열 |
| https://wheatbeingdeep-codinggiliee.tistory.com/ | 200 |
| https://www.lottehotel.com/ | 200 |
| https://www.e4net.net/ | 자동화 403(확인 불가). Chromium 재요청 200, 제목 `E4NET에 오신걸 환영합니다.` |
| https://napi.happypointcard.com/page/gate/happypay-money.spc?returl=%252Fgateway.html%253Fview%253Dmain.html | 200 |
| https://worth-it-auction.vercel.app/ | 200 |
| https://github.com/kingkiboots/worth-it-auction | 200 |
| https://github.com/kingkiboots/glimpse-of-epiphany | 200 |

확인된 깨진 외부 링크는 없음.

### 기준선 대비 변화

- 정적 페이지 17→12. 게시 프로젝트 12→7. 기준선에 있던 `admin-typescript-migration`, `e4-edu-aos/ios/web`, `game-matching-site`, `ho-eat`, `mr-dog-ms-cat`는 `out`에 없고 해당 URL은 로컬 정적 서버에서 404. 렌더된 홈 HTML에도 해당 슬러그·제목이 없음.
- 메인이 원페이지로 바뀜(히어로, `#summary`, `#projects`, `#skills`, `#timeline`, `#contact`). 헤더는 앵커 내비.
- 404는 기본 Next.js 페이지 대신 `app/not-found.tsx` 커스텀 UI.
- 하단 내비바는 `fixed`에서 `sticky` + 스크롤 위치별 표시/숨김으로 바뀜. 상세 `<main>`은 `pt-28 pb-16`.
- lint 경고 6건은 기준선과 동일.

### 기준선 이슈 재검증

1. **스킵 링크 대상 `#main-content`**: **해결**. 홈·프로젝트 상세 7개·404(`app/not-found.tsx`) 모두 `document.getElementById('main-content')`가 존재하고, `SkipLink`의 `href="#main-content"`가 있음.
2. **하단 고정 내비바가 첫 뷰포트 본문을 가림**: **해결(첫 화면·문서 끝)**. 스크롤 0에서 내비바는 숨김. 문서 끝에서는 sticky가 자기 높이를 차지해 마지막 본문(예: kbank 「교육 전후 소요 시간: [ ]」)이 내비바 위에 보인다. 스크롤 업 중의 하단 노출 겹침은 위 「추가 점검」에 기록.
3. **404 title 중복**: **해결**. `out/404.html`의 `<title>`은 1개, 값은 `페이지를 찾을 수 없습니다 | 김기현 포트폴리오`. Playwright `document.title`도 동일.

### 콘텐츠 재대조

대상: `git` 상 사이트에 보이는 텍스트(특히 851ec43 이후 원페이지 + f25e361 보완). 렌더된 HTML(`out/*/index.html`에서 스크립트 제거 후 추출)과 `docs/experience-master.md`, 3단계 보완 대조의 남은 [ ] / 보류를 기준으로 확인. `src/widgets/home/model/project-highlights.ts`와 메인 신규 텍스트(summary/skills/timeline/contact, 히어로)를 포함.

**보완 대조에서 고친 문구 (f25e361) — 렌더된 홈에 반영됨**

- 케이뱅크 불릿: `Turborepo로 업무 앱과 공유 패키지를 분리하고 Module Federation으로 업무 앱을 런타임에 통합` (구 문구 「Turborepo·Module Federation으로 … 런타임에 통합」은 렌더된 페이지에 없음).
- Pay2.0 조직 표기는 `[ ]`, 기간은 `기간 [ ]`.
- 핵심 성과 라벨: `개인 프로젝트별 실제 행사 이용자`.
- 타임라인 부가 문장: `기간이 확인된 프로젝트는 최신순으로 표시합니다.`
- 연락 안내: `연락처와 프로필 링크는 등록된 항목만 표시합니다.`

**수치·보류 — 확정값으로 채워지거나, 시트에서 보류한 수치가 다시 들어간 흔적은 렌더된 페이지에서 확인되지 않음**

- 홈 핵심 성과: `250 → 2,000`(약 8배, 「상세 자료 기재 기준」), `2s → 200ms`(「측정 환경 [ ]」), `2026.10.26`, `약 150~200명`(「사용자 진술」). 보완 대조의 남은 보류와 일치.
- 보류로 적힌 9배/10배, 캐시 80%/약 6분의 1, 프리렌더링 총량 9,000/10,000, 온보딩 60%/75%, FCP 2.7초/3초, 홈의 10x/80%/60% 카피는 렌더된 홈·프로젝트 HTML에 없음. 롯데 상세에는 「FCP 수치는 측정 조건 확인 전까지 표기를 보류합니다.」만 있음.
- Pay2.0·개인 프로젝트 상세에 `기간 [ ]`, 동시 접속·초당 요청·업로드 실패율·회사명·구현 범위·스택·개선 수치 `[ ]`가 그대로 남아 있음. 웹뷰 오픈일·개선 후 TBT `[ ]`도 우리은행 상세에 유지.
- 우리은행 상세의 「TBT 약 20초」는 경험 마스터 우리은행_경험정리 7행과 일치.
- 홈 히어로 「롯데호텔 채널시스템과 케이뱅크 관리자 포털에서 프론트엔드 공통 담당으로 아키텍처, 개발 환경, 공통 UI·모듈, 가이드와 교육을 맡았습니다.」는 해당 탭의 담당 범위 서술과 모순되지 않음.
- 타임라인 기간·역할·제목(우리은행 2026.06 – 진행 중(2026.12.04 예정) 등)은 보완 대조 표의 일치 항목과 같고, 렌더된 홈 텍스트와 동일.
- 기술 그룹 항목·근거 조직명은 `project-highlights.ts`의 `skillGroups` 그대로 홈에 렌더됨.

**삭제 후보 프로젝트 노출**

- 게시 목록에 없는 7개 슬러그(`admin-typescript-migration`, `e4-edu-aos`, `e4-edu-ios`, `e4-edu-web`, `game-matching-site`, `ho-eat`, `mr-dog-ms-cat`)는 홈 렌더 텍스트에 없음. 해당 `/projects/<slug>/`는 로컬 정적 서버에서 404. MDX 파일은 `src/content/projects/`에 남아 있으나 생성 대상이 아님.

**소스에만 남은 구 문구 (화면에 안 보임)**

- `src/features/project-card/data/projects.ts`의 kbank `detail`에 보완 전 문장(「Turborepo·Module Federation으로 업무 앱과 공유 패키지를 분리하고 런타임에 통합했습니다.」)이 남아 있다. 현재 원페이지·상세 본문(MDX)에는 렌더되지 않음.

**텍스트 관찰 (수정하지 않음)**

- 연락 섹션 안내 「연락처와 프로필 링크는 등록된 항목만 표시합니다.」는 방문자를 향한 초대 문장보다, 등록된 항목만 보여 준다는 시스템·운영 안내에 가깝게 읽힌다. 실제 화면에는 이메일·GitHub·LinkedIn·블로그·이력서가 함께 표시된다.

### 신규 이슈

1. **[중간][링크]** 롯데호텔 상세 목차 「수행 업무」 해시 대상 불일치  
   - 재현: `/portfolio/projects/lotte-hotel-renewal/`. `src/content/projects/lotte-hotel-renewal.mdx` 13행 `[수행 업무](#-수행-업무)`가 `href="#-수행-업무"`로 렌더됨. 같은 파일 21행 `## 수행 업무`의 생성 id는 `수행-업무`(선행 하이픈 없음). 클릭해도 해당 제목으로 이동하지 않음. 나머지 목차 5개 해시는 대상이 존재. 다른 프로젝트 상세의 인페이지 해시는 모두 존재.  
   - 구분: 링크(레이아웃·본문 사실관계 아님).

### 관찰 (막는 이슈로 보지 않음)

- 프로젝트 상세에서 스크롤 업 시 하단 내비바가 뷰포트 하단에 나타나 그 순간의 본문과 일부 겹침. 첫 화면과 문서 끝에서는 가리지 않음.
- LinkedIn HTTP 999, e4net.net 자동화 403 / 브라우저 200 — 기준선과 동일 양상.
- lint `no-img-element` 경고 6건, 런타임 오류 없음.

### 스크린샷 경로

디렉터리: `/workspace/portfolio-qa/final-2026-11-30/`

- 홈: `home-mobile.png`, `home-desktop.png`
- 404: `404-mobile.png`, `404-desktop.png`, `404.html-mobile.png`, `404.html-desktop.png`
- 프로젝트: `projects-<slug>-mobile.png` / `-desktop.png` (7개 슬러그)
- 앵커 이동 후 뷰포트: `anchor-{summary,projects,skills,timeline,contact}-{mobile,desktop}.png`
- 상세→메인: `from-detail-mobile-projects.png`, `from-detail-desktop-home.png`
- sticky 내비: `nav-scrollup-*-*.png`, `nav-trueend-*-*.png` 등
- 측정 데이터: `qa-results.json`, 실행 로그 `qa-run.log`

### 재검증 (837ffd6 → 최종 HEAD 5dfd1d7, 2026-11-30 08:13 KST)

- 대상: `837ffd6`(롯데 목차 앵커 수정)에서 재검증. 이후 `cf982f8`(메인 카드 스크린샷 복원)은 사용자 결정으로 `5dfd1d7`에서 revert되었고, `git diff 837ffd6 5dfd1d7` 결과가 비어 있어 이 결과를 최종 HEAD `5dfd1d7`에 그대로 적용함.
- 롯데호텔 상세 목차 6개 모두 대상 id가 존재하고 클릭 시 해당 제목으로 이동함(`#수행-업무` 포함).
- 20개 페이지·뷰포트 조합(390px/1440px)에서 HTTP 오류, 누락 해시, 콘솔 에러, 페이지 에러, 실패 요청, 가로 스크롤 모두 0건.
- 결과: 통과. 막는 이슈 없음.
- 사용자 확인 필요(비차단): 연락 섹션 문구 「연락처와 프로필 링크는 등록된 항목만 표시합니다.」가 시스템 안내처럼 읽힘. 스크롤 업 중에만 sticky 하단 내비가 본문 하단을 약 14px 덮음(kbank 모바일).
- 원자료: `/workspace/portfolio-qa/final-2026-11-30/reverify-837ffd6.json`, 스크린샷 `home-mobile.png`, `home-desktop.png`.


## 3단계 대조 2차 (2026-11-30, 기준 커밋 b2872a3)

`git diff a7cf49e b2872a3 -- src app` 기준. ff366ec와 b2872a3에서 위치나 표시 방식이 바뀐 문구도 포함했다. 사이트 표기는 수정 전 기준이며, 줄바꿈된 항목은 /로 구분했다. 사실 주장은 experience-master.md의 시트 행과, 탐색·접근성 문구는 실제 표시 조건 및 목적지와 대조했다.

| 파일 | 항목 | 사이트 표기 | 원본 근거 | 판정 | 조치 |
|---|---|---|---|---|---|
| project-highlights.ts · ProjectOverviewSection.tsx | 사례 링크 | 우리은행 사례 보기 | 우리은행_경험정리 2행 「우리은행 삼성월렛머니 고도화. C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 · `/projects/woori-samsung-wallet-money/` |
| project-highlights.ts · ProjectOverviewSection.tsx | 대상 조직 | 우리은행 | 우리은행_경험정리 2행 「우리은행 삼성월렛머니 고도화. C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 우리은행 · 프로젝트명 | 우리은행 삼성월렛머니 고도화 | 우리은행_경험정리 2행 「우리은행 삼성월렛머니 고도화. C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 우리은행 · 기간 | 2026.06 – 2026.12.04 (예정, 진행 중) | 우리은행_경험정리 2행 「2026.06~2026.12.04 예정 / 진행 중」·「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 우리은행 · 역할 | 계정계 연동 개발 / 모바일 웹뷰 기능 개발 | 우리은행_경험정리 2행 「2026.06~2026.12.04 예정 / 진행 중」·「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 우리은행 · 기술 태그 | C | 우리은행_경험정리 3행 「전문 필드 매핑·전문 인터페이스 추가/변경, SQL 작성, C 프로그램 개발, 거래파라미터 등록」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 우리은행 · 기술 태그 | SQL | 우리은행_경험정리 3행 「전문 필드 매핑·전문 인터페이스 추가/변경, SQL 작성, C 프로그램 개발, 거래파라미터 등록」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 우리은행 · 기술 태그 | Next.js | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 우리은행 · 기술 태그 | Spring Boot | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 우리은행 · 기술 태그 | JSP | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 우리은행 · 프로젝트명 | 우리은행 삼성월렛머니 고도화 | 우리은행_경험정리 2행 「우리은행 삼성월렛머니 고도화. C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 · `/projects/woori-samsung-wallet-money/` |
| project-highlights.ts · ProjectTimelineSection.tsx | 우리은행 · 역할 | 계정계 연동 개발 / 모바일 웹뷰 기능 개발 | 우리은행_경험정리 2행 「2026.06~2026.12.04 예정 / 진행 중」·「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 우리은행 · 기간 | 2026.06 – 진행 중(2026.12.04 예정) | 우리은행_경험정리 2행 「2026.06~2026.12.04 예정 / 진행 중」·「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 우리은행 · 수행 내용 | 텐페이 해외 QR 결제 연동의 C 계정계 프로그램 개발, 2026.10.26 오픈 후 안정화 | 우리은행_경험정리 2·3·5행 「텐페이 연동 2026.10.26 오픈」「SQL 작성, C 프로그램 개발」「담당 계정계 프로그램 안정화」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 우리은행 · 수행 내용 | 국내 팀과 텐페이 간 기술 질의응답을 한영 양방향으로 통역 | 우리은행_경험정리 4행 「기술 질의·응답과 합의 과정의 양방향 통번역 담당」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 우리은행 · 수행 내용 | 진행 중인 모바일 웹뷰 리뉴얼에서 카드번호 조회와 FAQ 개발 | 우리은행_경험정리 6·8·11행 「카드번호 조회·자주하는 질문 개발」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 사례 링크 | 케이뱅크 사례 보기 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 · `/projects/kbank-admin-portal/` |
| project-highlights.ts · ProjectOverviewSection.tsx | 대상 조직 | 케이뱅크 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 프로젝트명 | 케이뱅크 서비스 관리자 포털 구축 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 기간 | 2025.12 – 2026.05 | 케이뱅크_경험정리 2행 「2025.12~2026.05」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 역할 | 프론트엔드 공통 담당 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 기술 태그 | React | 케이뱅크_경험정리 19행 「React」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 기술 태그 | TypeScript | 케이뱅크_경험정리 19행 「TypeScript」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 기술 태그 | Turborepo | 케이뱅크_경험정리 19행 「Turborepo」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 기술 태그 | Module Federation | 케이뱅크_경험정리 19행 「Module Federation」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 기술 태그 | Vite | 케이뱅크_경험정리 19행 「Vite」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 기술 태그 | FSD | 케이뱅크_경험정리 19행 「FSD」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 케이뱅크 · 추가 태그 | +10 / 외 10개 | projects.ts 기술 태그 16개 중 앞 6개 표시 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 케이뱅크 · 프로젝트명 | 케이뱅크 서비스 관리자 포털 구축 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 · `/projects/kbank-admin-portal/` |
| project-highlights.ts · ProjectTimelineSection.tsx | 케이뱅크 · 역할 | 프론트엔드 공통 담당 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 케이뱅크 · 기간 | 2025.12 – 2026.05 | 케이뱅크_경험정리 2행 「2025.12~2026.05」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 케이뱅크 · 구조 | Turborepo로 업무 앱과 공유 패키지를 분리하고 Module Federation으로 업무 앱을 런타임에 통합 | 케이뱅크_경험정리 3·26·28행 「공통 packages 분리」「업무별로 나눈 앱을 하나의 포털 레이아웃에서 통합」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 케이뱅크 · 수행 내용 | MDI 탭 전환 시 기존 화면을 마운트한 채 숨겨 입력값과 조회 상태 유지 | 케이뱅크_경험정리 5행 「열린 화면을 계속 마운트하고 비활성 화면은 CSS display:none으로 숨김」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 케이뱅크 · 수행 내용 | Confluence 가이드·실습으로 운영 개발자 교육, MR에서 구조와 훅 사용을 리뷰하고 승인 | 케이뱅크_경험정리 10~12행 「실습을 위한 Confluence 자료」「MR 코드 리뷰와 승인」「구조 위반 및 … React 훅 오사용」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 사례 링크 | 롯데호텔 사례 보기 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 · `/projects/lotte-hotel-renewal/` |
| project-highlights.ts · ProjectOverviewSection.tsx | 대상 조직 | 롯데호텔 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 프로젝트명 | 롯데호텔 채널시스템 리뉴얼 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 기간 | 2024.04 – 2025.05 | 롯데호텔_경험정리 6행 「2024.04.08~2025.05.13 (노션 기재)」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 역할 | 프론트엔드 공통 담당 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 기술 태그 | React | 롯데호텔_경험정리 11행 「기존 React와 S3 정적 호스팅, 일정 제약을 고려해 Puppeteer 기반 정적 HTML 생성 워크플로 구축. 공통 DOM 조건으로 데이터와 렌더링 완료를 기다린 뒤 HTML 생성」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 기술 태그 | TypeScript | 롯데호텔_경험정리 18행 「React, TypeScript, Zustand, TanStack Query 교육 자료 제작」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 기술 태그 | Vite | 롯데호텔_경험정리 19행 「Vite 개발 서버와 빌드 스크립트, 환경 변수, Axios HTTP 클라이언트와 인터셉터, API 모킹 환경 구성」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 기술 태그 | TanStack Query | 롯데호텔_경험정리 15행 「createQueryKeys로 호텔 코드, 상세 ID, 언어별 쿼리 키 관리」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 기술 태그 | Zustand | 롯데호텔_경험정리 18행 「React, TypeScript, Zustand, TanStack Query 교육 자료 제작」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 기술 태그 | Storybook | 롯데호텔_경험정리 18행 「Storybook에 props Controls, 적용 코드 스니펫, 지연과 오류 및 빈 데이터 상태의 story 제공」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 롯데호텔 · 추가 태그 | +4 / 외 4개 | projects.ts 기술 태그 10개 중 앞 6개 표시 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 롯데호텔 · 프로젝트명 | 롯데호텔 채널시스템 리뉴얼 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 · `/projects/lotte-hotel-renewal/` |
| project-highlights.ts · ProjectTimelineSection.tsx | 롯데호텔 · 역할 | 프론트엔드 공통 담당 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 롯데호텔 · 기간 | 2024.04 – 2025.05 | 롯데호텔_경험정리 6행 「2024.04.08~2025.05.13 (노션 기재)」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 롯데호텔 · 수행 내용 | Puppeteer 프리렌더링으로 기존 React·S3 정적 호스팅에서 검색용 HTML 제공, 처리량 250→2,000페이지/시간 | 롯데호텔_경험정리 11·12행 「기존 React와 S3 정적 호스팅」「Puppeteer 기반 정적 HTML」「시간당 250페이지에서 2,000페이지」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 롯데호텔 · 수행 내용 | 링크 호버 시 청크를 미리 불러와 적용 화면 전환 2s→200ms(측정 환경 [ ]) | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크」「2초에서 200ms」「측정 환경과 반복 횟수 미확인」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 롯데호텔 · 수행 내용 | 호텔·언어별 쿼리 키와 갱신 주기 관리, Storybook에 사용 예제와 오류·빈 데이터 상태 제공 | 롯데호텔_경험정리 15·18행 「호텔 코드, 상세 ID, 언어별 쿼리 키」「staleTime과 폴링 정책」「지연과 오류 및 빈 데이터 상태」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 사례 링크 | 이포넷 사례 보기 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 · `/projects/e4net-homepage-renewal/` |
| project-highlights.ts · ProjectOverviewSection.tsx | 대상 조직 | 이포넷 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 프로젝트명 | 이포넷 홈페이지 리뉴얼 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 기간 | 2023.10 – 2023.11 | 이포넷_경험정리 2행 「2023.10 ~ 2023.11」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 역할 | 프론트엔드 구조·개발 환경 담당 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 기술 태그 | React | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 기술 태그 | TypeScript | 이포넷_경험정리 2행 「React, TypeScript, Vite 기반으로 화면 개발 지원」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 기술 태그 | Vite | 이포넷_경험정리 2행 「React, TypeScript, Vite 기반으로 화면 개발 지원」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 기술 태그 | i18n | 이포넷_경험정리 3행 「다국어 페이지 관리 방식 개선」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 기술 태그 | Spring Boot | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 기술 태그 | Maven | 이포넷_경험정리 5행 「Maven으로 프론트엔드와 Spring Boot 백엔드의 통합 빌드를 설정하고 GitLab CI/CD 자동 배포 환경 구축」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 이포넷 · 추가 태그 | +1 / 외 1개 | projects.ts 기술 태그 7개 중 앞 6개 표시 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 이포넷 · 프로젝트명 | 이포넷 홈페이지 리뉴얼 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 · `/projects/e4net-homepage-renewal/` |
| project-highlights.ts · ProjectTimelineSection.tsx | 이포넷 · 역할 | 프론트엔드 구조·개발 환경 담당 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | 이포넷 · 기간 | 2023.10 – 2023.11 | 이포넷_경험정리 2행 「2023.10 ~ 2023.11」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 이포넷 · 수행 내용 | 한국어·영어·중국어 페이지의 중복 레이아웃을 공통 컴포넌트와 언어별 Properties로 분리 | 이포넷_경험정리 3행 「한국어, 영어, 중국어」「공통 React 컴포넌트와 언어별 Properties 파일로 분리」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 이포넷 · 수행 내용 | Maven 통합 빌드와 GitLab CI/CD 자동 배포 구성 | 이포넷_경험정리 5행 「Maven으로 … 통합 빌드를 설정하고 GitLab CI/CD 자동 배포 환경 구축」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 이포넷 · 수행 내용 | 헤더·푸터 담당 | 이포넷_경험정리 4행 「헤더와 푸터 등 공통 영역을 담당」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 사례 링크 | Pay2.0 사례 보기 | 롯데호텔_경험정리 28행 「Pay2.0 폴더 구조 경험과 FSD 도입 계기」 · 경험 리스트업 12행 「계약직/파견직」 | 일치 | 유지 · `/projects/sectanine-pay2/` |
| project-highlights.ts · ProjectOverviewSection.tsx | Pay2.0 조직명 | [ ] | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」에 업무 맥락만 기재. 회사명 미확인 | 보류 | 유지 |
| ProjectOverviewSection.tsx | Pay2.0 · 프로젝트명 | Pay2.0 | 롯데호텔_경험정리 28행 「Pay2.0 폴더 구조 경험과 FSD 도입 계기」 · 경험 리스트업 12행 「계약직/파견직」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | Pay2.0 · 역할 | 관리자 페이지 / 웹뷰 / MDI | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx | Pay2.0 · 프로젝트명 | Pay2.0 | 롯데호텔_경험정리 28행 「Pay2.0 폴더 구조 경험과 FSD 도입 계기」 · 경험 리스트업 12행 「계약직/파견직」 | 일치 | 유지 · `/projects/sectanine-pay2/` |
| project-highlights.ts · ProjectTimelineSection.tsx | Pay2.0 · 역할 | 관리자 페이지 / 웹뷰 / MDI | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」 | 일치 | 유지 |
| project-highlights.ts · ProjectTimelineSection.tsx · ProjectOverviewSection.tsx | Pay2.0 · 기간 | 기간 [ ] | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」에 기간 없음 | 보류 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | Pay2.0 · 수행 내용 | SPC 관리자 페이지·웹뷰·MDI 개발 경험 | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | Pay2.0 · 수행 내용 | 업무·공통 코드가 섞인 폴더 구조 회고가 이후 롯데호텔 FSD 도입의 계기 | 롯데호텔_경험정리 28행 「업무 코드와 공통 코드가 섞이고」「이를 개선하려 롯데호텔에서 FSD 도입」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 사례 링크 | 실시간 경매 시스템 사례 보기 | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」 | 일치 | 유지 · `/projects/worth-it-auction/` |
| ProjectOverviewSection.tsx | 실시간 경매 시스템 · 프로젝트명 | 실시간 경매 시스템 | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 실시간 경매 시스템 · 역할 | 기획·설계(AI와 공동 결정) / 바이브 코딩 | 사이드프로젝트_경험정리 2행 「구현 대부분은 바이브 코딩」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 실시간 경매 시스템 · 기술 태그 | Next.js | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 실시간 경매 시스템 · 기술 태그 | TypeScript | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 실시간 경매 시스템 · 기술 태그 | Supabase | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 실시간 경매 시스템 · 기술 태그 | FSD | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 실시간 경매 시스템 · 수행 내용 | 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황 표시 | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」「각자 휴대폰, 현장 대형 TV 활용」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 실시간 경매 시스템 · 수행 내용 | 기획·아키텍처·스택은 AI와 함께 결정, 구현 대부분은 바이브 코딩 | 사이드프로젝트_경험정리 2행 「기획·아키텍처·기술 스택을 AI와 대화하며 결정. 구현 대부분은 바이브 코딩」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 실시간 경매 시스템 · 수행 내용 | 실제 행사 이용자 약 150~200명(사용자 진술) | 사이드프로젝트_경험정리 2행 「실제 행사에서 약150~200명 이용(사용자 진술, 2026-11-05)」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | 사례 링크 | glimpse-of-epiphany 사례 보기 | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 · `/projects/glimpse-of-epiphany/` |
| ProjectOverviewSection.tsx | glimpse-of-epiphany · 프로젝트명 | glimpse-of-epiphany | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | glimpse-of-epiphany · 역할 | 기획·설계(AI와 논의) / CSS 작업 / 검증 | 사이드프로젝트_경험정리 3행 「사용자: 기획·아키텍처·스택을 AI와 논의해 결정, 구현 대부분은 바이브 코딩」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | glimpse-of-epiphany · 기술 태그 | Vite | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | glimpse-of-epiphany · 기술 태그 | Turborepo | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | glimpse-of-epiphany · 기술 태그 | Supabase | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | glimpse-of-epiphany · 기술 태그 | Storybook | 사이드프로젝트_경험정리 3행 「대상 컴포넌트 수와 일정 제약을 고려하여 테스트 코드 없이 Storybook에서 직접 UI 확인」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | glimpse-of-epiphany · 기술 태그 | Figma | 사이드프로젝트_경험정리 3행 「Figma MCP로 UI 기본 틀 구성 후 레이아웃·컴포넌트 CSS 직접 작업」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | glimpse-of-epiphany · 수행 내용 | 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리 | 사이드프로젝트_경험정리 3행 「각자 휴대폰으로 사진 업로드, 프로젝터에 사진 표시, 관리자는 노트북 사용」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | glimpse-of-epiphany · 수행 내용 | 레이아웃·컴포넌트 CSS를 직접 작성하고, iOS 카카오톡 업로드 실패 수정을 재업로드로 검증 | 사이드프로젝트_경험정리 3·4행 「레이아웃·컴포넌트 CSS 직접 작업」「Claude가 원인 분석 및 코드 수정 → 본인이 다시 업로드하여 동작 확인」 | 일치 | 유지 |
| project-highlights.ts · ProjectOverviewSection.tsx | glimpse-of-epiphany · 수행 내용 | 실제 행사 이용자 약 150~200명(사용자 진술) | 사이드프로젝트_경험정리 3행 「실제 행사에서 약150~200명 이용(사용자 진술, 2026-11-05)」 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 값 | 250 → 2,000 | 롯데호텔_경험정리 11·12행 「기존 React와 S3 정적 호스팅」「Puppeteer 기반 정적 HTML」「시간당 250페이지에서 2,000페이지」 · 두 자료의 처리량 약 8배, 실행 로그 미확인 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 대상·단위 | 롯데호텔 Puppeteer 프리렌더링 처리량(페이지/시간, 약 8배) | 롯데호텔_경험정리 11·12행 「기존 React와 S3 정적 호스팅」「Puppeteer 기반 정적 HTML」「시간당 250페이지에서 2,000페이지」 · 두 자료의 처리량 약 8배, 실행 로그 미확인 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 근거 한계 | 상세 자료 기재 기준 | 롯데호텔_경험정리 11·12행 「기존 React와 S3 정적 호스팅」「Puppeteer 기반 정적 HTML」「시간당 250페이지에서 2,000페이지」 · 두 자료의 처리량 약 8배, 실행 로그 미확인 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 사례 링크 | 롯데호텔 사례 보기 | 롯데호텔_경험정리 11·12행 「기존 React와 S3 정적 호스팅」「Puppeteer 기반 정적 HTML」「시간당 250페이지에서 2,000페이지」 · 두 자료의 처리량 약 8배, 실행 로그 미확인 | 일치 | 유지 · `/projects/lotte-hotel-renewal/` |
| project-highlights.ts · KeyResultsSection.tsx | 값 | 2s → 200ms | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크」「2초에서 200ms」「측정 환경과 반복 횟수 미확인」 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 대상·단위 | 롯데호텔 링크 호버 청크 프리로딩 적용 화면의 전환 시간 | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크」「2초에서 200ms」「측정 환경과 반복 횟수 미확인」 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 근거 한계 | 측정 환경 [ ] | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크」「2초에서 200ms」「측정 환경과 반복 횟수 미확인」 | 보류 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 사례 링크 | 롯데호텔 사례 보기 | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크」「2초에서 200ms」「측정 환경과 반복 횟수 미확인」 | 일치 | 유지 · `/projects/lotte-hotel-renewal/` |
| project-highlights.ts · KeyResultsSection.tsx | 값 | 2026.10.26 | 우리은행_경험정리 2·3·5행 「텐페이 연동 2026.10.26 오픈」「SQL 작성, C 프로그램 개발」「담당 계정계 프로그램 안정화」 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 대상·단위 | 우리은행 텐페이 해외 QR 결제 연동 오픈 | 우리은행_경험정리 2·3·5행 「텐페이 연동 2026.10.26 오픈」「SQL 작성, C 프로그램 개발」「담당 계정계 프로그램 안정화」 | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 사례 링크 | 우리은행 사례 보기 | 우리은행_경험정리 2·3·5행 「텐페이 연동 2026.10.26 오픈」「SQL 작성, C 프로그램 개발」「담당 계정계 프로그램 안정화」 | 일치 | 유지 · `/projects/woori-samsung-wallet-money/` |
| project-highlights.ts · KeyResultsSection.tsx | 값 | 약 150~200명 | 사이드프로젝트_경험정리 2행 「실제 행사에서 약150~200명 이용」(사용자 진술). 성과 묶음의 href는 실시간 경매 1건. | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 대상·단위 | 개인 프로젝트별 실제 행사 이용자 | 사이드프로젝트_경험정리 2행 「실제 행사에서 약150~200명 이용」(사용자 진술). 성과 묶음의 href는 실시간 경매 1건. | 왜곡 | 실시간 경매 시스템의 실제 행사 이용자로 한정 |
| project-highlights.ts · KeyResultsSection.tsx | 근거 한계 | 사용자 진술 | 사이드프로젝트_경험정리 2행 「실제 행사에서 약150~200명 이용」(사용자 진술). 성과 묶음의 href는 실시간 경매 1건. | 일치 | 유지 |
| project-highlights.ts · KeyResultsSection.tsx | 사례 링크 | 실시간 경매 시스템 사례 보기 | 사이드프로젝트_경험정리 2행 「실제 행사에서 약150~200명 이용」(사용자 진술). 성과 묶음의 href는 실시간 경매 1건. | 일치 | 유지 · `/projects/worth-it-auction/` |
| project-highlights.ts · SkillGroupsSection.tsx | Frontend · 기술 | React | 케이뱅크_경험정리 19행 「React」 / 롯데호텔_경험정리 11행 「기존 React와 S3 정적 호스팅, 일정 제약을 고려해 Puppeteer 기반 정적 HTML 생성 워크플로 구축. 공통 DOM 조건으로 데이터와 렌더링 완료를 기다린 뒤 HTML 생성」 / 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | Frontend · 기술 | TypeScript | 케이뱅크_경험정리 19행 「TypeScript」 / 롯데호텔_경험정리 18행 「React, TypeScript, Zustand, TanStack Query 교육 자료 제작」 / 이포넷_경험정리 2행 「React, TypeScript, Vite 기반으로 화면 개발 지원」 / 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | Frontend · 기술 | Next.js | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 / 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | Frontend · 기술 | Vite | 케이뱅크_경험정리 19행 「Vite」 / 롯데호텔_경험정리 19행 「Vite 개발 서버와 빌드 스크립트, 환경 변수, Axios HTTP 클라이언트와 인터셉터, API 모킹 환경 구성」 / 이포넷_경험정리 2행 「React, TypeScript, Vite 기반으로 화면 개발 지원」 / 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | Frontend · 기술 | TanStack Query | 케이뱅크_경험정리 19행 「TanStack Query」 / 롯데호텔_경험정리 15행 「createQueryKeys로 호텔 코드, 상세 ID, 언어별 쿼리 키 관리」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | Frontend · 기술 | Zustand | 케이뱅크_경험정리 19행 「Zustand」 / 롯데호텔_경험정리 18행 「React, TypeScript, Zustand, TanStack Query 교육 자료 제작」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | Frontend · 기술 | MUI | 케이뱅크_경험정리 19행 「MUI」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 기술 그룹과 근거 프로젝트 | Frontend / 케이뱅크 / 롯데호텔 / 이포넷 / 우리은행 | 위 기술별 탭·행의 프로젝트를 묶어 표시 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 구조·빌드 · 기술 | Turborepo | 케이뱅크_경험정리 19행 「Turborepo」 / 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 구조·빌드 · 기술 | Module Federation | 케이뱅크_경험정리 19행 「Module Federation」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 구조·빌드 · 기술 | FSD | 케이뱅크_경험정리 19행 「FSD」 / 롯데호텔_경험정리 16행 「FSD 자체로 해시 안정성이나 순환 참조 완전 방지가 보장된다고 쓰지 않음」 / 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 구조·빌드 · 기술 | pnpm | 케이뱅크_경험정리 19행 「pnpm」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 구조·빌드 · 기술 | Maven | 이포넷_경험정리 5행 「Maven으로 프론트엔드와 Spring Boot 백엔드의 통합 빌드를 설정하고 GitLab CI/CD 자동 배포 환경 구축」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 구조·빌드 · 기술 | GitLab CI/CD | 이포넷_경험정리 5행 「Maven으로 프론트엔드와 Spring Boot 백엔드의 통합 빌드를 설정하고 GitLab CI/CD 자동 배포 환경 구축」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 구조·빌드 · 기술 | Docker | 케이뱅크_경험정리 19행 「Docker」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 기술 그룹과 근거 프로젝트 | 구조·빌드 / 케이뱅크 / 롯데호텔 / 이포넷 | 위 기술별 탭·행의 프로젝트를 묶어 표시 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 품질·문서 · 기술 | Storybook | 케이뱅크_경험정리 19행 「Storybook」 / 롯데호텔_경험정리 18행 「Storybook에 props Controls, 적용 코드 스니펫, 지연과 오류 및 빈 데이터 상태의 story 제공」 / 사이드프로젝트_경험정리 3행 「대상 컴포넌트 수와 일정 제약을 고려하여 테스트 코드 없이 Storybook에서 직접 UI 확인」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 품질·문서 · 기술 | Vitest | 케이뱅크_경험정리 19행 「Vitest」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 품질·문서 · 기술 | Axios-Mock-Adapter | 케이뱅크_경험정리 19행 「Axios-Mock-Adapter」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 품질·문서 · 기술 | Confluence | 케이뱅크_경험정리 19행 「Confluence」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 기술 그룹과 근거 프로젝트 | 품질·문서 / 케이뱅크 / 롯데호텔 | 위 기술별 탭·행의 프로젝트를 묶어 표시 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 그 외 · 기술 | Puppeteer | 롯데호텔_경험정리 11행 「기존 React와 S3 정적 호스팅, 일정 제약을 고려해 Puppeteer 기반 정적 HTML 생성 워크플로 구축. 공통 DOM 조건으로 데이터와 렌더링 완료를 기다린 뒤 HTML 생성」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 그 외 · 기술 | i18n | 롯데호텔_경험정리 23행 「i18n 다국어 체계, moment 기반 날짜 표시, 환율 계산 모듈, 암복호화 유틸리티, SNS 공유 기능 구현」 / 이포넷_경험정리 3행 「다국어 페이지 관리 방식 개선」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 그 외 · 기술 | Google Analytics | 롯데호텔_경험정리 4행 「웹에서는 GTM dataLayer, 앱 웹뷰에서는 Android와 iOS 네이티브 브릿지로 이벤트를 전달하도록 공통 함수 구현」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 그 외 · 기술 | Supabase | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 / 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 그 외 · 기술 | Spring Boot | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 / 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 그 외 · 기술 | C | 우리은행_경험정리 3행 「전문 필드 매핑·전문 인터페이스 추가/변경, SQL 작성, C 프로그램 개발, 거래파라미터 등록」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 그 외 · 기술 | SQL | 우리은행_경험정리 3행 「전문 필드 매핑·전문 인터페이스 추가/변경, SQL 작성, C 프로그램 개발, 거래파라미터 등록」 | 일치 | 유지 |
| project-highlights.ts · SkillGroupsSection.tsx | 기술 그룹과 근거 프로젝트 | 그 외 / 롯데호텔 / 우리은행 / 이포넷 / 개인 프로젝트 | 위 기술별 탭·행의 프로젝트를 묶어 표시 | 일치 | 유지 |
| OnePageHero.tsx | 직무 | Web Frontend Developer | 롯데호텔_경험정리 6행 「프론트엔드 공통 담당」 | 일치 | 유지 |
| OnePageHero.tsx | 담당 범위 | 롯데호텔 채널시스템과 케이뱅크 관리자 포털에서 프론트엔드 공통 담당으로 아키텍처, 개발 환경, 공통 UI·모듈, 가이드와 교육을 맡았습니다. | 롯데호텔_경험정리 6행 「공통 모듈과 UI … 개발 가이드와 교육」 / 케이뱅크_경험정리 2·3·10~12·15행 「프론트엔드 공통 담당」「MUI 공통 UI」 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 목록 건수 | 업무 5 · 개인 2 | 승인 계획의 게시 프로젝트 7건과 projects.ts 분류별 길이 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 개인 프로젝트 공통 기여 | AI와 설계를 결정·논의하고 구현 대부분은 바이브 코딩으로 진행했습니다. | 사이드프로젝트_경험정리 2행 「기획·아키텍처·기술 스택을 AI와 대화하며 결정. 구현 대부분은 바이브 코딩」 / 사이드프로젝트_경험정리 3행 「기획·아키텍처·스택을 AI와 논의해 결정, 구현 대부분은 바이브 코딩」 | 일치 | 유지 |
| OnePageHero.tsx | 탐색 | 주요 링크 / 이력서 보기 / 프로젝트 보기 / 이메일 보내기 / 소셜 미디어 링크 / (새 창) | 이력서·연락처 조건과 프로젝트 앵커 | 일치 | 유지 |
| Header.tsx | 데스크톱·모바일 | 요약 / 프로젝트 / 기술 / 타임라인 / 연락 / 이력서 / (새 창) | 섹션 앵커 5개와 이력서 링크 | 일치 | 유지 |
| ProjectOverviewSection.tsx | 제목·탐색 | 프로젝트 / 업무 프로젝트 / 업무 프로젝트 (계속) / 개인 프로젝트 / 개인 / 내 역할 / 사용 기술 / 사이트 열기 / GitHub / (새 창) / (저장소, 새 창) | 업무·개인 분류, 각 카드의 제목과 상세·외부 링크 | 일치 | 유지 |
| KeyResultsSection.tsx · ProjectTimelineSection.tsx · SkillGroupsSection.tsx | 섹션·목록 이름 | 핵심 성과 / 타임라인 / 기술 / {그룹명} 기술 | 각 섹션의 제목과 기술 그룹 접근성 이름 | 일치 | 유지 |
| OnePageHero.tsx | 작성자 | 김기현 / Kihyeon Kim | 기존 사이트의 작성자 표기(app/layout.tsx 및 Header.tsx), 경험 수치와 별개 | 일치 | 유지 |
| KeyResultsSection.tsx | 성과 묶음 제목 | 롯데호텔 채널시스템 리뉴얼 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당」 | 일치 | 유지 |
| KeyResultsSection.tsx | 롯데호텔 채널시스템 리뉴얼 · 내 역할 | 프론트엔드 공통 담당 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당」 | 일치 | 유지 |
| KeyResultsSection.tsx | 성과 묶음 제목 | 우리은행 삼성월렛머니 고도화 | 우리은행_경험정리 2·6행 「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」「카드번호 조회·자주하는 질문 개발」 | 일치 | 유지 |
| KeyResultsSection.tsx | 우리은행 삼성월렛머니 고도화 · 내 역할 | 계정계 연동 개발 / 모바일 웹뷰 기능 개발 | 우리은행_경험정리 2·6행 「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」「카드번호 조회·자주하는 질문 개발」 | 일치 | 유지 |
| KeyResultsSection.tsx | 행사 성과 묶음 제목 | 개인 프로젝트 | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」. worth-it-auction의 personal 분류. 개인 성과 묶음에는 내 역할 행이 없음 | 일치 | 유지 |

정적 출력에서 히어로 사례 링크 3개, 프로젝트 목록 사례 링크 7개, 타임라인 제목 링크 5개의 라벨·슬러그·상세 페이지를 확인했다. 롯데호텔의 두 성과는 같은 사례로 연결된다. project-highlights.ts의 groupKeyResults는 같은 href를 묶고, splitMeta와 splitList는 기존 역할과 기술 근거의 표시 단위만 나눈다. HomePage.tsx는 성과 블록의 위치가 바뀌었고, globals.css·Footer.tsx·ContactSection.tsx에는 새 화면 문구가 없다.

### 고친 항목

- src/widgets/home/model/project-highlights.ts — 개인 프로젝트별 실제 행사 이용자 → 실시간 경매 시스템의 실제 행사 이용자. 단일 사례로 묶인 히어로 성과에만 적용했다. 두 프로젝트 카드에서는 각각의 행사 규모와 사용자 진술 표기를 유지한다.

### 남은 [ ] / 보류

- 우리은행 — 웹뷰 오픈일 / 개선 후 TBT / 업무 메신저 제품명 / FAQ 공통 훅 근본 원인
- 케이뱅크 — 교육 전후 소요 시간 / 빌드 시간 변화 / 참여 인원(6명·미확인) / 열린 탭 상한(20개·30개)
- 롯데호텔 — 전환 시간 측정 환경 / 전환 배수(9배·10배) / 중복 호출 감소율(80%·약 6분의 1) / 프리렌더링 총 대상(9,000·10,000) / 온보딩·첫 PR 단축률(60%·75%) / FCP(2.7초·3초) / 체인 규모(30·36개) / 개인 기여도(45%)
- 이포넷 — SEO 후 검색 노출 변화
- Pay2.0 — 정확한 회사명 / 참여 기간 / 개인 구현 범위 / 기술 스택 / 개선 수치
- 실시간 경매 — 개발 기간 / 최대 동시 접속자 수 / 초당 요청 수
- glimpse-of-epiphany — 개발 기간 / 동시 접속자 수 / 업로드 실패율 / 작은 화면·Safari·크론 사례 개인 수정 범위

홈의 10x/80%/60% 카피는 미게시 상태다. 새로 [ ]로 대체한 배열 항목은 없다.

검증 결과 — `pnpm build` 통과(기존 img 린트 경고 6건), `npx tsc --noEmit` 통과.

## 3단계 대조 3차 — 리디자인 (2026-11-30, 기준 커밋 ed639c8)

비교 범위는 `git diff a9f5184 HEAD -- src app`이다. 승인 계획과 기존 3단계 결정을 기준으로 빌드한 홈의 본문·차트 라벨·프로젝트 링크를 확인했다. 쇼케이스는 showcase-projects.ts가 projects.ts 및 project-highlights.ts에서 조합한 값이다. 조직 전용 필드는 화면에 전달되지 않으며 네 업무 프로젝트는 짧은 이름과 제목으로 조직을 식별한다. 개인 프로젝트 두 건은 조직 표기가 없다.

| 파일 | 항목 | 사이트 표기 | 원본 근거 | 판정 | 조치 |
|---|---|---|---|---|---|
| project-highlights.ts · ProjectShowcaseStage.tsx | 사례 링크 | 우리은행 사례 보기 | 우리은행_경험정리 2행 「우리은행 삼성월렛머니 고도화. C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 · `/projects/woori-samsung-wallet-money/` |
| project-highlights.ts · ProjectShowcaseStage.tsx | 대상 조직 | 우리은행 | 우리은행_경험정리 2행 「우리은행 삼성월렛머니 고도화. C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 우리은행 · 프로젝트명 | 우리은행 삼성월렛머니 고도화 | 우리은행_경험정리 2행 「우리은행 삼성월렛머니 고도화. C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 우리은행 · 기간 | 2026.06 – 2026.12.04 (예정, 진행 중) | 우리은행_경험정리 2행 「2026.06~2026.12.04 예정 / 진행 중」·「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 우리은행 · 역할 | 계정계 연동 개발 / 모바일 웹뷰 기능 개발 | 우리은행_경험정리 2행 「2026.06~2026.12.04 예정 / 진행 중」·「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| project-highlights.ts · CareerTimelineSection.tsx | 우리은행 · 프로젝트명 | 우리은행 삼성월렛머니 고도화 | 우리은행_경험정리 2행 「우리은행 삼성월렛머니 고도화. C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 · `/projects/woori-samsung-wallet-money/` |
| project-highlights.ts · CareerTimelineSection.tsx | 우리은행 · 역할 | 계정계 연동 개발 / 모바일 웹뷰 기능 개발 | 우리은행_경험정리 2행 「2026.06~2026.12.04 예정 / 진행 중」·「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| project-highlights.ts · CareerTimelineSection.tsx | 우리은행 · 기간 | 2026.06 – 진행 중(2026.12.04 예정) | 우리은행_경험정리 2행 「2026.06~2026.12.04 예정 / 진행 중」·「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 우리은행 · 수행 내용 | 텐페이 해외 QR 결제 연동의 C 계정계 프로그램 개발, 2026.10.26 오픈 후 안정화 | 우리은행_경험정리 2·3·5행 「텐페이 연동 2026.10.26 오픈」「SQL 작성, C 프로그램 개발」「담당 계정계 프로그램 안정화」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 우리은행 · 수행 내용 | 국내 팀과 텐페이 간 기술 질의응답을 한영 양방향으로 통역 | 우리은행_경험정리 4행 「기술 질의·응답과 합의 과정의 양방향 통번역 담당」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 우리은행 · 수행 내용 | 진행 중인 모바일 웹뷰 리뉴얼에서 카드번호 조회와 FAQ 개발 | 우리은행_경험정리 6·8·11행 「카드번호 조회·자주하는 질문 개발」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 사례 링크 | 케이뱅크 사례 보기 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 · `/projects/kbank-admin-portal/` |
| project-highlights.ts · ProjectShowcaseStage.tsx | 대상 조직 | 케이뱅크 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 케이뱅크 · 프로젝트명 | 케이뱅크 서비스 관리자 포털 구축 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 케이뱅크 · 기간 | 2025.12 – 2026.05 | 케이뱅크_경험정리 2행 「2025.12~2026.05」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 케이뱅크 · 역할 | 프론트엔드 공통 담당 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| project-highlights.ts · CareerTimelineSection.tsx | 케이뱅크 · 프로젝트명 | 케이뱅크 서비스 관리자 포털 구축 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 · `/projects/kbank-admin-portal/` |
| project-highlights.ts · CareerTimelineSection.tsx | 케이뱅크 · 역할 | 프론트엔드 공통 담당 | 케이뱅크_경험정리 2행 「케이뱅크 서비스 관리자 포털 구축. 프론트엔드 공통 담당. 아키텍처·개발 환경·MDI·교육·개발 가이드·MR 코드 리뷰 및 승인 수행.」 | 일치 | 유지 |
| project-highlights.ts · CareerTimelineSection.tsx | 케이뱅크 · 기간 | 2025.12 – 2026.05 | 케이뱅크_경험정리 2행 「2025.12~2026.05」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 케이뱅크 · 구조 | Turborepo로 업무 앱과 공유 패키지를 분리하고 Module Federation으로 업무 앱을 런타임에 통합 | 케이뱅크_경험정리 3·26·28행 「공통 packages 분리」「업무별로 나눈 앱을 하나의 포털 레이아웃에서 통합」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 케이뱅크 · 수행 내용 | MDI 탭 전환 시 기존 화면을 마운트한 채 숨겨 입력값과 조회 상태 유지 | 케이뱅크_경험정리 5행 「열린 화면을 계속 마운트하고 비활성 화면은 CSS display:none으로 숨김」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 케이뱅크 · 수행 내용 | Confluence 가이드·실습으로 운영 개발자 교육, MR에서 구조와 훅 사용을 리뷰하고 승인 | 케이뱅크_경험정리 10~12행 「실습을 위한 Confluence 자료」「MR 코드 리뷰와 승인」「구조 위반 및 … React 훅 오사용」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 사례 링크 | 롯데호텔 사례 보기 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 · `/projects/lotte-hotel-renewal/` |
| project-highlights.ts · ProjectShowcaseStage.tsx | 대상 조직 | 롯데호텔 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 롯데호텔 · 프로젝트명 | 롯데호텔 채널시스템 리뉴얼 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 롯데호텔 · 기간 | 2024.04 – 2025.05 | 롯데호텔_경험정리 6행 「2024.04.08~2025.05.13 (노션 기재)」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 롯데호텔 · 역할 | 프론트엔드 공통 담당 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| project-highlights.ts · CareerTimelineSection.tsx | 롯데호텔 · 프로젝트명 | 롯데호텔 채널시스템 리뉴얼 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 · `/projects/lotte-hotel-renewal/` |
| project-highlights.ts · CareerTimelineSection.tsx | 롯데호텔 · 역할 | 프론트엔드 공통 담당 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당. 아키텍처, 개발 및 빌드 환경, 공통 모듈과 UI, 앱 브릿지, 개발 가이드와 교육 수행」 | 일치 | 유지 |
| project-highlights.ts · CareerTimelineSection.tsx | 롯데호텔 · 기간 | 2024.04 – 2025.05 | 롯데호텔_경험정리 6행 「2024.04.08~2025.05.13 (노션 기재)」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 롯데호텔 · 수행 내용 | Puppeteer 프리렌더링으로 기존 React·S3 정적 호스팅에서 검색용 HTML 제공, 처리량 250→2,000페이지/시간 | 롯데호텔_경험정리 11·12행 「기존 React와 S3 정적 호스팅」「Puppeteer 기반 정적 HTML」「시간당 250페이지에서 2,000페이지」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 롯데호텔 · 수행 내용 | 링크 호버 시 청크를 미리 불러와 적용 화면 전환 2s→200ms(측정 환경 [ ]) | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크」「2초에서 200ms」「측정 환경과 반복 횟수 미확인」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 롯데호텔 · 수행 내용 | 호텔·언어별 쿼리 키와 갱신 주기 관리, Storybook에 사용 예제와 오류·빈 데이터 상태 제공 | 롯데호텔_경험정리 15·18행 「호텔 코드, 상세 ID, 언어별 쿼리 키」「staleTime과 폴링 정책」「지연과 오류 및 빈 데이터 상태」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 사례 링크 | 이포넷 사례 보기 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 · `/projects/e4net-homepage-renewal/` |
| project-highlights.ts · ProjectShowcaseStage.tsx | 대상 조직 | 이포넷 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 이포넷 · 프로젝트명 | 이포넷 홈페이지 리뉴얼 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 이포넷 · 기간 | 2023.10 – 2023.11 | 이포넷_경험정리 2행 「2023.10 ~ 2023.11」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 이포넷 · 역할 | 프론트엔드 구조·개발 환경 담당 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| project-highlights.ts · CareerTimelineSection.tsx | 이포넷 · 프로젝트명 | 이포넷 홈페이지 리뉴얼 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 · `/projects/e4net-homepage-renewal/` |
| project-highlights.ts · CareerTimelineSection.tsx | 이포넷 · 역할 | 프론트엔드 구조·개발 환경 담당 | 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| project-highlights.ts · CareerTimelineSection.tsx | 이포넷 · 기간 | 2023.10 – 2023.11 | 이포넷_경험정리 2행 「2023.10 ~ 2023.11」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 이포넷 · 수행 내용 | 한국어·영어·중국어 페이지의 중복 레이아웃을 공통 컴포넌트와 언어별 Properties로 분리 | 이포넷_경험정리 3행 「한국어, 영어, 중국어」「공통 React 컴포넌트와 언어별 Properties 파일로 분리」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 이포넷 · 수행 내용 | Maven 통합 빌드와 GitLab CI/CD 자동 배포 구성 | 이포넷_경험정리 5행 「Maven으로 … 통합 빌드를 설정하고 GitLab CI/CD 자동 배포 환경 구축」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 이포넷 · 수행 내용 | 헤더·푸터 담당 | 이포넷_경험정리 4행 「헤더와 푸터 등 공통 영역을 담당」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 사례 링크 | Pay2.0 사례 보기 | 롯데호텔_경험정리 28행 「Pay2.0 폴더 구조 경험과 FSD 도입 계기」 · 경험 리스트업 12행 「계약직/파견직」 | 일치 | 유지 · `/projects/sectanine-pay2/` |
| project-highlights.ts · ProjectShowcaseStage.tsx | Pay2.0 조직명 | 화면 생략 (모델 [ ]) | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」에 업무 맥락만 기재. 회사명 미확인 | 보류 | SPC는 불릿의 업무 맥락에만 사용 |
| ProjectShowcaseStage.tsx | Pay2.0 · 프로젝트명 | Pay2.0 | 롯데호텔_경험정리 28행 「Pay2.0 폴더 구조 경험과 FSD 도입 계기」 · 경험 리스트업 12행 「계약직/파견직」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | Pay2.0 · 역할 | 관리자 페이지 / 웹뷰 / MDI | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」 | 일치 | 유지 |
| project-highlights.ts · CareerTimelineSection.tsx | Pay2.0 · 프로젝트명 | Pay2.0 | 롯데호텔_경험정리 28행 「Pay2.0 폴더 구조 경험과 FSD 도입 계기」 · 경험 리스트업 12행 「계약직/파견직」 | 일치 | 유지 · `/projects/sectanine-pay2/` |
| project-highlights.ts · CareerTimelineSection.tsx | Pay2.0 · 역할 | 관리자 페이지 / 웹뷰 / MDI | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」 | 일치 | 유지 |
| project-highlights.ts · CareerTimelineSection.tsx · ProjectShowcaseStage.tsx | Pay2.0 · 기간 | 기간 [ ] | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」에 기간 없음 | 보류 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | Pay2.0 · 수행 내용 | SPC 관리자 페이지·웹뷰·MDI 개발 경험 | 경험 리스트업 12행 「spc 관리자페이지, 웹뷰, mdi」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | Pay2.0 · 수행 내용 | 업무·공통 코드가 섞인 폴더 구조 회고가 이후 롯데호텔 FSD 도입의 계기 | 롯데호텔_경험정리 28행 「업무 코드와 공통 코드가 섞이고」「이를 개선하려 롯데호텔에서 FSD 도입」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 사례 링크 | 실시간 경매 시스템 사례 보기 | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」 | 일치 | 유지 · `/projects/worth-it-auction/` |
| ProjectShowcaseStage.tsx | 실시간 경매 시스템 · 프로젝트명 | 실시간 경매 시스템 | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 실시간 경매 시스템 · 역할 | 기획·설계(AI와 공동 결정) / 바이브 코딩 | 사이드프로젝트_경험정리 2행 「구현 대부분은 바이브 코딩」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 실시간 경매 시스템 · 수행 내용 | 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황 표시 | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」「각자 휴대폰, 현장 대형 TV 활용」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 실시간 경매 시스템 · 수행 내용 | 기획·아키텍처·스택은 AI와 함께 결정, 구현 대부분은 바이브 코딩 | 사이드프로젝트_경험정리 2행 「기획·아키텍처·기술 스택을 AI와 대화하며 결정. 구현 대부분은 바이브 코딩」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 실시간 경매 시스템 · 수행 내용 | 실제 행사 이용자 약 150~200명(사용자 진술) | 사이드프로젝트_경험정리 2행 「실제 행사에서 약150~200명 이용(사용자 진술, 2026-11-05)」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | 사례 링크 | glimpse-of-epiphany 사례 보기 | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 · `/projects/glimpse-of-epiphany/` |
| ProjectShowcaseStage.tsx | glimpse-of-epiphany · 프로젝트명 | glimpse-of-epiphany | 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | glimpse-of-epiphany · 역할 | 기획·설계(AI와 논의) / CSS 작업 / 검증 | 사이드프로젝트_경험정리 3행 「사용자: 기획·아키텍처·스택을 AI와 논의해 결정, 구현 대부분은 바이브 코딩」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | glimpse-of-epiphany · 수행 내용 | 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리 | 사이드프로젝트_경험정리 3행 「각자 휴대폰으로 사진 업로드, 프로젝터에 사진 표시, 관리자는 노트북 사용」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | glimpse-of-epiphany · 수행 내용 | 레이아웃·컴포넌트 CSS를 직접 작성하고, iOS 카카오톡 업로드 실패 수정을 재업로드로 검증 | 사이드프로젝트_경험정리 3·4행 「레이아웃·컴포넌트 CSS 직접 작업」「Claude가 원인 분석 및 코드 수정 → 본인이 다시 업로드하여 동작 확인」 | 일치 | 유지 |
| project-highlights.ts · ProjectShowcaseStage.tsx | glimpse-of-epiphany · 수행 내용 | 실제 행사 이용자 약 150~200명(사용자 진술) | 사이드프로젝트_경험정리 3행 「실제 행사에서 약150~200명 이용(사용자 진술, 2026-11-05)」 | 일치 | 유지 |
| AchievementCardsSection.tsx | 값 | 250 → 2,000 | 롯데호텔_경험정리 11·12행 「기존 React와 S3 정적 호스팅」「Puppeteer 기반 정적 HTML」「시간당 250페이지에서 2,000페이지」 · 두 자료의 처리량 약 8배, 실행 로그 미확인 | 일치 | 유지 |
| AchievementCardsSection.tsx | 대상·단위 | 롯데호텔 Puppeteer 프리렌더링 처리량(페이지/시간, 약 8배) | 롯데호텔_경험정리 11·12행 「기존 React와 S3 정적 호스팅」「Puppeteer 기반 정적 HTML」「시간당 250페이지에서 2,000페이지」 · 두 자료의 처리량 약 8배, 실행 로그 미확인 | 일치 | 유지 |
| AchievementCardsSection.tsx | 근거 한계 | 상세 자료 기재 기준 | 롯데호텔_경험정리 11·12행 「기존 React와 S3 정적 호스팅」「Puppeteer 기반 정적 HTML」「시간당 250페이지에서 2,000페이지」 · 두 자료의 처리량 약 8배, 실행 로그 미확인 | 일치 | 유지 |
| AchievementCardsSection.tsx | 사례 링크 | 롯데호텔 사례 보기 | 롯데호텔_경험정리 11·12행 「기존 React와 S3 정적 호스팅」「Puppeteer 기반 정적 HTML」「시간당 250페이지에서 2,000페이지」 · 두 자료의 처리량 약 8배, 실행 로그 미확인 | 일치 | 유지 · `/projects/lotte-hotel-renewal/` |
| AchievementCardsSection.tsx | 값 | 2s → 200ms | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크」「2초에서 200ms」「측정 환경과 반복 횟수 미확인」 | 일치 | 유지 |
| AchievementCardsSection.tsx | 대상·단위 | 롯데호텔 링크 호버 청크 프리로딩 적용 화면의 전환 시간 | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크」「2초에서 200ms」「측정 환경과 반복 횟수 미확인」 | 일치 | 유지 |
| AchievementCardsSection.tsx | 근거 한계 | 측정 환경 [ ] | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크」「2초에서 200ms」「측정 환경과 반복 횟수 미확인」 | 보류 | 유지 |
| AchievementCardsSection.tsx | 사례 링크 | 롯데호텔 사례 보기 | 롯데호텔_경험정리 8행 「링크 호버 시 대상 페이지 청크」「2초에서 200ms」「측정 환경과 반복 횟수 미확인」 | 일치 | 유지 · `/projects/lotte-hotel-renewal/` |
| AchievementCardsSection.tsx | 값 | 2026.10.26 | 우리은행_경험정리 2·3·5행 「텐페이 연동 2026.10.26 오픈」「SQL 작성, C 프로그램 개발」「담당 계정계 프로그램 안정화」 | 일치 | 유지 |
| AchievementCardsSection.tsx | 대상·단위 | 우리은행 텐페이 해외 QR 결제 연동 오픈 | 우리은행_경험정리 2·3·5행 「텐페이 연동 2026.10.26 오픈」「SQL 작성, C 프로그램 개발」「담당 계정계 프로그램 안정화」 | 일치 | 유지 |
| AchievementCardsSection.tsx | 사례 링크 | 우리은행 사례 보기 | 우리은행_경험정리 2·3·5행 「텐페이 연동 2026.10.26 오픈」「SQL 작성, C 프로그램 개발」「담당 계정계 프로그램 안정화」 | 일치 | 유지 · `/projects/woori-samsung-wallet-money/` |
| AchievementCardsSection.tsx | 값 | 약 150~200명 | 사이드프로젝트_경험정리 2행 「실제 행사에서 약150~200명 이용」(사용자 진술). 성과 묶음의 href는 실시간 경매 1건. | 일치 | 유지 |
| AchievementCardsSection.tsx | 대상·단위 | 실시간 경매 시스템의 실제 행사 이용자 | 사이드프로젝트_경험정리 2행 「실제 행사에서 약150~200명 이용」(사용자 진술). 성과 묶음의 href는 실시간 경매 1건. | 일치 | 2차 수정값 유지 |
| AchievementCardsSection.tsx | 근거 한계 | 사용자 진술 | 사이드프로젝트_경험정리 2행 「실제 행사에서 약150~200명 이용」(사용자 진술). 성과 묶음의 href는 실시간 경매 1건. | 일치 | 유지 |
| AchievementCardsSection.tsx | 사례 링크 | 실시간 경매 시스템 사례 보기 | 사이드프로젝트_경험정리 2행 「실제 행사에서 약150~200명 이용」(사용자 진술). 성과 묶음의 href는 실시간 경매 1건. | 일치 | 유지 · `/projects/worth-it-auction/` |
| ToolkitSection.tsx | Frontend · 기술 | React | 케이뱅크_경험정리 19행 「React」 / 롯데호텔_경험정리 11행 「기존 React와 S3 정적 호스팅, 일정 제약을 고려해 Puppeteer 기반 정적 HTML 생성 워크플로 구축. 공통 DOM 조건으로 데이터와 렌더링 완료를 기다린 뒤 HTML 생성」 / 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| ToolkitSection.tsx | Frontend · 기술 | TypeScript | 케이뱅크_경험정리 19행 「TypeScript」 / 롯데호텔_경험정리 18행 「React, TypeScript, Zustand, TanStack Query 교육 자료 제작」 / 이포넷_경험정리 2행 「React, TypeScript, Vite 기반으로 화면 개발 지원」 / 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| ToolkitSection.tsx | Frontend · 기술 | Next.js | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 / 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| ToolkitSection.tsx | Frontend · 기술 | Vite | 케이뱅크_경험정리 19행 「Vite」 / 롯데호텔_경험정리 19행 「Vite 개발 서버와 빌드 스크립트, 환경 변수, Axios HTTP 클라이언트와 인터셉터, API 모킹 환경 구성」 / 이포넷_경험정리 2행 「React, TypeScript, Vite 기반으로 화면 개발 지원」 / 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| ToolkitSection.tsx | Frontend · 기술 | TanStack Query | 케이뱅크_경험정리 19행 「TanStack Query」 / 롯데호텔_경험정리 15행 「createQueryKeys로 호텔 코드, 상세 ID, 언어별 쿼리 키 관리」 | 일치 | 유지 |
| ToolkitSection.tsx | Frontend · 기술 | Zustand | 케이뱅크_경험정리 19행 「Zustand」 / 롯데호텔_경험정리 18행 「React, TypeScript, Zustand, TanStack Query 교육 자료 제작」 | 일치 | 유지 |
| ToolkitSection.tsx | Frontend · 기술 | MUI | 케이뱅크_경험정리 19행 「MUI」 | 일치 | 유지 |
| ToolkitSection.tsx | 기술 그룹과 근거 프로젝트 | Frontend / 케이뱅크 / 롯데호텔 / 이포넷 / 우리은행 | 위 기술별 탭·행의 프로젝트를 묶어 표시 | 일치 | 유지 |
| ToolkitSection.tsx | 구조·빌드 · 기술 | Turborepo | 케이뱅크_경험정리 19행 「Turborepo」 / 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| ToolkitSection.tsx | 구조·빌드 · 기술 | Module Federation | 케이뱅크_경험정리 19행 「Module Federation」 | 일치 | 유지 |
| ToolkitSection.tsx | 구조·빌드 · 기술 | FSD | 케이뱅크_경험정리 19행 「FSD」 / 롯데호텔_경험정리 16행 「FSD 자체로 해시 안정성이나 순환 참조 완전 방지가 보장된다고 쓰지 않음」 / 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| ToolkitSection.tsx | 구조·빌드 · 기술 | pnpm | 케이뱅크_경험정리 19행 「pnpm」 | 일치 | 유지 |
| ToolkitSection.tsx | 구조·빌드 · 기술 | Maven | 이포넷_경험정리 5행 「Maven으로 프론트엔드와 Spring Boot 백엔드의 통합 빌드를 설정하고 GitLab CI/CD 자동 배포 환경 구축」 | 일치 | 유지 |
| ToolkitSection.tsx | 구조·빌드 · 기술 | GitLab CI/CD | 이포넷_경험정리 5행 「Maven으로 프론트엔드와 Spring Boot 백엔드의 통합 빌드를 설정하고 GitLab CI/CD 자동 배포 환경 구축」 | 일치 | 유지 |
| ToolkitSection.tsx | 구조·빌드 · 기술 | Docker | 케이뱅크_경험정리 19행 「Docker」 | 일치 | 유지 |
| ToolkitSection.tsx | 기술 그룹과 근거 프로젝트 | 구조·빌드 / 케이뱅크 / 롯데호텔 / 이포넷 | 위 기술별 탭·행의 프로젝트를 묶어 표시 | 일치 | 유지 |
| ToolkitSection.tsx | 품질·문서 · 기술 | Storybook | 케이뱅크_경험정리 19행 「Storybook」 / 롯데호텔_경험정리 18행 「Storybook에 props Controls, 적용 코드 스니펫, 지연과 오류 및 빈 데이터 상태의 story 제공」 / 사이드프로젝트_경험정리 3행 「대상 컴포넌트 수와 일정 제약을 고려하여 테스트 코드 없이 Storybook에서 직접 UI 확인」 | 일치 | 유지 |
| ToolkitSection.tsx | 품질·문서 · 기술 | Vitest | 케이뱅크_경험정리 19행 「Vitest」 | 일치 | 유지 |
| ToolkitSection.tsx | 품질·문서 · 기술 | Axios-Mock-Adapter | 케이뱅크_경험정리 19행 「Axios-Mock-Adapter」 | 일치 | 유지 |
| ToolkitSection.tsx | 품질·문서 · 기술 | Confluence | 케이뱅크_경험정리 19행 「Confluence」 | 일치 | 유지 |
| ToolkitSection.tsx | 기술 그룹과 근거 프로젝트 | 품질·문서 / 케이뱅크 / 롯데호텔 | 위 기술별 탭·행의 프로젝트를 묶어 표시 | 일치 | 유지 |
| ToolkitSection.tsx | 그 외 · 기술 | Puppeteer | 롯데호텔_경험정리 11행 「기존 React와 S3 정적 호스팅, 일정 제약을 고려해 Puppeteer 기반 정적 HTML 생성 워크플로 구축. 공통 DOM 조건으로 데이터와 렌더링 완료를 기다린 뒤 HTML 생성」 | 일치 | 유지 |
| ToolkitSection.tsx | 그 외 · 기술 | i18n | 롯데호텔_경험정리 23행 「i18n 다국어 체계, moment 기반 날짜 표시, 환율 계산 모듈, 암복호화 유틸리티, SNS 공유 기능 구현」 / 이포넷_경험정리 3행 「다국어 페이지 관리 방식 개선」 | 일치 | 유지 |
| ToolkitSection.tsx | 그 외 · 기술 | Google Analytics | 롯데호텔_경험정리 4행 「웹에서는 GTM dataLayer, 앱 웹뷰에서는 Android와 iOS 네이티브 브릿지로 이벤트를 전달하도록 공통 함수 구현」 | 일치 | 유지 |
| ToolkitSection.tsx | 그 외 · 기술 | Supabase | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 / 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| ToolkitSection.tsx | 그 외 · 기술 | Spring Boot | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 / 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| ToolkitSection.tsx | 그 외 · 기술 | C | 우리은행_경험정리 3행 「전문 필드 매핑·전문 인터페이스 추가/변경, SQL 작성, C 프로그램 개발, 거래파라미터 등록」 | 일치 | 유지 |
| ToolkitSection.tsx | 그 외 · 기술 | SQL | 우리은행_경험정리 3행 「전문 필드 매핑·전문 인터페이스 추가/변경, SQL 작성, C 프로그램 개발, 거래파라미터 등록」 | 일치 | 유지 |
| ToolkitSection.tsx | 기술 그룹과 근거 프로젝트 | 그 외 / 롯데호텔 / 우리은행 / 이포넷 / 개인 프로젝트 | 위 기술별 탭·행의 프로젝트를 묶어 표시 | 일치 | 유지 |
| LayeredHero.tsx | 직무 | Web Frontend Developer | 롯데호텔_경험정리 6행 「프론트엔드 공통 담당」 | 일치 | 유지 |
| IntroResultsSection.tsx (홈 미사용) | 담당 범위 | 롯데호텔 채널시스템과 케이뱅크 관리자 포털에서 프론트엔드 공통 담당으로 아키텍처, 개발 환경, 공통 UI·모듈, 가이드와 교육을 맡았습니다. | 롯데호텔_경험정리 6행 「공통 모듈과 UI … 개발 가이드와 교육」 / 케이뱅크_경험정리 2·3·10~12·15행 「프론트엔드 공통 담당」「MUI 공통 UI」 | 일치 | 유지 |
| LayeredHero.tsx · Footer.tsx | 작성자 | 김기현 / Kihyeon Kim | 기존 사이트의 작성자 표기(app/layout.tsx 및 Header.tsx), 경험 수치와 별개 | 일치 | 유지 |
| AchievementCardsSection.tsx | 성과 카드 프로젝트명 | 롯데호텔 채널시스템 리뉴얼 | 롯데호텔_경험정리 6행 「롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당」 | 일치 | 유지 |
| AchievementCardsSection.tsx | 성과 카드 프로젝트명 | 우리은행 삼성월렛머니 고도화 | 우리은행_경험정리 2·6행 「C 계정계 텐페이 연동 및 모바일 웹뷰 고도화 참여」「카드번호 조회·자주하는 질문 개발」 | 일치 | 유지 |
| AchievementCardsSection.tsx | 행사 성과 카드 프로젝트명 | 개인 프로젝트 | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」. worth-it-auction의 personal 분류. 개인 성과 묶음에는 내 역할 행이 없음 | 일치 | 유지 |
| showcase-projects.ts | 개인 프로젝트 기간 | 실시간 경매 시스템 및 glimpse-of-epiphany 각각 기간 [ ] | 사이드프로젝트_경험정리 2·3행에 개발 기간 미기재 | 보류 | 유지 |
| ProjectShowcaseStage.tsx | 목록·역할·이미지 | 프로젝트 / 역할 / 주요 성과 / {제목} 화면 / 01 / 07부터 07 / 07까지 | projects.ts의 7개 slug를 한 번씩 표시. 롯데호텔이 첫 번째이며 번호는 목록 순번 | 일치 | 유지 |
| LayeredHero.tsx | 소개 | 화면 한 장 뒤의 구조를 만드는 프론트엔드 개발자입니다. | 케이뱅크_경험정리 2·3행 「프론트엔드 공통 담당」「실제 구조를 설계·구축」 | 일치 | 유지 |
| hero-layers.ts · LayeredHero.tsx | 레이어 | 공유 컴포넌트 / 공통 UI 컴포넌트와 Storybook 가이드 | 케이뱅크_경험정리 10·15행 「Storybook을 활용한 컴포넌트 문서화」「MUI 공통 UI」 | 일치 | 유지 |
| hero-layers.ts · LayeredHero.tsx | 레이어 | 데이터 / TanStack Query 데이터 캐싱, Axios 인터셉터의 마스킹 해제 흐름 | 케이뱅크_경험정리 15·23·24행 「TanStack Query 캐싱」「Axios 요청 인터셉터」「Axios 응답 인터셉터」 | 일치 | 유지 |
| hero-layers.ts · LayeredHero.tsx | 레이어 | 라우팅과 탭 / MDI 탭, IsolatedRouter로 탭별 라우팅 격리 | 케이뱅크_경험정리 7행 「상위 라우팅 컨텍스트를 분리」. IsolatedRouter는 사용자 명명 | 일치 | 유지 |
| hero-layers.ts · LayeredHero.tsx | 레이어 | 앱 셸 / Module Federation 관리자 포털, Turborepo·pnpm 모노레포 | 케이뱅크_경험정리 2·3행 「서비스 관리자 포털」「Turborepo·Module Federation」「pnpm 환경 활용」 | 일치 | 유지 |
| result-charts.ts · ResultChart.tsx | 처리량 막대 | 이전 250 / 이후 2,000 / 페이지/시간 | 롯데호텔_경험정리 12행 「시간당 250페이지에서 2,000페이지」 | 일치 | 유지 |
| result-charts.ts · ResultChart.tsx | 전환 시간 막대 | 이전 2s / 이후 200ms | 롯데호텔_경험정리 8행 「2초에서 200ms」. 막대 높이는 2,000ms와 200ms | 일치 | 유지 |
| result-charts.ts · ResultChart.tsx | 경매 범위 | 150명 / 200명 | 사이드프로젝트_경험정리 2행 「실제 행사에서 약150~200명 이용」. 누적 막대의 차이 50은 길이 계산에만 사용 | 일치 | 유지 |
| AchievementCardsSection.tsx | GSAP 최종값 | 250 / 2,000 / 2s / 200ms / 150명 / 200명 | 위 세 차트의 display·min·max → data-count → onComplete의 ko-KR 최종 문자열. 단위는 별도 텍스트 | 일치 | 유지 |
| app/layout.tsx · Footer.tsx | 메타데이터·푸터 | 김기현 - Web Frontend Developer / 롯데호텔 채널시스템과 케이뱅크 관리자 포털의 프론트엔드 공통 개발을 담당한 김기현의 포트폴리오 / 같은 경력의 푸터 문장 | 기존 작성자 표기 및 롯데호텔_경험정리 6행·케이뱅크_경험정리 2행 「프론트엔드 공통 담당」 | 일치 | 유지 |
| CareerTimelineSection.tsx · Header.tsx · Footer.tsx | 경력 제목·탐색 | EXPERIENCES / 타임라인 | 리디자인 표기 결정. 헤더·푸터 모두 #timeline | 디자인 결정 | 유지 |
| Header.tsx · Footer.tsx · LayeredHero.tsx | 탐색·서명 | 홈 / 요약 / 프로젝트 / 기술 / 연락하기 / 메뉴: 현재 항목 / 메뉴 닫기 / 이력서 보기 / 프로젝트 보기 / 이메일 보내기 / (새 창) / © 2026 Kihyeon Kim | 해당 섹션 앵커와 등록된 링크, 기존 영문 이름, 빌드 시점의 연도 | 일치 | 유지 |
| ContactLinksSection.tsx · ContactBandSection.tsx | 연락 | 연락 / 이메일 보내기 / GitHub / LinkedIn / 블로그 / 이력서 보기 / (새 창). 띠의 연락하기 / 이메일과 프로필 링크를 연락 섹션에 모았습니다. / 연락 섹션으로 이동 | 등록된 연락처·프로필·이력서에 대응. ContactBandSection은 홈 미사용 | 일치 | 유지 |
| AchievementCardsSection.tsx · ToolkitSection.tsx · backdrop-stage.ts | 표제·장식 | Key Performances / 핵심 성과 / Tech Stack / 기술 / 기술별 이니셜 | 섹션 표제 및 각 기술명에서 파생한 글자. backdrop-stage는 위치·크기·농도만 계산 | 디자인 결정 | 유지 |
| app/layout.tsx · LayeredHero.tsx · IntroResultsSection.tsx | 안내 | 본문 바로가기 / 화면 한 장을 이루는 레이어와 맡은 일 / 소개 | 본문 앵커와 네 레이어 목록에 대응. 소개는 홈 미사용 컴포넌트 제목 | 일치 | 유지 |

### 고친 항목 (파일: 전 → 후)

사이트 문자열 수정 없음. 기존 대조에서 바로잡은 케이뱅크 구조와 경매 이용자 귀속을 현행 화면에서 재확인했다.

### 디자인 쪽 조치 필요

없음. 차트 입력과 표시에는 전후 두 값 또는 범위 양 끝만 있다. 날짜 카드는 단일 오픈일이다. 시계열·추세선·툴팁 중간 관측값은 없고 카운트업 도중의 정수는 GSAP 보간값이다. 사용된 bklit 막대에서 추가 측정 문구가 출력되지 않는다.

### 남은 [ ] / 보류

- 우리은행 — 웹뷰 오픈일 / 개선 후 TBT / 업무 메신저 제품명 / FAQ 공통 훅 근본 원인
- 케이뱅크 — 교육 전후 소요 시간 / 빌드 시간 변화 / 참여 인원(6명·미확인) / 열린 탭 상한(20개·30개)
- 롯데호텔 — 전환 시간 측정 환경 / 전환 배수(9배·10배) / 중복 호출 감소율(80%·약 6분의 1) / 프리렌더링 총 대상(9,000·10,000) / 온보딩·첫 PR 단축률(60%·75%) / FCP(2.7초·3초) / 체인 규모(30·36개) / 개인 기여도(45%)
- 이포넷 — SEO 후 검색 노출 변화
- Pay2.0 — 정확한 회사명 / 참여 기간 / 개인 구현 범위 / 기술 스택 / 개선 수치
- 실시간 경매 — 개발 기간 / 최대 동시 접속자 수 / 초당 요청 수
- glimpse-of-epiphany — 개발 기간 / 동시 접속자 수 / 업로드 실패율 / 작은 화면·Safari·크론 사례 개인 수정 범위

홈의 10x/80%/60% 카피는 미게시 상태다. 새로 [ ]로 대체한 배열 항목은 없다.

게시된 홈과 프로젝트 상세 HTML에서 위 보류 성과의 확정 표기 및 ‘2세대’ 표기는 발견되지 않았다.

검증 결과 — `pnpm build` 통과(기존 img 경고 6건), `npx tsc --noEmit` 통과.

## 4단계 최종 QA (리디자인, 2026-11-30 23:20 KST, 기준 커밋 2521594)

### 환경
- 브랜치 `pipeline/20261130-redesign`, 워크트리 `/workspace/portfolio-redesign`, HEAD `2521594`
- `GITHUB_ACTIONS=true pnpm build`로 basePath `/portfolio` 정적 출력(`out`)을 `http://127.0.0.1:8080/portfolio/`로 서빙
- Playwright(Chromium headless), 뷰포트 390×844, 1024×768, 1440×900
- 원본 결과: `/workspace/portfolio-qa/redesign-2521594/qa-results.json`, 스크린샷 같은 폴더

### 빌드 / 타입 / lint
| 항목 | 결과 |
| --- | --- |
| build | 통과. `/` First Load JS 306 kB, `/projects/[slug]` 197 kB |
| tsc --noEmit | 오류 0 |
| lint | 오류 0, 경고 6(기존 no-img-element) |

### 페이지별 결과 (10개 경로 × 3개 뷰포트)
대상: `/`, `/404.html`, `/404/`, 상세 7개(lotte-hotel-renewal, woori-samsung-wallet-money, kbank-admin-portal, e4net-homepage-renewal, sectanine-pay2, worth-it-auction, glimpse-of-epiphany)

| 항목 | 결과 |
| --- | --- |
| 콘솔 에러 / pageerror | 0 |
| 실패한 네트워크 요청 | 0 |
| 가로 스크롤 / 뷰포트 밖 요소 | 0 |
| 본문 바로가기와 `main` | 전 페이지 있음 |
| 내부 링크 10개 | 모두 200 |
| 삭제된 상세 경로 7개 | 모두 404(의도대로) |
| 콘솔 경고 | 메인만. `THREE.Clock` deprecated 경고, WebGL 드라이버 성능 메시지(모바일) |

### 앵커 이동
- 1024와 1440의 글래스 내비, 390의 메뉴에서 요약·프로젝트·기술·타임라인, 그리고 연락하기 버튼으로 이동하면 해당 섹션 상단에 도착하고 스크롤 스파이 표시가 맞게 바뀜(3.5초 대기 후 측정).
- 자동 측정(0.8초 대기)에서는 부드러운 스크롤이 끝나기 전에 재서 차이가 크게 나왔으며, 재측정으로 오탐 확인.
- 상세 페이지 헤더의 홈 링크와 390의 「프로젝트 목록으로」는 `/portfolio/` 기준으로 정상 이동.

### 외부 링크
| 링크 | 결과 |
| --- | --- |
| 이력서 Google Drive | 통과. 로그인 없는 브라우저에서 `drive.google.com/file/d/.../view`로 열리고 제목 「Frontend Developer_김기현_이력서.pdf」. Google 로그인 화면으로 리다이렉트되지 않음(오전 실행에서는 로그인 화면으로 넘어갔음) |
| GitHub 프로필, 저장소 2개, 블로그, 롯데호텔, 해피포인트, worth-it-auction 데모 | 200 |
| LinkedIn | 999(봇 차단, 확인 불가) |
| 이포넷 | 요청 403, 브라우저 재확인 200 |

### 겹침 검사 판정
- 메인: 글래스 내비 링크와 히어로 캔버스, 내비 링크끼리 같은 위치로 잡힌 항목은 리퀴드 글래스용 장식 복제본(`aria-hidden`, `inert`)과 배경 캔버스라 문제 아님.
- 상세: 하단 sticky 내비가 `translate-y-full`로 화면 밖에 있는 상태가 카드와 겹친 것으로 잡힘. 실제로는 보이지 않으므로 오탐.

### 판정
막는 이슈 없음. 디자인·개발 봇과 경험 정리 봇에 되돌릴 항목 없음.

### 관찰 (막는 이슈 아님)
- 메인 First Load JS 306 kB(이전 원페이지 대비 큼).
- `THREE.Clock` deprecated 경고는 라이브러리 내부 경고.
- 굴절 효과는 Chromium 전용이라는 2단계 메모는 이번 점검(Chromium)으로는 확인 범위 밖.
- 빈 이미지 카드 4개(우리은행, 케이뱅크, Pay2.0, glimpse-of-epiphany)는 사용자 이미지 대기.

## 3단계 대조 4차 — 리디자인 10·11차 (2026-12-01, 기준 커밋 567aed7)

대조 범위는 `2521594..567aed7 -- src app`의 화면 문구·데이터와 지정한 신규 MDX 7개 전문이다. 판정에서 시트 근거와 기존 사이트 자체 기록을 구분했다. 승인 계획의 7개 삭제 후보가 이번 화면에 다시 포함되어 있으므로, 카드와 경로는 유지하고 근거가 없는 성과 표현을 수정했다.

### 카드와 상세 경로

| 파일 | 항목 | 사이트 표기 | 원본 근거 | 판정 | 조치 |
|---|---|---|---|---|---|
| projects.ts · woori-samsung-wallet-money.mdx | 이름 | 우리은행 삼성월렛머니 고도화 | 우리은행_경험정리 2~11행 「C 계정계」「카드번호 조회·자주하는 질문」 | 일치 | 유지 |
| projects.ts · woori-samsung-wallet-money.mdx | 소개 | 텐페이 해외 QR 결제 연동의 C 계정계 프로그램을 개발하고 오픈 후 안정화를 맡았습니다. 모바일 웹뷰 리뉴얼에서는 카드번호 조회와 FAQ를 개발했습니다. | 우리은행_경험정리 2~11행 「C 계정계」「카드번호 조회·자주하는 질문」 | 일치 | 유지 |
| projects.ts · woori-samsung-wallet-money.mdx | 상세 요약 | 텐페이 해외 QR 결제 연동에서 C 계정계 프로그램을 개발하고 오픈 후 안정화를 맡았습니다. 진행 중인 모바일 웹뷰 리뉴얼에 합류해 카드번호 조회와 FAQ를 담당했습니다. | 우리은행_경험정리 2~11행 「C 계정계」「카드번호 조회·자주하는 질문」 | 일치 | 유지 |
| projects.ts · woori-samsung-wallet-money.mdx | 기간 | 2026.06 - 2026.12.04 (예정, 진행 중) | 우리은행_경험정리 2~11행 「C 계정계」「카드번호 조회·자주하는 질문」 | 일치 | 유지 |
| projects.ts · woori-samsung-wallet-money.mdx | 역할 | 계정계 연동 개발 · 모바일 웹뷰 기능 개발 | 우리은행_경험정리 2~11행 「C 계정계」「카드번호 조회·자주하는 질문」 | 일치 | 유지 |
| projects.ts · woori-samsung-wallet-money.mdx | 분류 | work | 우리은행_경험정리 2~11행 「C 계정계」「카드번호 조회·자주하는 질문」 | 일치 | 유지 |
| projects.ts · woori-samsung-wallet-money.mdx | 기술 | C, SQL, Next.JS, Spring Boot, JSP | 우리은행_경험정리 2~11행 「C 계정계」「카드번호 조회·자주하는 질문」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 우리은행 삼성월렛머니 고도화 상세 링크 | /projects/woori-samsung-wallet-money/ | woori-samsung-wallet-money.mdx · getProjectDetailHref와 정적 경로가 동일 slug 사용 | 일치 | 유지 |
| projects.ts · kbank-admin-portal.mdx | 이름 | 케이뱅크 서비스 관리자 포털 구축 | 케이뱅크_경험정리 2~3·5·10~12·19행 「프론트엔드 공통 담당」「업무 앱」「공유 패키지」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal.mdx | 소개 | 여러 업무 도메인을 통합하는 케이뱅크 관리자 포털의 프론트엔드 공통 담당으로 구조와 개발 환경을 설계했습니다. | 케이뱅크_경험정리 2~3·5·10~12·19행 「프론트엔드 공통 담당」「업무 앱」「공유 패키지」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal.mdx | 상세 요약 | 여러 업무 도메인을 하나의 관리자 포털로 통합하는 프로젝트에서 프론트엔드 공통 담당으로 구조와 개발 환경을 설계했습니다. Turborepo·Module Federation으로 업무 앱과 공유 패키지를 분리하고 런타임에 통합했습니다. | 케이뱅크_경험정리 2~3·5·10~12·19행 「프론트엔드 공통 담당」「업무 앱」「공유 패키지」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal.mdx | 기간 | 2025.12 - 2026.05 | 케이뱅크_경험정리 2~3·5·10~12·19행 「프론트엔드 공통 담당」「업무 앱」「공유 패키지」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal.mdx | 역할 | 프론트엔드 공통 담당 | 케이뱅크_경험정리 2~3·5·10~12·19행 「프론트엔드 공통 담당」「업무 앱」「공유 패키지」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal.mdx | 분류 | work | 케이뱅크_경험정리 2~3·5·10~12·19행 「프론트엔드 공통 담당」「업무 앱」「공유 패키지」 | 일치 | 유지 |
| projects.ts · kbank-admin-portal.mdx | 기술 | React, Typescript, Turborepo, Module-Federation, Vite, FSD, MUI, TanStack-Query, Zustand, Axios-Mock-Adapter, Storybook, Vitest, Confluence, GitLab, Docker, pnpm | 케이뱅크_경험정리 2~3·5·10~12·19행 「프론트엔드 공통 담당」「업무 앱」「공유 패키지」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 케이뱅크 서비스 관리자 포털 구축 상세 링크 | /projects/kbank-admin-portal/ | kbank-admin-portal.mdx · getProjectDetailHref와 정적 경로가 동일 slug 사용 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal.mdx | 이름 | 롯데호텔 채널시스템 리뉴얼 | 롯데호텔_경험정리 6·11~12·15~19·23행 「프론트엔드 공통 담당」「Puppeteer 기반 정적 HTML」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal.mdx | 소개 | 롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당으로 아키텍처, 빌드 환경, 공통 UI·모듈, 앱 브릿지, 가이드와 교육을 맡았습니다. | 롯데호텔_경험정리 6·11~12·15~19·23행 「프론트엔드 공통 담당」「Puppeteer 기반 정적 HTML」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal.mdx | 상세 요약 | 롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당으로 아키텍처, 빌드 환경, 공통 UI·모듈, 앱 브릿지, 가이드와 교육을 맡았습니다. Puppeteer 기반 프리렌더링으로 기존 React·S3 정적 호스팅 환경에서 검색용 HTML을 제공했습니다. | 롯데호텔_경험정리 6·11~12·15~19·23행 「프론트엔드 공통 담당」「Puppeteer 기반 정적 HTML」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal.mdx | 기간 | 2024.04 - 2025.05 | 롯데호텔_경험정리 6·11~12·15~19·23행 「프론트엔드 공통 담당」「Puppeteer 기반 정적 HTML」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal.mdx | 역할 | 프론트엔드 공통 담당 | 롯데호텔_경험정리 6·11~12·15~19·23행 「프론트엔드 공통 담당」「Puppeteer 기반 정적 HTML」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal.mdx | 분류 | work | 롯데호텔_경험정리 6·11~12·15~19·23행 「프론트엔드 공통 담당」「Puppeteer 기반 정적 HTML」 | 일치 | 유지 |
| projects.ts · lotte-hotel-renewal.mdx | 기술 | React, Typescript, Vite, TanStack-Query, Zustand, Storybook, FSD, i18n, Puppeteer, Google Analytics | 롯데호텔_경험정리 6·11~12·15~19·23행 「프론트엔드 공통 담당」「Puppeteer 기반 정적 HTML」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 롯데호텔 채널시스템 리뉴얼 상세 링크 | /projects/lotte-hotel-renewal/ | lotte-hotel-renewal.mdx · getProjectDetailHref와 정적 경로가 동일 slug 사용 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal.mdx | 이름 | 이포넷 홈페이지 리뉴얼 | 이포넷_경험정리 2~6행 「React와 Spring Boot」「다국어」「Maven」「GitLab CI/CD」 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal.mdx | 소개 | Express.js 기반 홈페이지를 React·Spring Boot로 개편하며 프론트엔드 구조와 개발 환경을 담당했습니다. | 이포넷_경험정리 2~6행 「React와 Spring Boot」「다국어」「Maven」「GitLab CI/CD」 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal.mdx | 상세 요약 | Express.js 기반 홈페이지를 React·Spring Boot로 개편하며 프론트엔드 구조와 TypeScript·Vite 개발 환경을 담당했습니다. 한국어·영어·중국어 페이지의 중복 레이아웃을 공통 컴포넌트와 언어별 Properties로 분리하고, Maven 통합 빌드와 GitLab CI/CD 자동 배포를 구성했습니다. | 이포넷_경험정리 2~6행 「React와 Spring Boot」「다국어」「Maven」「GitLab CI/CD」 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal.mdx | 기간 | 2023.10 - 2023.11 | 이포넷_경험정리 2~6행 「React와 Spring Boot」「다국어」「Maven」「GitLab CI/CD」 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal.mdx | 역할 | 프론트엔드 구조·개발 환경 담당 | 이포넷_경험정리 2~6행 「React와 Spring Boot」「다국어」「Maven」「GitLab CI/CD」 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal.mdx | 분류 | work | 이포넷_경험정리 2~6행 「React와 Spring Boot」「다국어」「Maven」「GitLab CI/CD」 | 일치 | 유지 |
| projects.ts · e4net-homepage-renewal.mdx | 기술 | React, Typescript, Vite, i18n, Spring Boot, Maven, Gitlab CI/CD | 이포넷_경험정리 2~6행 「React와 Spring Boot」「다국어」「Maven」「GitLab CI/CD」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 이포넷 홈페이지 리뉴얼 상세 링크 | /projects/e4net-homepage-renewal/ | e4net-homepage-renewal.mdx · getProjectDetailHref와 정적 경로가 동일 slug 사용 | 일치 | 유지 |
| projects.ts · sectanine-pay2.mdx | 이름 | Pay2.0 | Pay2.0_경험정리 2행 「회사명 Sect9ine」「2023.01~2023.07」, 경험 리스트업 12행, 롯데호텔_경험정리 28행 | 일치 | 유지 |
| projects.ts · sectanine-pay2.mdx | 소개 | SPC 관리자 페이지·웹뷰·MDI 개발 경험입니다. 이때의 폴더 구조 회고가 이후 롯데호텔 FSD 도입의 계기가 됐습니다. | Pay2.0_경험정리 2행 「회사명 Sect9ine」「2023.01~2023.07」, 경험 리스트업 12행, 롯데호텔_경험정리 28행 | 일치 | 유지 |
| projects.ts · sectanine-pay2.mdx | 상세 요약 | SPC 관리자 페이지·웹뷰·MDI 개발 경험입니다. 개인 구현 범위와 기술 스택은 [ ]입니다. | Pay2.0_경험정리 2행 「회사명 Sect9ine」「2023.01~2023.07」, 경험 리스트업 12행, 롯데호텔_경험정리 28행 | 일치 | 유지 |
| projects.ts · sectanine-pay2.mdx | 기간 | 2023.01 - 2023.07 | Pay2.0_경험정리 2행 「회사명 Sect9ine」「2023.01~2023.07」, 경험 리스트업 12행, 롯데호텔_경험정리 28행 | 일치 | 유지 |
| projects.ts · sectanine-pay2.mdx | 역할 | 관리자 페이지 · 웹뷰 · MDI | Pay2.0_경험정리 2행 「회사명 Sect9ine」「2023.01~2023.07」, 경험 리스트업 12행, 롯데호텔_경험정리 28행 | 일치 | 유지 |
| projects.ts · sectanine-pay2.mdx | 분류 | work | Pay2.0_경험정리 2행 「회사명 Sect9ine」「2023.01~2023.07」, 경험 리스트업 12행, 롯데호텔_경험정리 28행 | 일치 | 유지 |
| projects.ts · sectanine-pay2.mdx | 기술 | [ ] | Pay2.0_경험정리 2행 「회사명 Sect9ine」「2023.01~2023.07」, 경험 리스트업 12행, 롯데호텔_경험정리 28행 | 보류 | 미기입 유지 |
| ProjectShowcaseStage.tsx | Pay2.0 상세 링크 | /projects/sectanine-pay2/ | sectanine-pay2.mdx · getProjectDetailHref와 정적 경로가 동일 slug 사용 | 일치 | 유지 |
| projects.ts · worth-it-auction.mdx | 이름 | 실시간 경매 시스템 | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」「AI와 함께 결정」 | 일치 | 유지 |
| projects.ts · worth-it-auction.mdx | 소개 | 오프라인 행사 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황을 보는 사이드프로젝트입니다. 기획·아키텍처·스택은 AI와 함께 결정했고 구현 대부분은 바이브 코딩으로 진행했습니다. | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」「AI와 함께 결정」 | 일치 | 유지 |
| projects.ts · worth-it-auction.mdx | 상세 요약 | 오프라인 행사 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황을 보는 사이드프로젝트입니다. 기획·아키텍처·기술 스택을 AI와 대화하며 결정했고, 구현 대부분은 바이브 코딩으로 진행했습니다. | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」「AI와 함께 결정」 | 일치 | 유지 |
| projects.ts · worth-it-auction.mdx | 기간 | [ ] | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」「AI와 함께 결정」 | 보류 | 미기입 유지 |
| projects.ts · worth-it-auction.mdx | 역할 | 기획·설계(AI와 공동 결정) · 바이브 코딩 | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」「AI와 함께 결정」 | 일치 | 유지 |
| projects.ts · worth-it-auction.mdx | 분류 | personal | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」「AI와 함께 결정」 | 일치 | 유지 |
| projects.ts · worth-it-auction.mdx | 기술 | Next.JS, Typescript, Supabase, FSD | 사이드프로젝트_경험정리 2행 「모바일 실시간 경매」「AI와 함께 결정」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 실시간 경매 시스템 상세 링크 | /projects/worth-it-auction/ | worth-it-auction.mdx · getProjectDetailHref와 정적 경로가 동일 slug 사용 | 일치 | 유지 |
| projects.ts · glimpse-of-epiphany.mdx | 이름 | glimpse-of-epiphany | 사이드프로젝트_경험정리 3~4행 「참가자·프로젝터·운영자 3앱」「CSS 직접 작업」 | 일치 | 유지 |
| projects.ts · glimpse-of-epiphany.mdx | 소개 | 행사 참가자가 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리하는 사이드프로젝트입니다. 설계는 AI와 논의했고, 레이아웃·컴포넌트 CSS와 업로드 오류 검증은 직접 했습니다. | 사이드프로젝트_경험정리 3~4행 「참가자·프로젝터·운영자 3앱」「CSS 직접 작업」 | 일치 | 유지 |
| projects.ts · glimpse-of-epiphany.mdx | 상세 요약 | 행사 참가자가 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리하는 사이드프로젝트입니다. 기획·구조·스택을 AI와 논의했고 구현 대부분은 바이브 코딩입니다. Figma MCP로 기본 틀을 잡은 뒤 레이아웃·컴포넌트 CSS는 직접 작업했습니다. | 사이드프로젝트_경험정리 3~4행 「참가자·프로젝터·운영자 3앱」「CSS 직접 작업」 | 일치 | 유지 |
| projects.ts · glimpse-of-epiphany.mdx | 기간 | [ ] | 사이드프로젝트_경험정리 3~4행 「참가자·프로젝터·운영자 3앱」「CSS 직접 작업」 | 보류 | 미기입 유지 |
| projects.ts · glimpse-of-epiphany.mdx | 역할 | 기획·설계(AI와 논의) · CSS 작업 · 검증 | 사이드프로젝트_경험정리 3~4행 「참가자·프로젝터·운영자 3앱」「CSS 직접 작업」 | 일치 | 유지 |
| projects.ts · glimpse-of-epiphany.mdx | 분류 | personal | 사이드프로젝트_경험정리 3~4행 「참가자·프로젝터·운영자 3앱」「CSS 직접 작업」 | 일치 | 유지 |
| projects.ts · glimpse-of-epiphany.mdx | 기술 | Vite, Turborepo, Supabase, Storybook, Figma | 사이드프로젝트_경험정리 3~4행 「참가자·프로젝터·운영자 3앱」「CSS 직접 작업」 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | glimpse-of-epiphany 상세 링크 | /projects/glimpse-of-epiphany/ | glimpse-of-epiphany.mdx · getProjectDetailHref와 정적 경로가 동일 slug 사용 | 일치 | 유지 |
| projects.ts · admin-typescript-migration.mdx | 이름 | 관리자 페이지 Typescript 마이그레이션 | 롯데호텔_경험정리 28행은 후속 저장소 구조 비교만 기록 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| projects.ts · admin-typescript-migration.mdx | 소개 | 관리자 페이지 템플릿의 공통 레이아웃, 컴포넌트와 유틸리티를 TypeScript로 옮겼습니다. | 롯데호텔_경험정리 28행은 후속 저장소 구조 비교만 기록 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| projects.ts · admin-typescript-migration.mdx | 기간 | [ ] | 롯데호텔_경험정리 28행은 후속 저장소 구조 비교만 기록 | 보류 | 미기입 유지 |
| projects.ts · admin-typescript-migration.mdx | 역할 | [ ] | 롯데호텔_경험정리 28행은 후속 저장소 구조 비교만 기록 | 보류 | 미기입 유지 |
| projects.ts · admin-typescript-migration.mdx | 분류 | work | 2026.12.01 사용자 확인, 회사 프로젝트 | 일치 | 유지 |
| projects.ts · admin-typescript-migration.mdx | 기술 | TypeScript, React | 롯데호텔_경험정리 28행은 후속 저장소 구조 비교만 기록 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| ProjectShowcaseStage.tsx | 관리자 페이지 Typescript 마이그레이션 상세 링크 | /projects/admin-typescript-migration/ | admin-typescript-migration.mdx · getProjectDetailHref와 정적 경로가 동일 slug 사용 | 일치 | 유지 |
| projects.ts · e4-edu-aos.mdx | 이름 | E4.카드결제시스템실습프로젝트-AOS | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| projects.ts · e4-edu-aos.mdx | 소개 | 사내 카드결제 실습에서 Android 로그인·회원가입 화면과 FCM 거래 알림을 구현했습니다. | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| projects.ts · e4-edu-aos.mdx | 기간 | [ ] | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 | 보류 | 미기입 유지 |
| projects.ts · e4-edu-aos.mdx | 역할 | [ ] | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 | 보류 | 미기입 유지 |
| projects.ts · e4-edu-aos.mdx | 분류 | work | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 · MDX 「사내 수습 기간 실습」 | 추정 | 값 유지 |
| projects.ts · e4-edu-aos.mdx | 기술 | Android, Retrofit2, Room Database, FCM | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| ProjectShowcaseStage.tsx | E4.카드결제시스템실습프로젝트-AOS 상세 링크 | /projects/e4-edu-aos/ | e4-edu-aos.mdx · getProjectDetailHref와 정적 경로가 동일 slug 사용 | 일치 | 유지 |
| projects.ts · e4-edu-ios.mdx | 이름 | E4.카드결제시스템실습프로젝트-IOS | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| projects.ts · e4-edu-ios.mdx | 소개 | 사내 카드결제 실습에서 SwiftUI 회원가입 화면과 웹뷰의 카메라·갤러리 연동을 구현했습니다. | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| projects.ts · e4-edu-ios.mdx | 기간 | [ ] | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 | 보류 | 미기입 유지 |
| projects.ts · e4-edu-ios.mdx | 역할 | [ ] | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 | 보류 | 미기입 유지 |
| projects.ts · e4-edu-ios.mdx | 분류 | work | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 · MDX 「사내 수습 기간 실습」 | 추정 | 값 유지 |
| projects.ts · e4-edu-ios.mdx | 기술 | SwiftUI, Alamofire, Codable, MVVM | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| ProjectShowcaseStage.tsx | E4.카드결제시스템실습프로젝트-IOS 상세 링크 | /projects/e4-edu-ios/ | e4-edu-ios.mdx · getProjectDetailHref와 정적 경로가 동일 slug 사용 | 일치 | 유지 |
| projects.ts · e4-edu-web.mdx | 이름 | E4.카드결제시스템실습프로젝트-web | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| projects.ts · e4-edu-web.mdx | 소개 | 사내 수습 기간 실습 프로젝트로, Spring Boot를 통해 백엔드 서버를 구축하고, React.js를 통해 프론트엔드 애플리케이션을 개발했습니다. | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| projects.ts · e4-edu-web.mdx | 기간 | [ ] | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 | 보류 | 미기입 유지 |
| projects.ts · e4-edu-web.mdx | 역할 | [ ] | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 | 보류 | 미기입 유지 |
| projects.ts · e4-edu-web.mdx | 분류 | work | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 · MDX 「사내 수습 기간 실습」 | 추정 | 값 유지 |
| projects.ts · e4-edu-web.mdx | 기술 | React.js, React Hooks, Router, Axios, Bootstrap, Spring Boot, PostgreSQL, Docker, JPA, Querydsl | 경험 리스트업 6행 「수습기간 1등」에 플랫폼·프로젝트명 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| ProjectShowcaseStage.tsx | E4.카드결제시스템실습프로젝트-web 상세 링크 | /projects/e4-edu-web/ | e4-edu-web.mdx · getProjectDetailHref와 정적 경로가 동일 slug 사용 | 일치 | 유지 |
| projects.ts · game-matching-site.mdx | 이름 | Game Matching Site | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| projects.ts · game-matching-site.mdx | 소개 | 사람들과의 파티를 형성하기 위한 채팅방 생성 및 실시간 채팅 기능, 카테고리 필터 기능, 추천 기능, 게시판 및 설문조사 기능을 제공하는 플랫폼 | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| projects.ts · game-matching-site.mdx | 기간 | [ ] | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 | 보류 | 미기입 유지 |
| projects.ts · game-matching-site.mdx | 역할 | [ ] | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 | 보류 | 미기입 유지 |
| projects.ts · game-matching-site.mdx | 분류 | personal | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 · MDX에도 소속 명시 없음 | 추정 | 값 유지 |
| projects.ts · game-matching-site.mdx | 기술 | 웹소켓, Spring | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| ProjectShowcaseStage.tsx | Game Matching Site 상세 링크 | /projects/game-matching-site/ | game-matching-site.mdx · getProjectDetailHref와 정적 경로가 동일 slug 사용 | 일치 | 유지 |
| projects.ts · ho-eat.mdx | 이름 | Ho Eat | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| projects.ts · ho-eat.mdx | 소개 | 사람들이 자신의 음식레시피를 공유하고, 소통하며, 인기 순위를 확인할 수 있는 플랫폼입니다. | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| projects.ts · ho-eat.mdx | 기간 | [ ] | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 | 보류 | 미기입 유지 |
| projects.ts · ho-eat.mdx | 역할 | [ ] | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 | 보류 | 미기입 유지 |
| projects.ts · ho-eat.mdx | 분류 | personal | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 · MDX에도 소속 명시 없음 | 추정 | 값 유지 |
| projects.ts · ho-eat.mdx | 기술 | RPA(uipath), c3.js | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| ProjectShowcaseStage.tsx | Ho Eat 상세 링크 | /projects/ho-eat/ | ho-eat.mdx · getProjectDetailHref와 정적 경로가 동일 slug 사용 | 일치 | 유지 |
| projects.ts · mr-dog-ms-cat.mdx | 이름 | Mr.강 & Ms.고 | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| projects.ts · mr-dog-ms-cat.mdx | 소개 | 부트캠프의 파이널 프로젝트로서, 머신러닝(svm, tf-idf, knn), 딥러닝(cnn)을 활용한 반려동물 친구 추천, 반려동물 추천, 반려동물 품종 분석 기능이 포함된 반려동물 종합 플랫폼을 개발했습니다. | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| projects.ts · mr-dog-ms-cat.mdx | 기간 | [ ] | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 | 보류 | 미기입 유지 |
| projects.ts · mr-dog-ms-cat.mdx | 역할 | 머신러닝 및 딥러닝 총괄 | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 · 기존 MDX 수행 업무에 동일 역할 명시 | 근거 없음 | 기존 표기 유지, 시트 확인 대기 |
| projects.ts · mr-dog-ms-cat.mdx | 분류 | personal | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 · MDX 「부트캠프의 파이널 프로젝트」(교육) | 추정 | 값 유지 |
| projects.ts · mr-dog-ms-cat.mdx | 기술 | svm, tf-idf, knn, cnn, Spring, Django | 경험 리스트업 6·14행 및 사이드프로젝트_경험정리 2~8행에 해당 프로젝트 없음 | 근거 없음 | 기존 MDX의 구현 기록으로만 유지 |
| ProjectShowcaseStage.tsx | Mr.강 & Ms.고 상세 링크 | /projects/mr-dog-ms-cat/ | mr-dog-ms-cat.mdx · getProjectDetailHref와 정적 경로가 동일 slug 사용 | 일치 | 유지 |

### 홈·툴킷 대조

기존 7개 쇼케이스·경력 행의 세부 수행 내역은 위 3차 표의 동일 데이터와 대조했다. 2521594에서 확정한 Pay2.0과 측정 환경은 아래 현행 값을 적용한다. 아이콘은 기존 skillGroups의 이름으로 선택하며 캔버스도 같은 그룹을 순회한다.

| 파일 | 항목 | 사이트 표기 | 원본 근거 | 판정 | 조치 |
|---|---|---|---|---|---|
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | Frontend · 기술 | React | 케이뱅크_경험정리 19행 「React」 / 롯데호텔_경험정리 11행 「기존 React와 S3 정적 호스팅, 일정 제약을 고려해 Puppeteer 기반 정적 HTML 생성 워크플로 구축. 공통 DOM 조건으로 데이터와 렌더링 완료를 기다린 뒤 HTML 생성」 / 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | Frontend · 기술 | TypeScript | 케이뱅크_경험정리 19행 「TypeScript」 / 롯데호텔_경험정리 18행 「React, TypeScript, Zustand, TanStack Query 교육 자료 제작」 / 이포넷_경험정리 2행 「React, TypeScript, Vite 기반으로 화면 개발 지원」 / 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | Frontend · 기술 | Next.js | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 / 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | Frontend · 기술 | Vite | 케이뱅크_경험정리 19행 「Vite」 / 롯데호텔_경험정리 19행 「Vite 개발 서버와 빌드 스크립트, 환경 변수, Axios HTTP 클라이언트와 인터셉터, API 모킹 환경 구성」 / 이포넷_경험정리 2행 「React, TypeScript, Vite 기반으로 화면 개발 지원」 / 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | Frontend · 기술 | TanStack Query | 케이뱅크_경험정리 19행 「TanStack Query」 / 롯데호텔_경험정리 15행 「createQueryKeys로 호텔 코드, 상세 ID, 언어별 쿼리 키 관리」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | Frontend · 기술 | Zustand | 케이뱅크_경험정리 19행 「Zustand」 / 롯데호텔_경험정리 18행 「React, TypeScript, Zustand, TanStack Query 교육 자료 제작」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | Frontend · 기술 | MUI | 케이뱅크_경험정리 19행 「MUI」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 기술 그룹과 근거 프로젝트 | Frontend / 케이뱅크 / 롯데호텔 / 이포넷 / 우리은행 | 위 기술별 탭·행의 프로젝트를 묶어 표시 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 구조·빌드 · 기술 | Turborepo | 케이뱅크_경험정리 19행 「Turborepo」 / 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 구조·빌드 · 기술 | Module Federation | 케이뱅크_경험정리 19행 「Module Federation」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 구조·빌드 · 기술 | FSD | 케이뱅크_경험정리 19행 「FSD」 / 롯데호텔_경험정리 16행 「FSD 자체로 해시 안정성이나 순환 참조 완전 방지가 보장된다고 쓰지 않음」 / 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 구조·빌드 · 기술 | pnpm | 케이뱅크_경험정리 19행 「pnpm」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 구조·빌드 · 기술 | Maven | 이포넷_경험정리 5행 「Maven으로 프론트엔드와 Spring Boot 백엔드의 통합 빌드를 설정하고 GitLab CI/CD 자동 배포 환경 구축」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 구조·빌드 · 기술 | GitLab CI/CD | 이포넷_경험정리 5행 「Maven으로 프론트엔드와 Spring Boot 백엔드의 통합 빌드를 설정하고 GitLab CI/CD 자동 배포 환경 구축」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 구조·빌드 · 기술 | Docker | 케이뱅크_경험정리 19행 「Docker」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 기술 그룹과 근거 프로젝트 | 구조·빌드 / 케이뱅크 / 롯데호텔 / 이포넷 | 위 기술별 탭·행의 프로젝트를 묶어 표시 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 품질·문서 · 기술 | Storybook | 케이뱅크_경험정리 19행 「Storybook」 / 롯데호텔_경험정리 18행 「Storybook에 props Controls, 적용 코드 스니펫, 지연과 오류 및 빈 데이터 상태의 story 제공」 / 사이드프로젝트_경험정리 3행 「대상 컴포넌트 수와 일정 제약을 고려하여 테스트 코드 없이 Storybook에서 직접 UI 확인」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 품질·문서 · 기술 | Vitest | 케이뱅크_경험정리 19행 「Vitest」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 품질·문서 · 기술 | Axios-Mock-Adapter | 케이뱅크_경험정리 19행 「Axios-Mock-Adapter」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 품질·문서 · 기술 | Confluence | 케이뱅크_경험정리 19행 「Confluence」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 기술 그룹과 근거 프로젝트 | 품질·문서 / 케이뱅크 / 롯데호텔 | 위 기술별 탭·행의 프로젝트를 묶어 표시 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 그 외 · 기술 | Puppeteer | 롯데호텔_경험정리 11행 「기존 React와 S3 정적 호스팅, 일정 제약을 고려해 Puppeteer 기반 정적 HTML 생성 워크플로 구축. 공통 DOM 조건으로 데이터와 렌더링 완료를 기다린 뒤 HTML 생성」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 그 외 · 기술 | i18n | 롯데호텔_경험정리 23행 「i18n 다국어 체계, moment 기반 날짜 표시, 환율 계산 모듈, 암복호화 유틸리티, SNS 공유 기능 구현」 / 이포넷_경험정리 3행 「다국어 페이지 관리 방식 개선」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 그 외 · 기술 | Google Analytics | 롯데호텔_경험정리 4행 「웹에서는 GTM dataLayer, 앱 웹뷰에서는 Android와 iOS 네이티브 브릿지로 이벤트를 전달하도록 공통 함수 구현」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 그 외 · 기술 | Supabase | 사이드프로젝트_경험정리 2행 「Next.js App Router·TypeScript·FSD, Supabase Auth·Realtime·RPC 채택 설명」 / 사이드프로젝트_경험정리 3행 「Vite·Turborepo·Supabase 선택 이유, API·환경설정 공유와 앱별 UI 분리, 이미지 압축·업로드 시점·삭제 작업 분리 등 의사결정 설명」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 그 외 · 기술 | Spring Boot | 우리은행_경험정리 6행 「JSP→Spring Boot+Next.js 리뉴얼에서 카드번호 조회·자주하는 질문 개발」 / 이포넷_경험정리 2행 「Express.js 기반 홈페이지를 React와 Spring Boot로 리뉴얼하는 프로젝트에서 프론트엔드 구조 설계와 개발 환경 구축 담당」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 그 외 · 기술 | C | 우리은행_경험정리 3행 「전문 필드 매핑·전문 인터페이스 추가/변경, SQL 작성, C 프로그램 개발, 거래파라미터 등록」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 그 외 · 기술 | SQL | 우리은행_경험정리 3행 「전문 필드 매핑·전문 인터페이스 추가/변경, SQL 작성, C 프로그램 개발, 거래파라미터 등록」 | 일치 | 유지 |
| ToolkitStage.tsx · toolkit-groups.ts · tech-icons.ts | 기술 그룹과 근거 프로젝트 | 그 외 / 롯데호텔 / 우리은행 / 이포넷 / 개인 프로젝트 | 위 기술별 탭·행의 프로젝트를 묶어 표시 | 일치 | 유지 |
| LayeredHero.tsx | 직무 | Web Frontend Developer | 롯데호텔_경험정리 6행 「프론트엔드 공통 담당」 | 일치 | 유지 |
| LayeredHero.tsx | 소개 | 화면 한 장 뒤의 구조를 만드는 프론트엔드 개발자입니다. | 케이뱅크_경험정리 2·3행 「프론트엔드 공통 담당」「실제 구조를 설계·구축」 | 일치 | 유지 |
| hero-layers.ts · LayeredHero.tsx | 레이어 | 공유 컴포넌트 / 공통 UI 컴포넌트와 Storybook 가이드 | 케이뱅크_경험정리 10·15행 「Storybook을 활용한 컴포넌트 문서화」「MUI 공통 UI」 | 일치 | 유지 |
| hero-layers.ts · LayeredHero.tsx | 레이어 | 데이터 / TanStack Query 데이터 캐싱, Axios 인터셉터의 마스킹 해제 흐름 | 케이뱅크_경험정리 15·23·24행 「TanStack Query 캐싱」「Axios 요청 인터셉터」「Axios 응답 인터셉터」 | 일치 | 유지 |
| hero-layers.ts · LayeredHero.tsx | 레이어 | 라우팅과 탭 / MDI 탭, IsolatedRouter로 탭별 라우팅 격리 | 케이뱅크_경험정리 7행 「상위 라우팅 컨텍스트를 분리」. IsolatedRouter는 사용자 명명 | 일치 | 유지 |
| hero-layers.ts · LayeredHero.tsx | 레이어 | 앱 셸 / Module Federation 관리자 포털, Turborepo·pnpm 모노레포 | 케이뱅크_경험정리 2·3행 「서비스 관리자 포털」「Turborepo·Module Federation」「pnpm 환경 활용」 | 일치 | 유지 |
| AchievementCardsSection.tsx · ResultChart/Bars | 처리량 | 250 → 2,000페이지/시간(약 8배), 상세 자료 기재 기준 | 롯데호텔_경험정리 12행 「시간당 250페이지에서 2,000페이지」 | 일치 | 유지 |
| AchievementCardsSection.tsx · ResultChart/Bars | 전환 | 2s → 200ms, 측정 환경: 브라우저 개발자 도구 네트워크 탭 | 롯데호텔_경험정리 8행 및 2026.11.30 사용자 확인. 막대는 2,000ms와 200ms | 일치 | 유지 |
| AchievementCardsSection.tsx | 텐페이 오픈 | 2026.10.26 | 우리은행_경험정리 2행 「텐페이 연동 2026.10.26 오픈」 | 일치 | 유지 |
| AchievementCardsSection.tsx · ResultChart/Bars | 실시간 경매 이용 규모 | 약 150~200명(사용자 진술), 양 끝 150명·200명 | 사이드프로젝트_경험정리 2행 「실제 행사에서 약150~200명 이용」 | 일치 | 유지 |
| CareerTimelineSection.tsx | EXPERIENCES 경력 5건 | 우리은행·케이뱅크·롯데호텔·이포넷·Pay2.0 | 위 카드 기간·역할과 동일. 우리은행 종료일 예정, Pay2.0 Sect9ine 2023.01~2023.07 | 일치 | 유지 |
| ProjectShowcaseStage.tsx | 목록·상세 | 프로젝트 / 역할 / 주요 성과 / 사례 보기 / 기간 [ ] | projects.ts의 14개 항목. 기존 7개 bullets는 3차 표의 프로젝트별 수행 내용, 나머지는 별도 bullets 없음 | 일치 | 유지 |
| ContactLinksSection.tsx | 메일·프로필·이력서 | 이메일 보내기 / GitHub / LinkedIn / 블로그 / 이력서 보기 / (새 창) | 2521594와 동일한 mailto:${ENV.EMAIL}, URL_GITHUB·URL_LINKEDIN·URL_BLOG 및 useResume의 resumeUrl 사용 | 일치 | 유지 |
| ContactLinksSection.tsx | 연락 제목 | 메일 한 통이면 / 닿습니다. | 화면 탐색·상태 안내 또는 섹션 카피 | 디자인 결정 | 유지 |
| ContactLinksSection.tsx | 연락 안내 | 프로젝트와 역할에 대해 궁금한 점은 이메일로 보내 주세요. | 화면 탐색·상태 안내 또는 섹션 카피 | 디자인 결정 | 유지 |
| BootShell.tsx | 로딩 상태 | 화면을 불러오는 중입니다 | 화면 탐색·상태 안내 또는 섹션 카피 | 디자인 결정 | 유지 |
| Header.tsx | 내비게이션 | 홈 / 요약 / 프로젝트 / 기술 / 타임라인 / 연락하기 / 메뉴 닫기 | 화면 탐색·상태 안내 또는 섹션 카피 | 디자인 결정 | 유지 |
| ToolkitStage.tsx · AchievementCardsSection.tsx | 섹션 제목 | Tech Stack / 기술 / Key Performances / 핵심 성과 | 화면 탐색·상태 안내 또는 섹션 카피 | 디자인 결정 | 유지 |

### 고친 항목 (파일: 전 → 후)

아래는 변경된 문구 전문이다. 각 행에서 같은 위치의 전후를 묶었으며 삭제만 한 문구는 ‘삭제’로 표시했다.

| 파일 | 전 | 후 |
|---|---|---|
| projects.ts | "프로젝트마다 사용되는 관리자 페이지 템플릿의 공통 레이아웃, 컴포넌트 및 유틸리티를 TypeScript로 마이그레이션하여 코드 품질과 유지보수성을 향상시킨 프로젝트입니다.", | "관리자 페이지 템플릿의 공통 레이아웃, 컴포넌트와 유틸리티를 TypeScript로 옮겼습니다.", |
| projects.ts | "사내 수습 기간 실습 프로젝트로, Spring Boot를 통해 백엔드 서버를 구축하고, React.js를 통해 프론트엔드 애플리케이션을 개발했습니다.", | "사내 카드결제 실습에서 Android 로그인·회원가입 화면과 FCM 거래 알림을 구현했습니다.", |
| projects.ts | "사내 수습 기간 실습 프로젝트로, Spring Boot를 통해 백엔드 서버를 구축하고, React.js를 통해 프론트엔드 애플리케이션을 개발했습니다.", | "사내 카드결제 실습에서 SwiftUI 회원가입 화면과 웹뷰의 카메라·갤러리 연동을 구현했습니다.", |
| projects.ts | "PostgresSql", | "PostgreSQL", |
| projects.ts | "사람들과의 파티를 형성하기 위한 채팅방 생성 및 실시간 채팅 기능, 카테고리 필터 기능, 추천 기능, 게시판 밀 설문조사 기능을 제공하는 플랫폼", | "사람들과의 파티를 형성하기 위한 채팅방 생성 및 실시간 채팅 기능, 카테고리 필터 기능, 추천 기능, 게시판 및 설문조사 기능을 제공하는 플랫폼", |
| admin-typescript-migration.mdx | subtitle: "관리자 페이지의 TypeScript 마이그레이션 & 코드 품질과 유지보수성 향상 & 성능최적화" | subtitle: "관리자 페이지 템플릿의 TypeScript 전환" |
| admin-typescript-migration.mdx | 프로젝트마다 사용되는 관리자 페이지 템플릿의 공통 레이아웃, 컴포넌트 및 유틸리티를 **TypeScript**로 마이그레이션하여 **코드 품질과 유지보수성을 향상**시킨 프로젝트입니다. MDI(Multiple Document Interface) 환경에서의 **렌더링 최적화와 성능 개선**에 중점을 두었으며, **타입 안정성 확보**를 통해 개발자 경험을 크게 개선했습니다. | 관리자 페이지 템플릿의 공통 레이아웃, 컴포넌트와 유틸리티를 TypeScript로 옮겼습니다. |
| admin-typescript-migration.mdx | ## 주요 성과 | ## 구현 내용 |
| admin-typescript-migration.mdx | ### 개발 경험 개선<br>- **TypeScript** 도입으로 컴파일 타임에 오류 감지 및 예방<br>- 자동 완성 및 타입 추론 기능으로 **개발 생산성 향상**<br>- 명시적인 인터페이스 정의로 코드 **가독성 및 유지보수성 증대**<br>- 동료 개발자들로부터 개발 경험 향상에 대한 **긍정적 피드백 다수 확보**<br>### 렌더링 성능 최적화<br>- MDI 환경에서 발생하던 **불필요한 렌더링 문제 해결**<br>- **React.memo**를 활용하여 탭 관리 배열 상태 변화 시 비활성 탭의 리렌더링 방지 로직 구현<br>- **React.lazy**와 코드 스플리팅을 통한 초기 로딩 시간 단축<br>- 주요 성능 개선 지표:<br>- **First Contentful Paint**: 79% 감소 (1.0초)<br>- **Largest Contentful Paint**: 60% 감소 (4.2초)<br>- **Total Blocking Time**: 31% 감소 (150밀리초)<br>- **Speed Index**: 67% 감소 (1.9초) | - 공통 컴포넌트의 인터페이스를 정의했습니다.<br>- MDI 환경에서 비활성 탭에 React.memo를 적용했습니다.<br>- React.lazy로 코드를 분할했습니다. |
| e4-edu-aos.mdx | — | ## 레슨런 |
| e4-edu-aos.mdx | ## 레슨런<br>### Single Activity Architecture 도입을 통한 메모리 최적화<br>기존에는 여러 개의 Activity를 연속적으로 쌓는 구조를 사용했으나, 이를 하나의 Activity에서 Nav-Graph를 활용해 Fragment Backstack을 관리하는 방식으로 전환하였습니다. 이 과정에서 Activity 생성과 생명주기 관리로 인해 발생하던 불필요한 리소스 소모를 크게 줄였으며, 결과적으로 앱 전체의 메모리 오버헤드를 현저히 낮출 수 있었습니다. 또한, 화면 전환이 훨씬 부드러워져 사용자 경험(UX) 측면에서도 한층 완성도 높은 결과를 얻을 수 있었습니다. | ### 화면 전환<br>하나의 Activity에서 Nav Graph로 Fragment Backstack을 관리했습니다. |
| e4-edu-ios.mdx | - MVVM 모델을 사용해 View에 나타나는 데이터와 상태관리 관련된 로직을 ViewModel에 따로 분리하였으며 이로써 유지보수에 보다 용이하도록 했습니다.<br>- 공통되는 뷰들은 따로 추출하여 한 곳에 모아 중복된 코드를 줄였습니다. | - ViewModel에 화면 상태 관리 로직을 분리했습니다.<br>- 여러 화면에서 사용하는 뷰를 CustomViews에 모았습니다. |
| e4-edu-ios.mdx | `NSPredicate`와 `Sting.range(of:options:)`를 이용하여 정규표현식 검사를 하고, 이를 통과할 시 ViewModel의 값에 변화를 주어 View 화면을 re-rendering 시킵니다. | `NSPredicate`와 `String.range(of:options:)`를 이용하여 정규표현식 검사를 하고, 이를 통과할 시 ViewModel의 값에 변화를 주어 View 화면을 re-rendering 시킵니다. |
| e4-edu-ios.mdx | ### 웹뷰에서 Galley & camera 접근 | ### 웹뷰에서 Gallery & camera 접근 |
| e4-edu-ios.mdx | MVVM패턴을 이용하여 Model은 오로지 JSON 값만 들어가도록, ViewModel에는 View 상태 관리나 비즈니스 로직이, View는 사용자에게 보여지는 화면을 담당하도록 역할을 분배하여 유지보수성을 높이고 View, ViewModel, Model 간의 의존성을 최소화 했습니다. | Model에는 JSON 데이터, ViewModel에는 상태 관리와 비즈니스 로직, View에는 화면 표시를 배치했습니다. |
| e4-edu-ios.mdx | 여러 View에서 공통으로 사용되는 ViewComponent는 CustomViews에 따로 모아두어 여러 곳에서 재사용할 수 있도록 했습니다. 이를 통해 통일된 UI를 제공하고 코드 중복을 줄였습니다. | 여러 화면에서 같은 CustomViews 컴포넌트를 사용했습니다. |
| e4-edu-ios.mdx | — | ## 레슨런 |
| e4-edu-ios.mdx | ## 레슨런<br>### 공통 UI 컴포넌트의 모듈화와 재사용성 극대화<br>여러 화면에서 반복적으로 등장하는 UI 요소들은 CustomView로 추상화하여 각각 분리하였습니다. 덕분에 코드의 중복을 최소화하고, 하나의 뷰 함수를 다양한 맥락에 재사용하는 'One Source Multi Use' 방식을 실현할 수 있었습니다. 이러한 과정을 통해 전체 코드의 가독성과 유지보수성을 크게 향상시킨 귀중한 경험이 되었습니다. | ### 공통 뷰<br>반복해서 사용하는 화면 요소를 CustomView로 분리했습니다. |
| e4-edu-ios.mdx | ### MVVM 아키텍처 도입을 통한 결합도 최소화<br>UI 렌더링(뷰), 상태 관리 및 비즈니스 로직(ViewModel), 데이터(Model)의 역할을 명확히 구분하였습니다. 각 계층 간의 의존성을 줄이고, 기능 수정이나 확장이 필요할 때 발생할 수 있는 사이드 이펙트를 최소화하여 안정적인 아키텍처를 구축할 수 있었습니다. | ### MVVM<br>화면 표시와 상태 관리 로직을 View와 ViewModel로 나눴습니다. |
| e4-edu-ios.mdx | ### 하이브리드 앱(WebView) 구조의 장점 극대화<br>앱스토어 심사 없이 즉각적으로 UI/UX를 업데이트할 수 있는 WebView의 장점을 적극적으로 활용했습니다. 동시에, 순수 웹 브라우저에서는 접근이 어려운 카메라, 갤러리와 같은 네이티브 디바이스 기능들도 매끄럽게 연동하여, 웹과 앱 각각의 강점을 함께 쓰는 형태로 개발하였습니다. | ### 웹뷰와 네이티브 기능<br>웹뷰의 상품 이미지 등록 화면에서 카메라와 갤러리를 연결했습니다. |
| e4-edu-web.mdx | Spring Boot, PostgresSql, Docker, Security, JWT, AOP, JPA, JPQL, Querydsl, CoolSms API, Iamport API, Junit Test | Spring Boot, PostgreSQL, Docker, Security, JWT, AOP, JPA, JPQL, Querydsl, CoolSms API, Iamport API, Junit Test |
| e4-edu-web.mdx | ### 1. [Frontend] 회원가입 폼 UX 개선 : 실시간 유효성 검사 | ### 1. [Frontend] 회원가입 폼의 onBlur 유효성 검사 |
| e4-edu-web.mdx | ### 2. [Backend] 결제 시스템 안정화 : 커스텀 예외 처리 (`@RestControllerAdvice`) | ### 2. [Backend] 잔액 부족 시 커스텀 예외 처리 (`@RestControllerAdvice`) |
| e4-edu-web.mdx | — | ## 레슨런 |
| e4-edu-web.mdx | ## 레슨런<br>### Docker 기반 DB 마이그레이션 트러블슈팅<br>&nbsp;개발 환경이 변경될 때마다 Docker 컨테이너 내부의 PostgreSQL 데이터가 제대로 연동되지 않는 문제를 경험한 적이 있습니다. 이 문제를 해결하고자 pg_dump 명령어로 데이터를 백업한 후, **Docker Hub를 활용해 이미지를 공유**하는 방식을 도입했습니다. 이러한 실전 과정을 통해 Docker 생태계와 데이터베이스 구조에 대한 이해를 한층 더 넓힐 수 있었으며, 실제 현업 환경에서 발생하는 마이그레이션 이슈를 능동적으로 해결하는 역량을 키웠습니다. | ### 개발용 데이터베이스 공유<br>pg_dump로 데이터를 백업하고 Docker Hub에서 이미지를 공유했습니다. |
| e4-edu-web.mdx | ### React 렌더링 최적화 및 UX 개선<br>&nbsp;회원가입 과정에서 타이핑할 때마다 불필요한 리렌더링이 반복되는 문제를 발견하고, 기존의 onChange 이벤트 대신 onBlur 이벤트를 적용해 효율적으로 유효성 검증이 이루어지도록 개선했습니다. 이 과정에서 React의 컴포넌트 생명주기와 useMemo, useCallback 등 **다양한 Hook을 상황에 맞게 활용**하는 법을 몸소 익혔습니다. 그 결과 사용자 경험을 해치지 않으면서도 성능을 최적화하는 방법에 대해 실질적인 노하우를 얻게 되었습니다. | ### 회원가입 폼 검증<br>회원가입 입력 검사를 onChange에서 onBlur로 옮겼습니다. |
| e4-edu-web.mdx | ### JPA 영속성 및 RESTful 아키텍처 이해<br>&nbsp;프론트엔드와 백엔드를 완전히 분리한 구조를 직접 설계하고 개발하면서, 각 계층 간의 네트워크 통신 흐름을 체계적으로 이해할 수 있었습니다. 특히 JPA를 적용하는 과정에서는 단순히 쿼리를 작성하는 수준을 넘어, 엔티티 간 연관관계와 생명주기(영속성 컨텍스트)까지 고려하여 더욱 견고하고 효율적인 데이터베이스를 설계하는 경험을 쌓았습니다. 이러한 경험은 RESTful 아키텍처 원칙에 기반해 유연하고 확장성 있는 백엔드 시스템을 구축하는 밑거름이 되었습니다. | ### 프론트엔드와 백엔드<br>React 화면에서 Spring Boot API를 호출하고 서버에서 JPA로 데이터를 관리했습니다. |
| game-matching-site.mdx | 사람들과의 파티를 형성하기 위한 채팅방 생성 및 **실시간 채팅** 기능, 카테고리 필터 기능, 추천 기능, 게시판 밀 설문조사 기능을 제공하는 플랫폼 | 사람들과의 파티를 형성하기 위한 채팅방 생성 및 **실시간 채팅** 기능, 카테고리 필터 기능, 추천 기능, 게시판 및 설문조사 기능을 제공하는 플랫폼 |
| game-matching-site.mdx | ### 실시간 통신과 웹소켓<br>실시간으로 데이터가 끊김 없이 전달되는 과정이 늘 궁금했기에, 이번 프로젝트에서는 실시간 채팅 기능을 직접 구현해보았습니다. 기존의 HTTP 프로토콜에서는 한계로 느꼈던 단방향 구조를 넘어, WebSocket의 양방향 통신 방식을 경험할 수 있었습니다. 이 경험을 통해 실시간 소통의 원리를 체감했고, 앞으로 더욱 즉각적이고 생동감 있는 서비스를 만들고 싶다는 목표가 생겼습니다. 사용자가 직관적으로 느낄 수 있는 실시간의 가치를 전달하는 개발자가 되고자 합니다. | 삭제 |
| game-matching-site.mdx | ### 비동기 렌더링과 사용자 경험(UX)<br>전체 화면이 새로고침될 때마다 사용자가 느끼는 부담을 줄이고자, 비동기 통신 기반의 부분 렌더링을 도입했습니다. 작은 기술적 선택이 사용자의 경험을 얼마나 크게 바꿀 수 있는지 직접 확인할 수 있었고, 그만큼 사용자 중심의 개발이 중요하다는 걸 배웠습니다. 앞으로도 성능을 높이면서 부드러운 인터랙션까지 고려해, 늘 사용자를 우선에 두는 뷰 구현에 앞장서겠습니다. | ### 채팅<br>WebSocket으로 파티방의 입퇴장 정보와 메시지를 전달했습니다. |
| game-matching-site.mdx | ### 아키텍처의 중요성과 객체지향 원칙<br>프로젝트가 점점 커지면서, 유지보수에 대한 고민이 커졌습니다. 이에 MVC 패턴과 레이어드 아키텍처를 현업에서 적용해보니, 코드의 캡슐화와 단일 책임 원칙이 얼마나 큰 신뢰와 안정성을 주는지 몸으로 느꼈습니다. 확장성 있는 구조를 고민하고, 동료 개발자도 쉽게 이해하고 관리할 수 있는 튼튼한 코드 베이스를 만들어가는 것이 저만의 개발 원칙이 되었습니다.<br>### 서버 동시성 제어와 WAS 스레드 풀<br>수많은 클라이언트가 몰려올 때 서버는 어떻게 효율적으로 요청을 처리할까 하는 궁금증에서부터 공부를 시작했습니다. 단순히 요청마다 스레드를 생성하는 것이 아닌, WAS가 스레드 풀을 활용해 자원 소모를 최소화하고 효율적으로 관리하는 구조임을 명확하게 이해할 수 있었습니다. 이 과정은 기능 구현에만 머무르지 않고, 시스템 전체 성능과 안정성까지 고려하는 개발자로 성장하는 데 밑거름이 되었습니다.<br>### 예외 상황과 데이터 정합성 관리<br>복잡한 로직 작업 중 예외가 발생하면 데이터에 치명적인 오류가 남을 수 있다는 점이 늘 걱정이었습니다. 이를 해결하고자 트랜잭션을 도입하며 롤백뿐만 아니라 전파 속성, 타임아웃, 격리 수준 등 세부적인 데이터 무결성 보장 방법도 깊이 배우게 되었습니다. 보이지 않는 곳의 예외까지 제어하는 노력을 통해, 언제 어떤 상황에서도 안정적인 시스템을 만드는 개발자로 성장해가고 있습니다.<br>### 함께 문제를 해결하는 협업의 가치<br>프로젝트에서 채팅 도메인이라는 중요한 역할을 맡게 됐을 때, 처음에는 막막함도 있었지만 팀원들과 끊임없이 소통하며 아이디어를 나누고, 시행착오를 공유하는 과정에서 혼자서는 얻지 못할 협업의 시너지를 경험했습니다. 덕분에 복잡한 문제도 함께 해결할 수 있었고, 앞으로도 동료들과 적극적으로 의견을 교환하며, 어떤 도전 앞에서도 함께 길을 찾는 신뢰받는 팀원으로 성장해 나가겠습니다. | ### 목록 조회<br>게임 장르를 변경하면 해당 필터를 비동기로 갱신했습니다. |
| ho-eat.mdx | 게시물의 url을 수집 후 해당 url로 이동하여 이미지url과 정확한 조회수를 수집했습니다. | 게시물의 url을 수집 후 해당 url로 이동하여 이미지url과 조회수를 수집했습니다. |
| ho-eat.mdx | #### 6. 레시피 더미데이터를 오라클 db에 저장63 | #### 6. 레시피 더미데이터를 오라클 db에 저장 |
| ho-eat.mdx | * 영어로 검색할 시 konply가 적용되지 않아 그대로 db에 저장 | * 영어로 검색할 시 KoNLPy가 적용되지 않아 그대로 db에 저장 |
| ho-eat.mdx | — | ## 레슨런 |
| ho-eat.mdx | ## 레슨런<br>### 상용 서비스 수준의 UI 분석 및 구현 경험<br>‘만개의 레시피’의 복잡한 웹 레이아웃을 직접 분석하고 클론 코딩을 진행한 경험이 있습니다. 이를 통해 HTML과 CSS의 동작 원리, 그리고 구조화된 마크업에 대한 이해를 깊이 있게 다질 수 있었습니다. 이러한 과정을 거치면서 각기 다른 환경에서도 안정적으로 동작하는 견고한 UI를 구현하는 역량을 키웠습니다. | ### 화면 구성<br>‘만개의 레시피’ 화면을 참고해 레시피 목록을 구현했습니다. |
| ho-eat.mdx | ### 사용자 친화적인 데이터 시각화 경험<br>C3.js 라이브러리를 활용하여 데이터를 직관적으로 이해할 수 있는 차트와 그래프로 시각화하는 작업을 수행하였습니다. 이 과정에서 프론트엔드 단계에서 데이터를 가공하고, 사용자에게 의미 있는 정보로 효과적으로 보여주는 데이터 핸들링 노하우 또한 습득하였습니다. | ### 조회 수 차트<br>c3.js로 카테고리별 총조회 수와 평균 조회 수를 표시했습니다. |
| ho-eat.mdx | ### 복잡한 쿼리 설계 및 성능 최적화에 대한 인식<br>단순한 데이터 조회를 넘어, 복잡한 요구사항을 충족하는 다중 테이블 조인과 집계 쿼리도 직접 작성해보며 RDBMS의 구조적 이해를 높였습니다. 특히 쿼리 작성 시 병목 현상을 고려하고, 조회 성능을 최적화하는 데이터베이스 튜닝의 기본기를 다졌다는 점에서 큰 성장을 느꼈습니다. | ### 집계 쿼리<br>테이블을 조인하고 카테고리별 조회 수를 집계했습니다. |
| mr-dog-ms-cat.mdx | subtitle: "AI을 활용한 반려동물 종합 플랫폼" | subtitle: "AI를 활용한 반려동물 종합 플랫폼" |
| mr-dog-ms-cat.mdx | COVID 19 이후 반려인이 1500만명으로 증가했습니다. 좀 더 재밌는 산책 방법을 알고 싶은 것, 같은 동네 반려인들과 소통하고 싶은 것, 편리한 반려용품 쇼핑을 한 곳에서 해결할 수 있도록 하는 플랫폼입니다. | 산책 경로 기록, 반려동물 친구 찾기와 반려용품 쇼핑을 한 곳에서 제공하는 플랫폼을 기획했습니다. |
| mr-dog-ms-cat.mdx | 반려동물이 사는 곳, 종, 상세설명 분석을 통해 반려동 물 친구를 추천해드립니다. 친구추가를 통해 반려동물 친구를 만들고 1대1 쪽지기능을 사용할 수 있습니다 | 반려동물이 사는 곳, 종, 상세설명 분석을 통해 반려동물 친구를 추천해드립니다. 친구추가를 통해 반려동물 친구를 만들고 1대1 쪽지기능을 사용할 수 있습니다 |
| mr-dog-ms-cat.mdx | 반려동물의 건강한 삶을 위해 해외 브랜드를 엄선하여 좋은 상품을 보급하고 있습니다. 반려동물의 편의와 행복을 위한다는 사명으로 꾸준히 연구하고 있습니다. | 반려용품 쇼핑 화면을 구성했습니다. |
| mr-dog-ms-cat.mdx | — | ## 레슨런 |
| mr-dog-ms-cat.mdx | ## 주요성과<br>### 데이터 증강과 클라우드 환경 도입으로 품종 분류 모델의 정확도 90% 초과 달성 | ### 품종 분류 학습<br>Google Colab의 GPU에서 이미지 회전과 반전을 적용해 모델을 학습했습니다. |
| mr-dog-ms-cat.mdx | #### 문제 상황:<br>반려동물 품종 이미지는 방대한 양이 필요하지만, 로컬 CPU 환경에서 이를 학습시키다 보니 컴퓨팅 자원이 부족해 병목 현상이 발생했습니다. 또한, 수집 가능한 원본 데이터의 수량이 절대적으로 부족해 초기 모델의 예측 정확도가 목표치인 90%에 한참 못 미쳤습니다. | ### 데이터 수집과 전처리<br>UiPath로 이미지 URL을 수집하고 NumPy로 모델 입력 배열을 구성했습니다. |
| mr-dog-ms-cat.mdx | #### 해결 방안:<br>먼저, 모델 학습 환경을 Google Colab의 **클라우드 GPU로 전환**하여 하드웨어 제약 문제와 훈련 속도를 크게 개선했습니다. 더불어, 데이터 부족 문제를 극복하고자 각도 변환, 이미지 반전 등 다양한 **데이터 증강 기법을 적용해 기존 이미지를 가공**했습니다. 이 과정을 통해 학습 데이터셋의 규모를 두 배 이상으로 확장하였습니다.<br>#### 성과:<br>이러한 개선을 바탕으로 컴퓨팅 리소스의 한계를 효과적으로 극복하고, 모델 학습을 안정적으로 완료할 수 있었습니다. 결국 반려동물 품종 분류 모델의 예측 정확도 또한 **목표였던 90%를 넘어서는 성과**를 거둘 수 있었습니다. 본 경험을 통해 한정된 환경에서도 창의적인 방법으로 문제를 해결하는 역량을 키울 수 있었다고 생각합니다.<br>## 레슨런<br>### 비동기 SPA 기반 UI/UX 최적화 경험<br>비동기 방식의 SPA를 도입하여 사용자 성향에 맞는 반려동물 추천 서비스를 직접 구현하는 과정에서 프론트엔드 렌더링 최적화와 사용자 경험 개선을 위해 다양한 시도를 했으며, 실제 업무 현장에서 UI/UX를 깊이 있게 다루는 실력을 키울 수 있었습니다.<br>### RPA를 이용한 데이터 수집 자동화<br>UiPath 등 RPA 도구를 적극 도입하여, 대규모 데이터 수집 프로세스를 자동으로 구축했습니다. 반복적이고 방대한 자료를 수집·정리하면서 자연스럽게 크롤링과 데이터 파이프라인 설계 능력을 높일 수 있었고, 실제 현장에서의 활용 방안도 몸소 익혔습니다.<br>### NumPy를 활용한 실전 데이터 전처리<br>다양하게 수집된 비정형 데이터들을 서비스 요구사항에 맞도록 효율적으로 가공하고 정제하는 과정에서 NumPy 등 데이터를 다루는 기술을 익혔습니다. 실제 현장 데이터의 복잡성을 경험하며, 작업 효율성을 높일 수 있던 노하우를 쌓았습니다.<br>### 머신러닝/딥러닝 실무 적용<br>이진 분류 문제부터 KNN, CNN 기반의 다중 분류 모델까지 다양한 AI 알고리즘을 직접 실무에 적용해왔습니다. 이 과정에서 ML/DL 모델의 특성을 파악하고 서비스와 기술을 유기적으로 접목시키는 능력을 발전시켰습니다.<br>### CORS 및 네트워크 이슈 해결<br>서로 다른 도메인 간 REST API 통신에서 발생하는 CORS 문제를 주도적으로 해결한 경험이 있습니다. 프록시 서버 설정, 프레임워크 차원의 세부 대응 등을 통해 네트워크 환경을 안정적으로 구축하고, 동시에 보안 정책에 대한 이해도 깊어졌습니<br>### 목표 달성과 책임 의식<br>기술적인 난이도가 높은 과제를 맡아 밤낮없이 몰입한 끝에, 초기에 계획했던 도전적인 목표를 모두 달성할 수 있었습니다. 이 과정에서 쉽지 않은 상황을 해결하는 문제 해결력과 집요함, 그리고 맡은 바에 대한 책임감을 몸소 배울 수 있었습니다. | ### 서비스 연동<br>Spring에서 Django의 추천 API를 호출했습니다. |

### 디자인 쪽 조치 필요

기술 아이콘 조치 없음. 25개 기술 모두 3차에 대조한 기존 스택과 일치한다. 19개 브랜드 아이콘과 6개 일반 도형을 사용한다. 신규 7건의 게시 범위는 승인 계획의 삭제 후보 목록과 다르므로 콘텐츠 승인 시 재확인이 필요하다.

### 남은 [ ] / 보류 / 추정

- 신규 7건 모두 프로젝트별 기간·역할을 채울 시트 근거가 없다. 기간 7건과 역할 미기입 6건 유지. Mr.강 & Ms.고의 역할은 기존 MDX에만 있다. ‘원본 근거 있음, 채움 제안’ 대상은 없다. 관리자 마이그레이션 외 6건의 category는 표의 추정값을 유지한다.
- 관리자 마이그레이션의 FCP·LCP·TBT·Speed Index, 반려동물 모델 정확도·학습량, 수습 실습의 성능·UX 효과는 시트에서 확인되지 않아 성과로 게시하지 않는다. Ho Eat의 Best20·Best100은 목록의 표시 개수다.
- 롯데 캐시 80%/약 6분의 1, 전환 9배/10배, 프리렌더링 총 9,000/10,000, 온보딩 60%/75%, FCP 2.7초/3초, 홈 10x/80%/60% 모두 확정 표기 없음. 전환 시간의 반복 횟수·페이지·기기·캐시 조건, 체인 규모·개인 기여도는 보류한다.
- 우리은행 웹뷰 오픈일·개선 후 TBT·통역 메신저·FAQ 근본 원인, 케이뱅크 교육 전후 시간·빌드 시간 변화·인원·탭 상한, 이포넷 검색 노출 변화, Pay2.0 개인 구현 범위·기술 스택·개선 수치는 보류한다.
- 두 행사 프로젝트의 개발 기간·동시 접속 규모, 경매 초당 요청 수, 사진 업로드 실패율은 [ ]로 유지한다.

### 신규 상세의 구현 근거와 성과 판정

| 파일 | 항목 | 사이트 표기 | 원본 근거 | 판정 | 조치 |
|---|---|---|---|---|---|
| admin-typescript-migration.mdx | 측정치·피드백 | 수정 전 FCP 79%·1.0초, LCP 60%·4.2초, TBT 31%·150ms, Speed Index 67%·1.9초, 긍정적 피드백 다수 | 경험 리스트업 20행에는 LCP 60%가 있지만 대상 프로젝트 미상. 롯데호텔_경험정리 28행은 후속 저장소의 구조만 확인 | 근거 없음 | 지표·피드백 삭제. 기존 상세에 명시된 인터페이스 정의, React.memo·React.lazy 사용만 기술 |
| e4-edu-aos.mdx | 메모리·화면 전환 | 단일 Activity와 Fragment Backstack | 경험 리스트업 6행은 평가 순위만 기재. MDX에는 화면 전환 구현과 FCM 처리 예시가 있으나 메모리·전환 측정 없음 | 근거 없음 | 오버헤드 감소·부드러움 삭제 |
| e4-edu-ios.mdx | 유지보수·결합도·UX | CustomViews, MVVM, 카메라·갤러리 연동 | 경험 리스트업 6행·이포넷_경험정리 2~6행에 해당 실습 없음. MDX에 뷰·상태 관리 및 이미지 업로드 구현 제시 | 근거 없음 | 결합도·부작용 최소화 및 가독성 향상 삭제 |
| e4-edu-web.mdx | 성능·개발 역량 | onBlur 폼 검증, pg_dump 백업·이미지 공유, JPA | 같은 탭에 결제 실습별 효과 없음. 기존 MDX의 구현 설명 및 폼·예외·시퀀스 코드 | 근거 없음 | 성능·확장성 평가 삭제. 상품번호의 날짜 8자리와 시퀀스 7자리는 구현 형식으로 유지 |
| game-matching-site.mdx | UX·안정성·협업 | WebSocket 파티방, 비동기 목록 | 경험 리스트업 6·14행, 사이드프로젝트_경험정리 2~8행에 게임 매칭 기록 없음. MDX의 room.jsp·Spring 핸들러에 메시지 분기 제시 | 근거 없음 | 사용자 체감·시스템 안정성·성장 평가 삭제 |
| ho-eat.mdx | UI·시각화·쿼리 성능 | 카테고리별 총·평균 조회 수, c3.js | 같은 탭에 레시피 프로젝트 없음. 기존 MDX에 집계 쿼리와 차트 표시 예시 | 근거 없음 | 상용 수준·직관성·튜닝 역량 삭제 |
| mr-dog-ms-cat.mdx | 인구·모델 성능·공급 및 연구 활동 | 수정 전 반려인 1500만 명, 데이터 두 배 이상, 정확도 90% 초과 | 같은 탭에 인구 통계·모델 측정·상시 운영 기록 없음. 상세의 CNN 예측 코드에는 평가 결과가 없음 | 근거 없음 | 수치·운영·역량 평가 삭제. 기존 상세의 이미지 증강·모델 입력과 추천 API 구현으로 한정 |

정적 출력의 연락 CTA는 `mailto:gihyeon5631@daum.net`이다. 홈에서 카드 href 14개 각각에 대해 동일 slug의 MDX와 생성된 상세 HTML을 확인했다. 홈과 상세 14개의 본문 텍스트에서도 보류 수치를 검색했다.

검증 결과 — `pnpm build` 통과(기존 이미지 관련 경고 6건), `npx tsc --noEmit` 통과.

### 4차 보완 (2026-12-01)

- 사용자 확인(포트폴리오 파이프라인 방, 2026-12-01): admin-typescript-migration 수치는 Lighthouse 측정값, mr-dog-ms-cat 정확도는 학습 후 모델이 출력한 정확도.
- 시트 `기타프로젝트_경험정리` 탭에 먼저 추가하고 스냅샷(docs/experience-master.md)에 같은 탭을 내보냄.
- 복원: admin-typescript-migration.mdx 구현 내용에 「Lighthouse 측정값」 FCP 79% 감소(1.0초), LCP 60% 감소(4.2초), TBT 31% 감소(150밀리초), Speed Index 67% 감소(1.9초). mr-dog-ms-cat.mdx 레슨런에 「학습 후 모델이 출력한 품종 분류 정확도는 목표였던 90%를 넘었습니다.」
- 남은 [ ]: 두 프로젝트의 회사명·기간, 괄호 안 값이 개선 후 값인지 감소폭인지, 정확도 정확한 수치.
- 검증: pnpm build, npx tsc --noEmit 통과.

## 4단계 최종 QA (리디자인 재점검, 2026-12-01 08:35 KST, 기준 커밋 000edc9)

- 빌드(`GITHUB_ACTIONS=true pnpm build`), `tsc --noEmit`, `pnpm lint` 모두 종료 코드 0이었습니다. lint 경고는 기존 no-img-element 6건입니다.
- 점검 범위는 17개 경로입니다(홈, 상세 14개, `/404.html`, `/404/`). 각 경로를 390×844, 1024×768, 1440×900 세 크기로 확인해 51개 화면을 점검했습니다.
- 콘솔 error, pageerror, 실패한 요청은 모두 0건입니다. 경고는 `THREE.Clock` deprecated, WebGL GPU stall, `SplitText called before fonts loaded`이며 동작에는 영향이 없습니다.
- 가로 스크롤과 overflow 요소는 0건입니다. 감지된 겹침은 모두 의도된 디자인으로 분류했습니다. 글래스 내비 링크가 canvas 위에 있는 경우, aria-hidden inert 복제 링크, 상세 페이지 하단 sticky 내비(화면 밖, translate-y-full), 히어로 레이어가 여기에 해당합니다.
- 내부 링크 17개는 모두 200입니다. 상세 페이지 헤더의 "프로젝트 목록으로"는 basePath를 유지한 채 `/portfolio/#projects`로 이동합니다.
- 외부 링크 10개 중 8개가 200입니다. Drive 이력서 링크는 Google 로그인으로 리다이렉트되지 않았고, 브라우저에서 바로 열렸습니다(제목 "Frontend Developer_김기현_이력서.pdf"). 그래서 통과로 판정했습니다. LinkedIn(999)과 e4net(403)은 봇 차단 응답이라 자동 점검으로 확인할 수 없었습니다.
- 메인 앵커 5개(요약, 프로젝트, 기술, 타임라인, 연락처)는 클릭 후 3.5초가 지나 다시 측정했습니다. 세 크기 모두 해당 섹션이 화면 상단에 위치했습니다(타임라인은 98px 아래). 클릭 후 800ms 시점의 측정값은 스크롤이 끝나기 전 값이어서 판정에서 제외했습니다.
- 복원된 텍스트를 확인했습니다. admin-typescript-migration의 Lighthouse 측정값(FCP 79% 감소(1.0초), LCP 60% 감소(4.2초), TBT 31% 감소(150밀리초), Speed Index 67% 감소(1.9초))과 mr-dog-ms-cat의 「학습 후 모델이 출력한 품종 분류 정확도는 목표였던 90%를 넘었습니다.」가 빌드 결과물에 반영되어 있습니다.
- 결론적으로 차단 이슈는 없습니다. 디자인·개발이나 경험 정리 봇에 되돌려 보낼 항목도 없습니다.
- 산출물은 `/workspace/portfolio-qa/redesign-000edc9/`에 있습니다(`qa-results.json`, 스크린샷 90여 장, `anchor2-*.png`, `drive-link.png`).

## AI 말투 점검 (2026-12-01, 기준 b259ee6, '이력서 관리' 지침)

프로젝트 설명, 홈 문구, 메타데이터를 점검했습니다. 헤더와 푸터의 링크 이름과 안내 문구는 원문을 유지했습니다.

### `app/layout.tsx`

| 수정 전 | 수정 후 |
| --- | --- |
| 롯데호텔 채널시스템과 케이뱅크 관리자 포털의 프론트엔드 공통 개발을 담당한 김기현의 포트폴리오 | 프론트엔드 개발자 김기현의 포트폴리오입니다. 롯데호텔 채널시스템과 케이뱅크 관리자 포털에서 공통 컴포넌트와 개발 환경을 맡았습니다. |

### `src/content/projects/admin-typescript-migration.mdx`

| 수정 전 | 수정 후 |
| --- | --- |
| 관리자 페이지 템플릿의 공통 레이아웃, 컴포넌트와 유틸리티를 TypeScript로 옮겼습니다. | 관리자 페이지 템플릿의 공통 레이아웃과 컴포넌트, 유틸리티를 TypeScript로 옮겼습니다. |
| MDI 환경에서 비활성 탭에 React.memo를 적용했습니다. | MDI에서 비활성 탭에 React.memo를 적용했습니다. |

### `src/content/projects/e4-edu-aos.mdx`

| 수정 전 | 수정 후 |
| --- | --- |
| 사내 수습 기간 실습 프로젝트로, Spring Boot를 통해 백엔드 서버를 구축하고, React.js를 통해 프론트엔드 애플리케이션을 개발했습니다. | 사내 수습 기간에 Spring Boot로 카드결제 서버를 구축하고 React.js로 웹 화면을 개발했습니다. |
| 선불 머니 충전, 상품 결제, 상품 판매 등의 기능이 구현되어 있습니다. Android와 SwiftUI를 통해 로그인과 회원가입을 구현하였고 그 외 기능은 Webview를 통해 구현했습니다. | 선불 머니 충전, 상품 결제와 판매는 Webview에서 처리했습니다. 로그인과 회원가입은 Android와 SwiftUI로 구현했습니다. |
| Nav Graph – Fragment Activity | Nav Graph를 사용한 Fragment Activity 화면 전환 |
| 앱 푸쉬 | 앱 푸시 |
| 충전, 거래 발생 시 FCM을 이용한 푸쉬 알림 | 충전, 거래 발생 시 FCM을 이용한 푸시 알림 |
| setOnFocusChangeListener와 setError속성을 사용하여 사용자가 focus를 다른 곳을 옮길 때 정규표현식을 이용하여 유효성 검사를 실시하도록 했습니다. | setOnFocusChangeListener로 입력란에서 포커스가 빠지는 시점을 확인했습니다. 입력값이 정규표현식과 맞지 않으면 setError로 오류를 표시했습니다. |
| 디바이스에서 첫 로그인 한 유저는 로그인 시 푸시알림 수신 동의 확인 알림 출력 후 이를 서버에 저장합니다. | 기기에서 처음 로그인하면 푸시 알림 수신 여부를 묻고, 응답과 FCM 토큰을 서버에 저장했습니다. |
| alt="푸쉬 동의 여부 UI | alt="푸시 동의 여부 UI |
| caption="푸쉬 동의 여부 UI | caption="푸시 동의 여부 UI |
| 거래 발생 시 푸쉬 동의한 유저에게 푸쉬 알림 전송 | 거래 발생 시 푸시 동의한 유저에게 푸시 알림 전송 |
| 거래 이력 발생 시 푸쉬 수신 동의한 유저에게 멀티쓰레드로 알림을 전송합니다. Notification이 여러 일 때 Group으로 처리하도록 했습니다. | 거래가 발생하면 멀티스레드로 수신에 동의한 사용자에게 알림을 보냈습니다. 기기에서는 여러 알림을 그룹으로 묶어 표시했습니다. |
| alt="푸쉬 메시지 예시 | alt="푸시 메시지 예시 |
| caption="푸쉬 메시지 예시 | caption="푸시 메시지 예시 |
| alt="푸쉬 메시지를 보내는 로직 | alt="푸시 메시지를 보내는 로직 |
| caption="service - 푸쉬 메시지를 보내는 로직 | caption="service - 푸시 메시지를 보내는 로직 |

### `src/content/projects/e4-edu-ios.mdx`

| 수정 전 | 수정 후 |
| --- | --- |
| 사내 수습 기간 실습 프로젝트로, Spring Boot를 통해 백엔드 서버를 구축하고, React.js를 통해 프론트엔드 애플리케이션을 개발했습니다. | 사내 수습 기간에 Spring Boot로 카드결제 서버를 구축하고 React.js로 웹 화면을 개발했습니다. |
| 선불 머니 충전, 상품 결제, 상품 판매 등의 기능이 구현되어 있습니다. Android와 SwiftUI를 통해 로그인과 회원가입을 구현하였고 그 외 기능은 Webview를 통해 구현했습니다. | 선불 머니 충전, 상품 결제와 판매는 Webview에서 처리했습니다. 로그인과 회원가입은 Android와 SwiftUI로 구현했습니다. |
| One Source Multi Use를 위하여 하나의 뷰 혹은 하나의 함수를 여러 곳에서 여러 용도로 사용할 수 있도록 했습니다. | 같은 뷰와 함수를 여러 화면에서 재사용했습니다. |
| JS Alert나 Confirm이 발생하였을 시 .alert,  . confirmationDialog을 사용하여 앱에서 처리 (브릿지 함수) | 브릿지 함수로 웹뷰의 JS Alert와 Confirm을 받아 앱의 .alert와 .confirmationDialog로 표시 |
| 유효성 검사를 통과해야 다른 필드가 쌓이는 UI 구현 | 입력값 검사를 통과하면 다음 입력란 표시 |
| 아이디 중복 검사, 비밀번호 확인, 정규식 검사 등 회원가입을 위한 유효성 검사를 통과하여야 다음 회원가입 절차를 진행할 수 있도록 했습니다. | 아이디 중복 검사, 비밀번호 확인, 정규식 검사를 각 단계에 두고, 검사를 통과하면 다음 입력란을 표시했습니다. |
| JS ↔ IOS 네이티브 Alert & Confirm 연동 | 웹뷰의 JS Alert와 Confirm을 iOS에서 처리 |
| 웹뷰에서 카메라에 접근이 가능하다는 점을 활용해 디바이스에서 직접 카메라를 찍거나 갤러리의 사진을 업로드 하는 기능을 구현했습니다. | 웹뷰에서 카메라로 찍은 사진이나 갤러리에서 고른 사진을 올릴 수 있게 했습니다. |

### `src/content/projects/e4-edu-web.mdx`

| 수정 전 | 수정 후 |
| --- | --- |
| 사내 수습 기간 실습 프로젝트로, Spring Boot를 통해 백엔드 서버를 구축하고, React.js를 통해 프론트엔드 애플리케이션을 개발했습니다. | 사내 수습 기간에 Spring Boot로 카드결제 서버를 구축하고 React.js로 웹 화면을 개발했습니다. |
| 선불 머니 충전, 상품 결제, 상품 판매 등의 기능이 구현되어 있습니다. Android와 SwiftUI를 통해 로그인과 회원가입을 구현하였고 그 외 기능은 Webview를 통해 구현했습니다. | 선불 머니 충전, 상품 결제와 판매는 Webview에서 처리했습니다. 로그인과 회원가입은 Android와 SwiftUI로 구현했습니다. |
| JPA는 엔터티 간의 연관관계와 이해하고 생명주기를 이해하며 코드를 짜는데 중점을 뒀습니다. | JPA 실습에서는 엔터티 간 연관관계와 생명주기를 살펴봤습니다. |
| React.js는 컴포넌트의 생명 주기를 이해하고 불필요한 렌더링을 줄이는 데에 중점을 뒀습니다. | React.js에서는 컴포넌트 생명주기를 살펴보고 불필요한 렌더링을 줄이는 데 집중했습니다. |
| SequenceStyleGenerator를 상속한 SequenceGenerator를 만들어 상품 등록 시 년월일+sequence 로 구성된 시퀀스를 생성하여 매일 시퀀스 초기화 | SequenceStyleGenerator를 상속한 SequenceGenerator를 만들어 상품 등록 시 날짜와 sequence를 조합한 번호를 생성하고 매일 시퀀스를 초기화 |
| 사용자가 폼 제출 버튼을 누르기 전에, 포커스가 인풋 창을 벗어나는 순간(`onBlur`) 즉각적인 피드백을 주도록 했습니다. 정규표현식과 Axios를 활용해 실시간 아이디 중복 검사를 수행합니다. | 사용자가 폼 제출 버튼을 누르기 전에, 포커스가 입력란을 벗어나는 순간(`onBlur`) 즉각적인 피드백을 주도록 했습니다. 정규표현식과 Axios를 활용해 실시간 아이디 중복 검사를 수행합니다. |
| 상품 번호(PK)를 단순 숫자가 아닌, 날짜 정보를 포함하는 형식(YYYYMMDD + 7자리 시퀀스)으로 자동 생성하기 위해 `SequenceStyleGenerator`를 커스텀했습니다. | 상품 번호(PK)를 단순 숫자가 아닌, 날짜 정보를 포함하는 형식(YYYYMMDD 뒤에 7자리 시퀀스)으로 자동 생성하기 위해 `SequenceStyleGenerator`를 커스텀했습니다. |

### `src/content/projects/e4net-homepage-renewal.mdx`

| 수정 전 | 수정 후 |
| --- | --- |
| Spring Boot 통합 빌드 지원하는 다국어 홈페이지 구현 | 다국어 홈페이지 개편과 Spring Boot 통합 빌드 |
| Express.js 기반의 회사 홈페이지를 Spring Boot + React.js로 리뉴얼하는 프로젝트입니다. | Express.js로 운영하던 회사 홈페이지를 Spring Boot와 React.js로 개편했습니다. |
| 프론트엔드 구조 설계와 TypeScript·Vite 개발 환경 구축, 공통 컴포넌트 개발, 다국어 구조 개선, 검색 엔진 최적화(SEO), 백엔드 통합 빌드와 자동 배포 구성을 담당했습니다. | 프론트엔드 구조 설계와 TypeScript와 Vite 개발 환경 구축, 공통 컴포넌트 개발, 다국어 구조 개선, 검색 엔진 최적화(SEO), 백엔드 통합 빌드와 자동 배포 구성을 담당했습니다. |
| 프론트엔드 아키텍처 설계 및 TypeScript·Vite 개발 환경 구축 | 프론트엔드 아키텍처 설계 및 TypeScript와 Vite 개발 환경 구축 |
| 헤더·푸터 등 공통 영역 담당 | 헤더와 푸터 등 공통 영역 담당 |
| 물리적 파일 분리로 인한 유지보수 비효율성 | 언어마다 따로 수정해야 했던 HTML |
| 이렇게 하드코딩된 방식은 레이아웃이나 디자인이 동일하더라도, 텍스트 한 줄만 수정하거나 공통 UI 요소를 변경할 때마다 모든 언어의 HTML 파일을 찾아 일일이 동일한 작업을 반복해야 했습니다. | 같은 레이아웃을 언어마다 복사해 둔 탓에 공통 UI를 바꿀 때마다 각 언어의 HTML 파일을 수정해야 했습니다. |
| 재사용성의 극대화: 디자인과 레이아웃이 같고 텍스트만 다를 경우, 물리적으로 파일을 여러 개 만들 필요 없이 단일 컴포넌트에서 다국어 텍스트를 적용할 수 있도록 설계했습니다. 이를 통해 불필요한 중복 코드를 줄이고, 컴포넌트를 보다 효율적으로 재사용하고자 했습니다. | 언어가 바뀌어도 디자인이 같은 화면은 하나의 컴포넌트로 관리하고 싶었습니다. |
| 번역 관리의 효율화 | 번역 수정과 재배포 |

### `src/content/projects/game-matching-site.mdx`

| 수정 전 | 수정 후 |
| --- | --- |
| 게임 파티 형성 플랫폼 | 게임 파티 모집과 실시간 채팅 |
| 사람들과의 파티를 형성하기 위한 채팅방 생성 및 실시간 채팅 기능, 카테고리 필터 기능, 추천 기능, 게시판 및 설문조사 기능을 제공하는 플랫폼 | 함께 게임할 사람을 찾는 서비스입니다. 카테고리로 파티를 찾거나 추천을 받고, 방을 만들어 실시간으로 대화할 수 있습니다. 게시판과 설문조사도 제공합니다. |
| 파티방을 생성하거나 파티방에 입장 시 로그인 체크를 실시했습니다. | 방을 만들거나 입장할 때 로그인 여부를 확인했습니다. |
| 또한 선택된 게임에 따라서 표시되어야할 필터가 비동기로 세팅되도록 했습니다. | 게임을 바꾸면 해당 게임의 필터를 비동기로 불러왔습니다. |

### `src/content/projects/glimpse-of-epiphany.mdx`

| 수정 전 | 수정 후 |
| --- | --- |
| 행사 사진 업로드 · 프로젝터 표시 · 운영자 관리 사이드프로젝트 | 참가자가 올린 사진을 프로젝터로 보여주는 행사 앱 |
| 기획·구조·기술 스택은 AI와 논의해 결정했고, 구현 대부분은 바이브 코딩으로 진행했습니다. | 기획, 구조, 기술 스택은 AI와 논의해 결정했고, 구현 대부분은 바이브 코딩으로 진행했습니다. |
| Vite · Turborepo · Supabase 기반 모노레포입니다. | Vite, Turborepo, Supabase 기반 모노레포입니다. |
| 참가자 · 프로젝터 · 운영자 앱을 나누고, API와 환경설정은 공유했습니다. | 참가자용, 프로젝터용, 운영자용 앱을 나누고, API와 환경설정은 공유했습니다. |
| Claude가 원인을 분석해 인코딩 처리와 결과 타입·크기 검증 코드를 수정했습니다. | Claude가 원인을 분석해 인코딩 처리와 결과의 타입과 크기 검증 코드를 수정했습니다. |

### `src/content/projects/ho-eat.mdx`

| 수정 전 | 수정 후 |
| --- | --- |
| 사람들이 자신의 음식레시피를 공유하고, 소통하며, 인기 순위를 확인할 수 있는 플랫폼입니다. | 레시피를 올리고 서로 의견을 나누는 서비스입니다. 카테고리별로 인기 레시피를 볼 수 있습니다. |
| 게시물의 url을 수집 후 해당 url로 이동하여 이미지url과 조회수를 수집했습니다. | 게시물 URL을 모은 뒤 각 게시물에서 이미지 URL과 조회 수를 수집했습니다. |
| 카테고리 별로 순위 조회 가능하도록 개발했습니다. | 카테고리별로 인기 순위를 조회하도록 했습니다. |
| 차트의 데이터 클릭 시 해당 카테고리 best100으로 이동하도록 했습니다. | 차트에서 항목을 누르면 해당 카테고리의 best100 목록을 열었습니다. |

### `src/content/projects/kbank-admin-portal.mdx`

| 수정 전 | 수정 후 |
| --- | --- |
| 프론트엔드 공통 담당으로 구조와 개발 환경을 설계했고, MDI·개발 가이드·교육·MR 코드 리뷰와 승인을 맡았습니다. | 프론트엔드 공통 담당으로 구조와 개발 환경을 설계했고, MDI를 개발하고 개발 가이드 작성과 교육, MR 코드 리뷰와 승인을 맡았습니다. |
| Turborepo·Module Federation으로 업무 앱과 공유 패키지를 분리하고, 공통 패키지를 공유하면서 업무 앱을 하나의 포털에 런타임으로 통합했습니다. | Turborepo와 Module Federation으로 업무 앱과 공유 패키지를 분리하고, 공통 패키지를 공유하면서 업무 앱을 하나의 포털에 런타임으로 통합했습니다. |
| 브라우저 탭 간 sessionStorage 공유·삭제 전파 패키지 구현 | 브라우저 탭 간 sessionStorage 공유와 삭제 전파 패키지 구현 |
| 운영 개발자 대상 교육·실습 자료 작성과 화면 개발 지원 | 운영 개발자 대상 교육 자료와 실습 자료 작성과 화면 개발 지원 |
| UI·유틸리티·타입은 여러 앱에서 함께 사용하도록 분리했습니다. | UI, 유틸리티, 타입은 여러 앱에서 함께 사용하도록 분리했습니다. |
| 케이뱅크의 기존 CI/CD·테스트 환경을 활용할 수 있다고 판단해 모노레포를 제안했습니다. | 케이뱅크의 기존 CI/CD와 테스트 환경을 활용할 수 있다고 판단해 모노레포를 제안했습니다. |
| 롯데호텔에서 FSD로 파일 탐색과 재사용은 나아졌지만, 서비스별 디렉터리가 여러 계층에 반복되고 한 서비스만 바꿔도 앱 전체를 빌드해야 했습니다. 이 경험을 바탕으로 케이뱅크 내 참고 프로젝트의 구조를 검토해, 업무 도메인을 별도 앱으로 나누고 공통 기능을 역할별 패키지로 묶는 방식을 제안·구축했습니다. | 롯데호텔에서 FSD로 파일 탐색과 재사용은 나아졌지만, 서비스별 디렉터리가 여러 계층에 반복되고 한 서비스만 바꿔도 앱 전체를 빌드해야 했습니다. 이 경험을 바탕으로 케이뱅크 내 참고 프로젝트의 구조를 검토해, 업무 도메인을 별도 앱으로 나누고 공통 기능을 역할별 패키지로 묶는 방식을 제안하고 구현했습니다. |
| 업무 앱과 공통 UI·설정·유틸리티의 책임을 구분했습니다. | 업무 앱과 공통 UI, 설정, 유틸리티의 책임을 구분했습니다. |
| packages/: 공통 UI·설정·유틸리티 | packages/: 공통 UI, 설정, 유틸리티 |
| 은행 관리자 애플리케이션 특성상, 여러 업무 화면을 한꺼번에 참고하면서 작업하는 경우가 많습니다. 하지만 한번에 하나의 화면만 볼 수 있도록 구현된 인터페이스에서는 업무 효율도 떨어질 수밖에 없었습니다. | 은행 관리자는 여러 업무 화면을 함께 참고해야 했습니다. 한 화면만 열 수 있으면 다른 업무의 조회 결과를 함께 볼 수 없었습니다. |
| 요청·응답·수신 핸들러와 React 훅·Provider로 구성했습니다. | 요청, 응답, 수신 핸들러와 React 훅과 Provider로 구성했습니다. |
| 공유·삭제 동작 여부를 제어하는 boolean/콜백 인터페이스를 제공하고, Confluence에 문서화했습니다. | 공유와 삭제 여부를 제어하는 boolean/콜백 인터페이스를 제공하고, Confluence에 문서화했습니다. |
| MDI 구현과 디버깅은 직접 했고, Gemini에는 작성한 소스와 설명을 바탕으로 구조 검토·다이어그램·문서 정리 지원을 받았습니다. | MDI 구현과 디버깅은 직접 했고, Gemini에는 작성한 소스와 설명을 바탕으로 구조 검토와 다이어그램 작성, 문서 정리를 요청했습니다. |
| 요청 범위 관리: 자물쇠 버튼 → 사유 입력 모달 → 마스킹 해제 API 호출 → 발급 토큰 저장·UI 갱신 흐름을 구현했습니다. 토큰은 메뉴·URL·HTTP 메서드별로 구분해 저장합니다. | 요청 범위 관리: 자물쇠 버튼을 누르면 사유 입력 창을 열었습니다. 사유를 입력하면 마스킹 해제 API를 호출하고 발급받은 토큰을 저장한 뒤 화면을 갱신했습니다. 토큰은 메뉴, URL, HTTP 메서드별로 구분해 저장합니다. |
| 만료·화면 변경 동기화: 서버의 마스킹 해제 토큰 정책과 연계해, 응답에서 마스킹 상태를 감지하면 로컬 토큰을 지우고 잠금 UI에 반영했습니다. 검색 조건 변경이나 화면 이탈 시에도 토큰을 정리했습니다. | 토큰 만료와 화면 변경 처리: 서버의 마스킹 해제 토큰 정책과 연계해, 응답에서 마스킹 상태를 감지하면 로컬 토큰을 지우고 잠금 UI에 반영했습니다. 검색 조건 변경이나 화면 이탈 시에도 토큰을 정리했습니다. |
| 기능 구현·설명·Confluence 문서화는 직접 했고, Gemini에는 다이어그램 제작만 요청했습니다. | 기능을 직접 구현하고 사용법을 설명한 뒤 Confluence에 문서로 남겼고, Gemini에는 다이어그램 제작만 요청했습니다. |
| React·TypeScript와 모노레포가 처음인 운영 개발자를 위해 Confluence 가이드와 실습 자료를 만들고 교육했습니다. | React, TypeScript, 모노레포가 처음인 운영 개발자를 위해 Confluence 가이드와 실습 자료를 만들고 교육했습니다. |
| 교육받은 운영 개발자가 가이드를 활용해 화면을 추가·수정하는 단계까지 진행했습니다. | 교육받은 운영 개발자가 가이드를 활용해 화면을 추가하고 수정했습니다. |

### `src/content/projects/lotte-hotel-renewal.mdx`

| 수정 전 | 수정 후 |
| --- | --- |
| 프론트엔드 공통 담당으로 아키텍처, 개발 및 빌드 환경, 공통 UI·모듈, 앱 브릿지, 개발 가이드와 교육을 맡았습니다. | 프론트엔드 공통 담당으로 아키텍처, 개발 및 빌드 환경, 공통 UI와 모듈, 앱 브릿지, 개발 가이드와 교육을 맡았습니다. |
| 체인·글로벌·아라이 영역으로 라우트를 나눴습니다. | 체인, 글로벌, 아라이 영역으로 라우트를 나눴습니다. |
| 2) UX 향상을 위한 Custom Preloading 구현 | 2) 링크에 마우스를 올리면 페이지 청크를 불러오는 Custom Preloading |
| 인프라팀과 긴밀히 협업하여 CloudFront 캐싱 정책을 수립했고, Vite 빌드 과정에서는 terser로 번들 파일을 압축해 리소스 용량을 줄였습니다. | 인프라팀과 CloudFront 캐싱 정책을 수립했고, Vite 빌드 과정에서는 terser로 번들 파일을 압축해 리소스 용량을 줄였습니다. |
| 인프라의 캐싱 이점을 최대한 살리면서도, 사용자에게 항상 최신 버전을 제공하고자 했습니다. 배포 과정 중 '화면 멈춤'을 방지하고 자연스럽게 새로고침이 이루어지도록 설계해 서비스 안정성과 UX를 동시에 잡을 수 있었습니다. | 배포 뒤에도 브라우저에 이전 버전이 남을 수 있어 캐시를 갱신했습니다. 이전 청크를 불러오지 못하면 페이지를 새로고침하도록 했습니다. |
| 배포 시 구버전 리소스·청크 로드 실패 대응 | 배포 시 구버전 리소스와 청크 로드 실패 대응 |
| 2s → 200ms | 2s에서 200ms로 |
| 정교한 캐시 무효화 전략: 타임스탬프로 쿼리스트링을 일괄 갱신하는 방식은 확실하게 캐시를 비우긴 하지만, 실제로 변경되지 않은 리소스까지 모두 대상이 된다는 단점이 있습니다. 앞으로는 번들러의 콘텐츠 해시(Content Hash)를 외부 정적 파일과도 완전히 연동하는 방법으로 개선해, 더 효율적이고 신뢰할 수 있는 캐시 관리 전략을 갖추고자 합니다. | 타임스탬프가 바뀌면 변경되지 않은 파일의 캐시도 갱신됩니다. 외부 정적 파일에도 번들러의 콘텐츠 해시(Content Hash)를 적용해 변경된 파일만 갱신하는 것이 다음 과제입니다. |
| 기존 React·S3 정적 호스팅과 개발 일정을 고려해야 했습니다. | 기존 S3에 정적 호스팅한 React 앱과 기존 개발 일정을 고려해야 했습니다. |
| 저는 기존 S3 인프라와 React 개발 체계를 최대한 건드리지 않으면서, SEO 요구 조건을 충족할 수 있는 Prerendering 기반 정적 HTML 생성 및 크롤링 자동화 워크플로를 설계하고 직접 구축했습니다. | 기존 S3 인프라와 React 앱을 유지하면서 검색용 HTML을 제공해야 했습니다. 페이지를 크롤링하고 Prerendering으로 정적 HTML을 만드는 과정을 설계하고 자동화했습니다. |
| SSR 전환 없이 기존 React·S3 정적 호스팅 환경을 유지하면서 검색용 HTML을 제공했습니다. 검색 순위나 노출 변화는 확인하지 않았습니다. | SSR 전환 없이 기존 S3에 정적 호스팅한 React 앱을 유지하면서 검색용 HTML을 제공했습니다. 검색 순위나 노출 변화는 확인하지 않았습니다. |
| 1,000페이지 약 4시간 → 30분 내외 (상세 자료 기재 기준) | 1,000페이지 처리 시간이 약 4시간에서 30분 내외로 단축 (상세 자료 기재 기준) |
| 크롤링 전략을 변경할 때 운영의 유연성이 부족했던 점이 아쉬웠습니다. 비록 객체지향 설계 원칙을 적용하여 구조를 유연하게 설계했지만, 크롤링 소스(Route와 Sitemap)를 바꿀 때마다 반드시 코드를 수정하고 재배포하는 절차를 거쳐야 했기 때문입니다. | 크롤링 경로를 Route에서 Sitemap으로 바꾸려면 코드를 수정하고 다시 배포해야 했습니다. |
| 앞으로는 CLI 환경 변수나 실행 시점을 활용해 전략 설정을 동적으로 주입받는 방식을 도입할 계획입니다. 이를 통해 코드 수정과 재배포 없이도 손쉽게 운영 전략을 조정할 수 있어, 개발자 경험 또한 한 단계 더 높아질 것으로 기대합니다. | 재배포 없이 크롤링 경로를 바꿀 수 있도록 CLI 환경 변수나 실행 시점에 설정을 전달하는 방식을 검토할 계획입니다. |
| 단순히 폴더를 재정리하는 것을 넘어, 각 요소의 '역할', '의존성', '변경 가능성'까지 체계적으로 관리하고자 FSD(Feature-Sliced-Design) 아키텍처를 도입했습니다. 이전 Pay2.0에서 업무 코드와 공통 코드가 섞여 관련 파일을 여러 위치에서 찾아야 했던 경험이 계기였습니다. | 코드의 역할에 따라 폴더를 나누고 계층 간 의존 방향을 정하려고 FSD(Feature-Sliced-Design)를 도입했습니다. 이전 Pay2.0에서 업무 코드와 공통 코드가 섞여 관련 파일을 여러 위치에서 찾아야 했던 경험이 계기였습니다. |
| app → pages → widgets → features → entities → shared 순으로 단방향 의존성을 갖는 계층 구조를 정립했고, 각 계층 내부는 비즈니스 도메인(slice), 혹은 기능(segment) 단위로 세분화해 관리했습니다. | app, pages, widgets, features, entities, shared 순으로 단방향 의존성을 갖는 계층 구조를 정립했고, 각 계층 내부는 비즈니스 도메인(slice), 혹은 기능(segment) 단위로 세분화해 관리했습니다. |
| 프레임워크에는 의존하지 않고 비즈니스 로직을 관리하고자, features 레이어의 model 영역은 React Hook 대신 순수 JavaScript로 작성하도록 기준을 세웠습니다. 이를 통해 특정 라이브러리에 대한 의존도를 줄이는 데 집중했습니다. | 비즈니스 로직을 React Hook과 분리하기 위해 features 계층의 model은 순수 JavaScript로 작성하도록 기준을 정했습니다. |
| 새로운 아키텍처를 고민하며, 아래 네 가지 핵심 원칙을 세웠습니다. | 폴더 구조를 정할 때 네 가지를 기준으로 삼았습니다. |
| FSD는 역할에 따라 계층이 명확히 구분되고, 비즈니스 도메인 중심의 물리적 인접성까지 확보할 수 있는 점이 특히 매력적이었습니다. | FSD를 선택한 이유는 역할별로 계층을 나누면서 같은 업무의 파일은 가까이 둘 수 있기 때문입니다. |
| 이 모든 요구를 가장 균형 있게 충족하는 체계적이고 명확한 구조를 제공한다고 판단했습니다. | 중복 문장 삭제 |
| 서비스 경계와 빌드 결합: 아라이·글로벌·체인 서비스별 디렉터리가 한 앱의 여러 계층에 반복 배치됐고, 서비스마다 깊이도 달라졌습니다. 공통 계층에 세션·GA 같은 업무 성격 로직이 남았고, 한 서비스만 바꿔도 앱 전체를 빌드해야 했습니다. | 서비스 경계와 빌드 결합: 아라이, 글로벌, 체인 서비스별 디렉터리가 한 앱의 여러 계층에 반복 배치됐고, 서비스마다 깊이도 달라졌습니다. 공통 계층에 세션과 GA 같은 업무 성격 로직이 남았고, 한 서비스만 바꿔도 앱 전체를 빌드해야 했습니다. |
| 후속 선택: 이 경험이 이후 [케이뱅크 서비스 관리자 포털](/projects/kbank-admin-portal/)에서 업무별 앱 경계와 Turborepo·Module Federation 구조를 검토한 배경이 됐습니다. | 후속 선택: 이 경험이 이후 [케이뱅크 서비스 관리자 포털](/projects/kbank-admin-portal/)에서 업무별 앱 경계와 Turborepo와 Module Federation을 쓰는 구조를 검토한 배경이 됐습니다. |
| 저는 단순히 데이터를 받아오는 수준을 넘어서, 확장 가능한 서버 상태 관리 필요성을 인식했습니다. 이에 TanStack Query를 도입했고, 아래와 같은 핵심 전략을 마련했습니다. | 페이지를 옮겨도 이미 조회한 호텔 정보와 공통 코드를 재사용하려고 TanStack Query를 도입했습니다. |
| 2) API 호출의 철저한 캡슐화 | 2) API 호출을 공통 훅으로 분리 |
| 4) 렌더링 효율 극대화 | 4) 화면에 필요한 필드만 구독 |
| 호텔·언어별 캐시 관리 | 호텔과 언어별 캐시 관리 |
| 호텔 코드·상세 ID·언어별 쿼리 키와 데이터 성격별 갱신 주기를 관리해, 이미 받은 데이터를 페이지 이동 시 재사용하도록 했습니다. 중복 호출 감소율은 [ ]입니다. | 호텔 코드, 상세 ID, 언어별 쿼리 키와 데이터 성격별 갱신 주기를 관리해, 이미 받은 데이터를 페이지 이동 시 재사용하도록 했습니다. 중복 호출 감소율은 [ ]입니다. |
| Controls 제공: 다양한 props 조합을 직접 UI 상에서 실시간으로 조작할 수 있게 해, 컴포넌트가 가진 여러 상태나 옵션 변화를 바로바로 확인할 수 있도록 했습니다. | Controls에서 props를 바꾸면 컴포넌트 상태가 어떻게 달라지는지 확인할 수 있게 했습니다. |
| 엣지 케이스 시각화: 네트워크 지연, 에러, 데이터 부재 등 다양한 예외 상황을 별도의 story로 작성하여, 코드가 바뀌더라도 디자인 의도대로 제대로 동작하는지 한 번 더 확인할 수 있는 안전장치를 마련했습니다. | 코드를 수정한 뒤 네트워크 지연, 오류, 빈 데이터 상태의 화면을 확인할 수 있도록 각각 story를 작성했습니다. |
| Storybook에 사용 예제와 지연·오류·빈 데이터 상태의 story를 제공해, 공통 컴포넌트를 찾아 바로 적용할 수 있게 했습니다. | Storybook에 사용 예제와 지연, 오류, 빈 데이터 상태의 story를 제공해, 공통 컴포넌트를 찾아 바로 적용할 수 있게 했습니다. |
| MSW(Mock Service Worker) 고도화: 기존에 단순 JSON Server나 Mock 파일을 사용하던 방식에서 벗어나, 네트워크 레이어 자체를 가로채는 MSW 도입으로 컴포넌트 내부 fetch/axios 코드를 따로 수정하지 않고도 실제 프로덕션 환경과 유사하게 개발·테스트하려고 합니다. | MSW(Mock Service Worker) 고도화: 기존에 단순 JSON Server나 Mock 파일을 사용하던 방식에서 벗어나, 네트워크 레이어 자체를 가로채는 MSW 도입으로 컴포넌트 내부 fetch/axios 코드를 따로 수정하지 않고도 실제 프로덕션 환경과 유사하게 개발하고 테스트할 계획입니다. |

### `src/content/projects/mr-dog-ms-cat.mdx`

| 수정 전 | 수정 후 |
| --- | --- |
| 부트캠프의 파이널 프로젝트로서, 머신러닝(svm, tf-idf, knn), 딥러닝(cnn)을 활용한 반려동물 친구 추천, 반려동물 추천, 반려동물 품종 분석 기능이 포함된 반려동물 종합 플랫폼을 개발했습니다. | 부트캠프 최종 프로젝트에서 머신러닝(svm, tf-idf, knn)으로 두 가지 추천 기능을 만들었습니다. 설문 응답으로 강아지와 고양이 중 하나를 추천하고, 반려동물 소개글로 비슷한 성향의 친구를 찾았습니다. 사진 속 품종 분석에는 딥러닝(cnn)을 사용했습니다. |
| 성향분석 동물추천 – 나는 과연 강아지와 고양이 중 무엇이 어울릴까? | 설문 응답을 바탕으로 강아지와 고양이 중 추천 |
| 품종분석 - 이 고양이 혹은 강아지의 품종이 궁금해! | 사진 속 고양이와 강아지의 품종 분석 |

### `src/content/projects/sectanine-pay2.mdx`

| 수정 전 | 수정 후 |
| --- | --- |
| SPC 관리자 페이지 · 웹뷰 · MDI 경험과 구조 회고 | SPC 관리자 페이지와 웹뷰, MDI 개발 |
| SPC 관리자 페이지와 웹뷰, MDI 개발 경험이 있는 Pay2.0 프로젝트입니다. 회사는 Sect9ine이며, 참여 기간은 2023.01 – 2023.07입니다. | Sect9ine의 Pay2.0 프로젝트에서 SPC 관리자 페이지와 웹뷰, MDI 개발에 참여했습니다. 참여 기간은 2023.01 – 2023.07입니다. |

### `src/content/projects/woori-samsung-wallet-money.mdx`

| 수정 전 | 수정 후 |
| --- | --- |
| 한 프로젝트 안에서 두 갈래의 작업을 맡았습니다. | 계정계에서는 해외 QR 결제를 연동했고, 모바일 웹뷰에서는 카드번호 조회와 FAQ를 개발했습니다. |
| C 계정계 · 텐페이 해외 QR 결제 연동: 담당 계정계 프로그램 개발, 오픈 후 안정화 | C 계정계의 텐페이 해외 QR 결제 연동: 담당 계정계 프로그램 개발, 오픈 후 안정화 |
| 모바일 웹뷰 리뉴얼(JSP → Spring Boot + Next.js): 진행 중인 프로젝트에 합류해 카드번호 조회와 FAQ 개발 | 모바일 웹뷰 리뉴얼(JSP에서 Spring Boot와 Next.js로 전환): 진행 중인 프로젝트에 합류해 카드번호 조회와 FAQ 개발 |
| 결제 흐름도는 PM·개발 책임자가 작성했고, 저는 이를 바탕으로 기술 질의응답을 통역했습니다. | 결제 흐름도는 PM과 개발 책임자가 작성했고, 저는 이를 바탕으로 기술 질의응답을 통역했습니다. |
| 1. C 계정계 · 텐페이 해외 QR 연동 | 1. C 계정계의 텐페이 해외 QR 연동 |
| C와 SQL로 거래 전문 필드를 매핑하고, 전문 인터페이스 추가·변경과 거래 파라미터 등록을 진행했습니다. | C와 SQL로 거래 전문 필드를 매핑하고, 전문 인터페이스를 추가하거나 수정하고 거래 파라미터를 등록했습니다. |
| 해외 QR 거래내역·취소거래 처리결과 조회 수신, 환율 조회 수신, 인증 전문 통지 수신 등 담당 프로그램을 개발했습니다. | 해외 QR 거래내역과 취소거래 처리결과 조회 수신, 환율 조회 수신, 인증 전문 통지 수신 등 담당 프로그램을 개발했습니다. |
| 방대한 기존 시스템에서 담당자 문의와 참고 소스 탐색으로 구현에 필요한 정보를 확보했습니다. | 기존 프로그램의 소스를 찾아보고 담당자에게 구현에 필요한 내용을 확인했습니다. |
| PM·개발 책임자가 작성한 시퀀스 다이어그램과 결제 업무 흐름을 숙지하고 영어로 설명했습니다. | PM과 개발 책임자가 작성한 시퀀스 다이어그램과 결제 업무 흐름을 숙지하고 영어로 설명했습니다. |
| 회의에서 국내 팀의 요청을 텐페이에 전달하고, 텐페이의 답변을 PM·개발 책임자에게 한국어로 통역했습니다. 흐름 변경 의견, 필드 추가 요청, 오류 응답 규격 호환 여부 같은 기술 질의가 대상이었습니다. | 회의에서 국내 팀의 요청을 텐페이에 전달하고, 텐페이의 답변을 PM과 개발 책임자에게 한국어로 통역했습니다. 흐름 변경 의견, 필드 추가 요청, 오류 응답 규격 호환 여부 같은 기술 질의가 대상이었습니다. |
| 2. 모바일 웹뷰 · 카드번호 조회 | 2. 모바일 웹뷰의 카드번호 조회 |
| Next.js: 조회 화면 UI, 조회용 훅·인터페이스·API 호출, 로딩·오류 처리, 카드번호 복사와 토스트를 개발했습니다. 기존 공통 HOC·컴포넌트와 컨벤션을 따랐습니다. | Next.js: 조회 화면 UI, 조회용 훅과 인터페이스, API 호출과 로딩 및 오류 처리, 카드번호 복사와 토스트를 개발했습니다. 기존 공통 HOC와 컴포넌트와 컨벤션을 따랐습니다. |
| Spring Boot: Controller·Service를 작성하고 세션의 사용자 정보를 조회해 카드번호 조회에 연결했습니다. | Spring Boot: Controller와 Service를 작성하고 세션의 사용자 정보를 조회해 카드번호 조회에 연결했습니다. |
| 계정계 소스와 계정계·WAS 로그를 확인해 요청 구분값을 다르게 보내야 한다는 점을 찾아 반영했습니다. | 계정계 소스와 계정계와 WAS의 로그를 확인해 요청 구분값을 다르게 보내야 한다는 점을 찾아 반영했습니다. |
| 수정 후 조회 결과를 계정계·WAS 로그의 정보와 대조해 일치를 확인했습니다. | 수정 후 조회 결과를 계정계와 WAS의 로그의 정보와 대조해 일치를 확인했습니다. |
| 웹의 복사완료 토스트를 제거했습니다. 테스트 단말에서 관측한 현상이며 모든 Android 버전의 동작으로 일반화하지 않습니다. | 해당 Android 테스트폰에서 두 알림을 확인한 뒤 웹의 복사 완료 토스트를 제거했습니다. |
| 3. 모바일 웹뷰 · FAQ | 3. 모바일 웹뷰의 FAQ |
| 4. JSP · Next.js 성능 비교와 병목 보고 | 4. JSP와 Next.js의 성능 비교와 병목 보고 |
| 카드번호 조회 · FAQ | 카드번호 조회와 FAQ |

### `src/content/projects/worth-it-auction.mdx`

| 수정 전 | 수정 후 |
| --- | --- |
| 오프라인 행사 참가자들을 위한 실시간 가치 경매 웹 애플리케이션 및 현황판 대시보드 | 행사장에서 휴대폰으로 입찰하는 가치 경매 앱과 실시간 현황판 |
| 기획·아키텍처·기술 스택은 AI와 대화하며 함께 결정했습니다. | 기획, 아키텍처, 기술 스택은 AI와 대화하며 함께 결정했습니다. |
| 구현 대부분은 바이브 코딩으로 진행했습니다. 모든 코드를 직접 작성했다는 의미가 아닙니다. | 구현 대부분은 바이브 코딩으로 진행했습니다. |

### `src/features/project-card/data/projects.ts`

| 수정 전 | 수정 후 |
| --- | --- |
| 여러 업무 도메인을 하나의 관리자 포털로 통합하는 프로젝트에서 프론트엔드 공통 담당으로 구조와 개발 환경을 설계했습니다. Turborepo·Module Federation으로 업무 앱과 공유 패키지를 분리하고 런타임에 통합했습니다. | 여러 업무 도메인을 하나의 관리자 포털로 통합하는 프로젝트에서 프론트엔드 구조와 공통 개발 환경을 설계했습니다. Turborepo와 Module Federation으로 업무 앱과 공유 패키지를 분리하고 런타임에 통합했습니다. |
| 롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당으로 아키텍처, 빌드 환경, 공통 UI·모듈, 앱 브릿지, 가이드와 교육을 맡았습니다. | 롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당으로 아키텍처, 빌드 환경, 공통 UI와 모듈, 앱 브릿지, 가이드와 교육을 맡았습니다. |
| 롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당으로 아키텍처, 빌드 환경, 공통 UI·모듈, 앱 브릿지, 가이드와 교육을 맡았습니다. Puppeteer 기반 프리렌더링으로 기존 React·S3 정적 호스팅 환경에서 검색용 HTML을 제공했습니다. | 롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당으로 아키텍처, 빌드 환경, 공통 UI와 모듈, 앱 브릿지, 가이드와 교육을 맡았습니다. Puppeteer 기반 프리렌더링으로 기존 S3에 정적 호스팅한 React 앱에서 검색용 HTML을 제공했습니다. |
| Express.js 기반 홈페이지를 React·Spring Boot로 개편하며 프론트엔드 구조와 개발 환경을 담당했습니다. | Express.js 기반 홈페이지를 React와 Spring Boot로 개편하면서 프론트엔드 구조와 개발 환경을 담당했습니다. |
| Express.js 기반 홈페이지를 React·Spring Boot로 개편하며 프론트엔드 구조와 TypeScript·Vite 개발 환경을 담당했습니다. 한국어·영어·중국어 페이지의 중복 레이아웃을 공통 컴포넌트와 언어별 Properties로 분리하고, Maven 통합 빌드와 GitLab CI/CD 자동 배포를 구성했습니다. | Express.js 기반 홈페이지를 React와 Spring Boot로 개편하면서 프론트엔드 구조와 TypeScript와 Vite 개발 환경을 담당했습니다. 한국어, 영어, 중국어 페이지의 중복 레이아웃을 공통 컴포넌트와 언어별 Properties로 분리하고, Maven 통합 빌드와 GitLab CI/CD 자동 배포를 구성했습니다. |
| SPC 관리자 페이지·웹뷰·MDI 개발 경험입니다. 이때의 폴더 구조 회고가 이후 롯데호텔 FSD 도입의 계기가 됐습니다. | SPC 관리자 페이지와 웹뷰, MDI 개발에 참여했습니다. 같은 업무의 파일을 여러 폴더에서 찾아야 했습니다. 이후 롯데호텔에서 FSD를 도입한 계기였습니다. |
| SPC 관리자 페이지·웹뷰·MDI 개발 경험입니다. 개인 구현 범위와 기술 스택은 [ ]입니다. | SPC 관리자 페이지와 웹뷰, MDI 개발에 참여했습니다. 개인 구현 범위와 기술 스택은 [ ]입니다. |
| 오프라인 행사 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황을 보는 사이드프로젝트입니다. 기획·아키텍처·스택은 AI와 함께 결정했고 구현 대부분은 바이브 코딩으로 진행했습니다. | 오프라인 행사 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황을 보는 사이드프로젝트입니다. 기획, 아키텍처, 스택은 AI와 함께 결정했고 구현 대부분은 바이브 코딩으로 진행했습니다. |
| 오프라인 행사 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황을 보는 사이드프로젝트입니다. 기획·아키텍처·기술 스택을 AI와 대화하며 결정했고, 구현 대부분은 바이브 코딩으로 진행했습니다. | 오프라인 행사 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황을 보는 사이드프로젝트입니다. 기획, 아키텍처, 기술 스택을 AI와 대화하며 결정했고, 구현 대부분은 바이브 코딩으로 진행했습니다. |
| 행사 참가자가 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리하는 사이드프로젝트입니다. 설계는 AI와 논의했고, 레이아웃·컴포넌트 CSS와 업로드 오류 검증은 직접 했습니다. | 행사 참가자가 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리하는 사이드프로젝트입니다. 설계는 AI와 논의했고, 레이아웃과 컴포넌트 CSS를 직접 작성했습니다. 업로드 오류를 수정한 뒤에는 사진을 다시 올려 확인했습니다. |
| 행사 참가자가 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리하는 사이드프로젝트입니다. 기획·구조·스택을 AI와 논의했고 구현 대부분은 바이브 코딩입니다. Figma MCP로 기본 틀을 잡은 뒤 레이아웃·컴포넌트 CSS는 직접 작업했습니다. | 행사 참가자가 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리하는 사이드프로젝트입니다. 기획, 구조, 스택을 AI와 논의했고 구현 대부분은 바이브 코딩입니다. Figma MCP로 기본 틀을 잡은 뒤 레이아웃과 컴포넌트의 CSS는 직접 작업했습니다. |
| 관리자 페이지 템플릿의 공통 레이아웃, 컴포넌트와 유틸리티를 TypeScript로 옮겼습니다. | 관리자 페이지 템플릿의 공통 레이아웃과 컴포넌트, 유틸리티를 TypeScript로 옮겼습니다. |
| 사내 카드결제 실습에서 Android 로그인·회원가입 화면과 FCM 거래 알림을 구현했습니다. | 사내 카드결제 실습에서 Android 로그인 화면과 회원가입 화면을 만들고, FCM으로 거래 알림을 보냈습니다. |
| 사내 카드결제 실습에서 SwiftUI 회원가입 화면과 웹뷰의 카메라·갤러리 연동을 구현했습니다. | 사내 카드결제 실습에서 SwiftUI 회원가입 화면과 웹뷰의 카메라와 갤러리 연동을 구현했습니다. |
| 사내 수습 기간 실습 프로젝트로, Spring Boot를 통해 백엔드 서버를 구축하고, React.js를 통해 프론트엔드 애플리케이션을 개발했습니다. | 사내 수습 기간에 Spring Boot로 카드결제 서버를 구축하고 React.js로 웹 화면을 개발했습니다. |
| 사람들과의 파티를 형성하기 위한 채팅방 생성 및 실시간 채팅 기능, 카테고리 필터 기능, 추천 기능, 게시판 및 설문조사 기능을 제공하는 플랫폼 | 함께 게임할 사람을 찾는 서비스입니다. 카테고리 필터와 추천으로 파티를 찾고, 방을 만들어 실시간으로 대화할 수 있습니다. 게시판과 설문조사도 제공합니다. |
| 사람들이 자신의 음식레시피를 공유하고, 소통하며, 인기 순위를 확인할 수 있는 플랫폼입니다. | 레시피를 올리고 서로 의견을 나누는 서비스입니다. 카테고리별로 인기 레시피를 볼 수 있습니다. |
| 부트캠프의 파이널 프로젝트로서, 머신러닝(svm, tf-idf, knn), 딥러닝(cnn)을 활용한 반려동물 친구 추천, 반려동물 추천, 반려동물 품종 분석 기능이 포함된 반려동물 종합 플랫폼을 개발했습니다. | 부트캠프 최종 프로젝트에서 머신러닝(svm, tf-idf, knn)으로 두 가지 추천 기능을 만들었습니다. 설문 응답으로 강아지와 고양이 중 하나를 추천하고, 반려동물 소개글로 비슷한 성향의 친구를 찾았습니다. 사진 속 품종 분석에는 딥러닝(cnn)을 사용했습니다. |

### `src/widgets/home/model/hero-layers.ts`

| 수정 전 | 수정 후 |
| --- | --- |
| Module Federation 관리자 포털, Turborepo·pnpm 모노레포 | Module Federation 관리자 포털, Turborepo와 pnpm 모노레포 |

### `src/widgets/home/model/project-highlights.ts`

| 수정 전 | 수정 후 |
| --- | --- |
| Confluence 가이드·실습으로 운영 개발자 교육, MR에서 구조와 훅 사용을 리뷰하고 승인 | Confluence 가이드와 실습으로 운영 개발자를 교육했습니다. MR에서 구조와 훅 사용을 검토하고 승인했습니다. |
| Puppeteer 프리렌더링으로 기존 React·S3 정적 호스팅에서 검색용 HTML 제공, 처리량 250→2,000페이지/시간 | S3에 정적 호스팅한 React 앱에서 Puppeteer로 검색용 HTML을 만들었습니다. 시간당 처리량은 250페이지에서 2,000페이지로 늘었습니다. |
| 링크 호버 시 청크를 미리 불러와 적용 화면 전환 2s→200ms(측정 환경: 브라우저 개발자 도구 네트워크 탭) | 브라우저 개발자 도구의 네트워크 탭에서 측정한 화면 전환 시간은 링크 호버 프리로딩 적용 전 2s, 적용 후 200ms였습니다. |
| 호텔·언어별 쿼리 키와 갱신 주기 관리, Storybook에 사용 예제와 오류·빈 데이터 상태 제공 | 호텔과 언어에 따라 쿼리 키를 나누고 갱신 주기를 관리했습니다. Storybook에는 사용 예제와 오류 화면, 데이터가 없을 때의 화면을 담았습니다. |
| 한국어·영어·중국어 페이지의 중복 레이아웃을 공통 컴포넌트와 언어별 Properties로 분리 | 한국어, 영어, 중국어 페이지의 중복 레이아웃을 공통 컴포넌트와 언어별 Properties로 분리 |
| 헤더·푸터 담당 | 헤더와 푸터 담당 |
| SPC 관리자 페이지·웹뷰·MDI 개발 경험 | SPC 관리자 페이지와 웹뷰, MDI 개발에 참여 |
| 업무·공통 코드가 섞인 폴더 구조 회고가 이후 롯데호텔 FSD 도입의 계기 | 업무 코드와 공통 코드가 흩어져 파일을 찾기 어려웠습니다. 이후 롯데호텔에서 FSD를 도입했습니다. |
| 기획·아키텍처·스택은 AI와 함께 결정, 구현 대부분은 바이브 코딩 | 기획, 아키텍처, 스택은 AI와 함께 결정, 구현 대부분은 바이브 코딩 |
| 레이아웃·컴포넌트 CSS를 직접 작성하고, iOS 카카오톡 업로드 실패 수정을 재업로드로 검증 | 레이아웃과 컴포넌트 CSS를 직접 작성했습니다. 업로드 오류를 수정한 뒤 iOS 카카오톡에서 사진을 다시 올려 확인했습니다. |
| 구조·빌드 | 구조와 빌드 |
| 품질·문서 | 품질과 문서 |
| 프론트엔드 구조·개발 환경 담당 | 프론트엔드 구조와 개발 환경 담당 |

### `src/widgets/home/ui/CareerSection.tsx`

| 수정 전 | 수정 후 |
| --- | --- |
| 참여 프로젝트 · 롯데호텔 채널시스템 / 케이뱅크 관리자 포털 | 롯데호텔 채널시스템과 케이뱅크 관리자 포털 |
| 프론트엔드 성능 최적화 | 롯데호텔 페이지 청크 프리로딩 |
| &lt;SectionTitle title="Career" subtitle="저의 경력 사항입니다." | &lt;SectionTitle title="Career" subtitle="참여 프로젝트와 담당 업무" |

### `src/widgets/home/ui/HeroSection.tsx`

| 수정 전 | 수정 후 |
| --- | --- |
| who makes better Experiences! | a frontend developer who builds shared components and routing for web apps. |
| Lotte Hotel · Reported page transition | At Lotte Hotel, page transitions on screens with hover preloading went from |
| 2s → 200ms | 2s to 200ms |
| with hover preloading • Prerendering throughput | in the browser network panel. Prerendering throughput rose from |
| 250 → 2,000 | 250 to 2,000 |
| pages/hour • Query keys &amp; refresh policies per hotel·language | pages per hour. I also managed query keys and refresh policies by hotel and language. |

### `src/widgets/home/ui/IntroResultsSection.tsx`

| 수정 전 | 수정 후 |
| --- | --- |
| 담당으로 아키텍처, 개발 환경, 공통 UI·모듈, 가이드와 교육을 | 담당으로 아키텍처, 개발 환경, 공통 UI와 모듈, 가이드와 교육을 |

### `src/widgets/home/ui/LayeredHero.tsx`

| 수정 전 | 수정 후 |
| --- | --- |
| 화면 한 장 뒤의 구조를 만드는 프론트엔드 개발자입니다. | 프론트엔드 개발자로서 여러 업무 화면이 함께 쓰는 컴포넌트와 라우팅을 개발했습니다. |

### `src/widgets/home/ui/MyExpertiseSection.tsx`

| 수정 전 | 수정 후 |
| --- | --- |
| Skilled in enhancing developer experience through build tools, testing frameworks, and clear documentation. | Wrote Confluence guides and ran hands-on sessions for developers maintaining the Kbank portal. |

### `src/widgets/home/ui/OnePageHero.tsx`

| 수정 전 | 수정 후 |
| --- | --- |
| 담당으로 아키텍처, 개발 환경, 공통 UI·모듈, 가이드와 교육을 | 담당으로 아키텍처, 개발 환경, 공통 UI와 모듈, 가이드와 교육을 |

### `src/widgets/home/ui/ProjectOverviewSection.tsx`

| 수정 전 | 수정 후 |
| --- | --- |
| AI와 설계를 결정·논의하고 구현 대부분은 바이브 코딩으로 진행했습니다. | AI와 설계를 논의하고 구현 대부분은 바이브 코딩으로 진행했습니다. |

### `src/widgets/home/ui/ProjectsSection.tsx`

| 수정 전 | 수정 후 |
| --- | --- |
| 직접 참여하고 개발한 프로젝트들입니다. | 업무 프로젝트와 개인 프로젝트 |
| Personal의 두 행사 프로젝트는 기획·설계를 AI와 함께 결정하고 구현 | 두 행사 프로젝트의 기획과 설계는 AI와 함께 결정했습니다. 구현 |
| 대부분을 바이브 코딩으로 진행했습니다. 경매 프로젝트에서는 설계를 함께 결정했고, 사진 프로젝트에서는 레이아웃과 컴포넌트 CSS를 직접 작성하고 업로드 수정을 검증했습니다. | 대부분은 바이브 코딩으로 진행했습니다. 사진 프로젝트에서는 레이아웃과 컴포넌트 CSS를 직접 작성하고 업로드 오류 수정 결과를 확인했습니다. |

### `src/widgets/home/ui/SkillsSection.tsx`

| 수정 전 | 수정 후 |
| --- | --- |
| 주로 사용하는 기술 스택입니다. 새로운 기술을 배우는 것을 즐깁니다. | 프로젝트에서 사용한 기술 |

### 확인 필요

- 관리자 페이지의 Lighthouse 감소율은 변경 전 측정값과 측정 조건을 확인해야 합니다.
- 롯데호텔 프리렌더링 처리량의 근거는 상세 자료입니다. 실행 로그와 측정 환경, FCP 측정 조건, 중복 API 요청의 측정 대상과 관측 기간은 확인이 필요합니다.
- 케이뱅크의 빌드 시간 변화와 교육 전후 소요 시간, 이포넷 개편 후 검색 노출 변화는 [ ]로 남겼습니다.
- Pay2.0의 개인 구현 범위, 기술 스택, 개선 수치는 확인이 필요합니다.
- 두 행사 프로젝트의 개발 기간과 동시 접속자 수는 미확인입니다. 약 150~200명은 각 프로젝트의 행사 이용자 추정치입니다. 경매의 초당 요청 수와 사진 앱의 업로드 실패율은 [ ]로 남겼습니다.
- 반려동물 품종 분류 정확도 90%를 넘었다는 기록의 평가 데이터와 측정 조건, 친구 추천 설명에 나오는 워드 임베딩과 TF-IDF의 관계는 확인이 필요합니다.
- 우리은행 웹뷰의 오픈일은 확인이 필요합니다. 성능 개선은 적용되지 않아 개선 후 TBT는 [ ]로 남겼습니다.
- 홈 성과 카드의 두 전후 수치 문자열은 차트 조회 키로도 사용됩니다. 키 보존 조건에 따라 해당 값의 화살표는 유지했습니다.

검증 결과: `npx tsc --noEmit` 통과 (종료 코드 0).

## 사용자 답변 반영 (2026-12-01 11:20 KST)

| 항목 | 반영 내용 | 근거 |
| --- | --- | --- |
| admin-typescript-migration 괄호 값 | "Lighthouse 측정값(괄호 안은 개선 후 값)"으로 표기 | 사용자 확인 |
| admin-typescript-migration 기간·역할 | 2023.10, 프론트엔드 개발 | 리디자인 전 projects.ts |
| admin-typescript-migration 회사명 | 미반영, [ ] 유지 | 기존 코드·시트에 없음 |
| 6개 프로젝트 분류 | e4-edu 3개를 work에서 personal로 변경, 나머지 3개는 personal 유지 | 사용자 확인 |
| 6개 프로젝트 기간·역할 | e4-edu-web 2022.11, e4-edu-aos 2022.12, e4-edu-ios 2022.12 - 2023.01, game-matching-site 2022.07, ho-eat 2022.08, mr-dog-ms-cat 2022.08 - 2022.09. 역할은 모두 풀스택 개발(mr-dog-ms-cat은 MDX의 "머신러닝 및 딥러닝 총괄"을 함께 표기) | 리디자인 전 projects.ts |

시트 기타프로젝트_경험정리 탭(행 2~8)에 먼저 넣고 experience-master.md 해당 탭을 다시 내보냈습니다. tsc 통과, 빌드는 QA 점검과 겹치지 않도록 실행하지 않았습니다.

## 4단계 재점검 (하단 내비 수정 + 말투 + 분류 반영, 2026-12-01 13:30 KST, 기준 커밋 6581b1c)

- `GITHUB_ACTIONS=true pnpm build`, `tsc --noEmit`, `pnpm lint` 모두 종료 코드 0입니다(lint 경고는 기존 no-img-element 6건).
- 상세 페이지 하단 내비(`45df89a`): 상세 14개를 390, 1024, 1440 세 크기에서 맨 위, 중간, 맨 끝 위치로 확인해 126건을 측정했습니다. 내비가 보이는 상태에서 화면 아래 남는 간격은 모두 0px이고, 본문 요소를 가린 경우도 0건입니다. 숨김 상태에서는 화면 밖으로 완전히 빠집니다(-57px). 맨 끝 위치에서는 14개 모두 내비가 표시됩니다. 지연 로딩 이미지로 길어지는 4개 페이지(e4-edu-ios, game-matching-site, ho-eat, mr-dog-ms-cat)는 끝까지 반복 스크롤해 다시 측정했고, 모두 간격 0px이었습니다. 이 수정으로 `b259ee6`에서 놓친 57px 빈 공간은 해결됐습니다.
- 콘솔 error, pageerror, 실패한 요청, 가로 스크롤은 홈과 상세 14개를 세 크기에서 확인한 결과 모두 0건입니다.
- `6581b1c` 데이터 반영 확인: 홈의 상세 링크는 14개입니다. 분류는 work 6개(우리은행, 케이뱅크, 롯데호텔, 이포넷 리뉴얼, Pay2.0, admin-typescript-migration)와 personal 8개입니다. 빌드된 상세 페이지의 기간과 역할은 e4-edu-web 2022.11, e4-edu-aos 2022.12, e4-edu-ios 2022.12 - 2023.01, game-matching-site 2022.07, ho-eat 2022.08, mr-dog-ms-cat 2022.08 - 2022.09(풀스택 개발, 머신러닝 및 딥러닝 총괄), admin-typescript-migration 2023.10(프론트엔드 개발)입니다. 본문에 보이는 `[]`는 코드 예시 안의 배열이며 빈칸 표시가 아닙니다.
- 확인된 기능 누락(사용자 지적, 차단 이슈 아님, 진행 여부는 사용자 결정 대기): 메인 쇼케이스에 접속 페이지 썸네일 대체(`useOgImage`)와 PC 호버 시 gif 재생이 빠져 있습니다. 이 기능은 이제 쓰이지 않는 `ProjectCard`에만 남아 있습니다. 카드 성과 3줄과 짧은 이름은 `project-highlights.ts`에 하드코딩되어 있습니다.
- 남은 텍스트 반영: admin-typescript-migration 회사명 "이포넷"(시트 반영 완료, 사이트 반영 전).
- 산출물: `/workspace/portfolio-qa/r-955bbe6/`, `/workspace/portfolio-qa/r-6581b1c/`(`nav.json`, `home.json`, `nav-*.png`).

## 사용자 답변 반영 2 (2026-12-01 13:35 KST)

- admin-typescript-migration 회사명: 이포넷(사용자 확인). 시트 기타프로젝트_경험정리 B2에 먼저 넣고 스냅샷을 갱신했습니다.
- 사이트 반영: 현재 `Project` 타입에 회사명 필드가 없습니다. 사용자가 프로젝트 정보를 `projects.ts` 하나로 모으기로 정해(2026-12-01) 회사명 필드는 그 구조 변경에서 추가하고 값을 넣습니다.

## 프로젝트 데이터 단일화 1단계 (2026-12-01 13:45 KST)

- `Project` 타입에 `organization`, `shortName`, `highlights` 필드를 추가했습니다.
- `project-highlights.ts`에 있던 8개 프로젝트의 회사명, 짧은 이름, 성과 문구를 글자 그대로 `projects.ts`로 옮겼습니다(문구 변경 없음).
- admin-typescript-migration의 `organization`은 이포넷(시트 B2, 사용자 확인 2026-12-01)입니다.
- 기존 호출부가 깨지지 않도록 `projectHighlights`는 `projects.ts`에서 만들어지게 바꿨습니다. 하드코딩된 값은 이제 남아 있지 않습니다. 호출부를 정리하고 `timelineItems`를 자동으로 만드는 일은 디자인·개발 봇이 맡습니다.
- tsc, eslint, build를 통과했습니다.

## 3단계 대조 5차 — 67ba96c (2026-12-01 15:55 KST)

| 항목 | 사이트 값(67ba96c) | 시트·스냅샷 | 판정 |
| --- | --- | --- | --- |
| projects.ts 값 | acca7d2와 동일(diff 없음) | 앞선 대조와 동일 | 일치 |
| 타임라인 묶음 순서 | 우리은행, 케이뱅크, 롯데호텔, 이포넷, Sect9ine | 각 탭 기간 시작일 최신순 | 일치 |
| 이포넷 묶음 | 홈페이지 리뉴얼 2023.10 – 2023.11, TypeScript 마이그레이션 2023.10 | 이포넷 탭 2023.10~2023.11, 기타프로젝트 탭 B2 2023.10·이포넷 | 일치 |
| 우리은행 기간 | 2026.06 – 2026.12.04 (예정, 진행 중) | 2026.06~2026.12.04 예정 / 진행 중 | 일치 |
| 이포넷 홈페이지 역할 | 프론트엔드 구조·개발 환경 담당 | 프론트엔드 구조 설계와 개발 환경 구축 담당 | 의미 일치(축약) |
| 주요 성과 4개(key-results.ts) | 250 → 2,000 / 2s → 200ms / 2026.10.26 / 약 150~200명 | project-highlights.ts에서 글자 그대로 이동, 앞선 대조 통과 값 | 일치 |
| 스킬 근거(skill-groups.ts) | 문구 그대로 이동 | 앞선 대조 통과 값 | 일치 |
| 회사명 없는 회사 프로젝트 | 없음(6개 모두 organization 있음) | — | 해당 없음 |

새로 생긴 텍스트는 주석과 대체 표기("[ ]", "기간 [ ]")뿐이고, 지어낸 값은 없습니다. tsc --noEmit 통과.

## 4단계 최종 QA (기준 커밋 025f187, 2026-12-01)

점검 범위: `b219d8a`(projects.ts 단일 출처, 회사별 타임라인, 빌드 시 썸네일, 현재 슬라이드 GIF), `2781719`(AI 카드 썸네일 3장), `025f187`(모바일 긴 제목 겹침 수정). 빌드는 `GITHUB_ACTIONS=true pnpm build`이고, `out`을 `/portfolio` 경로로 정적 서빙해 Playwright로 점검했습니다.

| 항목 | 결과 |
| --- | --- |
| build, `tsc --noEmit`, lint | 모두 0 error입니다. 기존 `<img>` warning만 남아 있습니다. |
| 페이지 17개 × 390, 1024, 1440 | 콘솔 에러, 실패한 요청, 가로 스크롤 모두 0건입니다. 내부 링크 17개도 모두 정상입니다. |
| 외부 링크 | 8개는 200입니다. 이력서 Drive 링크는 Google 로그인 화면 없이 PDF가 바로 열립니다. LinkedIn(999)과 이포넷(403)은 봇 차단 응답이라 자동 판정에서 빠집니다. |
| GIF | 3개 폭 모두 처음 로드할 때와 확대 전에는 GIF 요청이 0건입니다. GIF는 현재 슬라이드에서만 불러오고, 다음 슬라이드로 넘어가면 썸네일로 돌아갑니다. GIF가 있는 카드는 롯데호텔, 이포넷, 실시간 경매 3장이고, 현재 슬라이드가 아닌 카드에서 재생된 경우는 0건입니다. |
| 썸네일 | 실행 중 외부 이미지와 microlink 요청은 0건입니다. 카드 14장 모두 `public`의 파일을 정상으로 불러옵니다. |
| 타임라인 | 우리은행, 케이뱅크, 롯데호텔, 이포넷(리뉴얼 2023.10 – 2023.11, TS 마이그레이션 2023.10), Sect9ine 순서입니다. 회사 프로젝트만 나옵니다. |
| 쇼케이스 제목과 카드 겹침 | `2781719`에서는 390px의 3줄 제목 4장이 카드를 24~47px 덮었습니다. 디자인·개발 봇에 넘겼고 `025f187`에서 수정됐습니다. 390×844, 390×620, 1024, 1440에서 14장을 재측정한 결과 겹침은 0건입니다. 390×620에서는 카드가 4:5 비율을 유지하며 작아지고, 메타 아래쪽 끝은 604px로 화면 안에 들어옵니다. |
| 상세 페이지 하단 내비 | 14개 페이지 × 3개 폭 × 위·중간·끝, 126회 측정에서 끝 위치 간격은 0이고, 본문을 가린 경우도 0건입니다. |
| 메인 앵커 이동 | 요약, 프로젝트, 기술, 타임라인, 연락 5개 모두 해당 섹션으로 이동합니다. |

남은 내용 이슈는 두 가지이고, 둘 다 사용자 입력이 필요합니다. glimpse-of-epiphany 기간이 `[ ]`이고, admin-typescript-migration에는 "주요 성과"가 없습니다(시트에 개선 후 값만 있음). 스크린샷은 `/workspace/portfolio-qa/r-025f187/`에 있습니다.

## 방문 분석(PostHog) QA (기준 커밋 5b22348, 2026-12-02)

빌드는 `GITHUB_ACTIONS=true pnpm build`이고, 세 가지 설정으로 빌드했습니다. A는 운영 키에 localhost를 허용 호스트로 넣어 SDK가 실제로 올라가는 조건, B는 키 없음, C는 운영과 같은 설정(키 있음, 허용 호스트 기본값)입니다. `out`은 `/portfolio` 경로로 정적 서빙했습니다. PostHog로 가는 요청은 Lighthouse에서는 차단했고, Playwright에서는 가로채서 실제 통계에 들어가지 않게 했습니다.

| 항목 | 결과 |
| --- | --- |
| 성능(Lighthouse 모바일, main과 번갈아 5회, 중앙값) | A는 TBT 842ms(806–1120)로 main 717.5ms(709–831)보다 +124.5ms입니다. 기준(+50ms)을 넘지만 사용자가 그대로 두기로 했습니다(2026-12-02). B는 TBT 681ms로 main 755ms와 차이가 없습니다. FCP는 양쪽 모두 3453/3903ms 두 값이 번갈아 나오고, LCP는 양쪽 모두 27977ms입니다. |
| SDK 로드 | `posthog-js`는 첫 로드 번들에 없습니다. load와 idle 뒤에 별도 청크(389KB, gzip 130KB)로 내려받고, 이 청크를 실행하면 150~180ms짜리 긴 작업이 하나 생깁니다. layout 청크는 1.5KB에서 7.5KB로 커졌습니다. |
| 교체 구조 | `posthog-js`를 import하는 파일은 `src/shared/lib/analytics/adapters/posthog.ts` 하나입니다. 컴포넌트는 `analyticsAttrs`와 공통 모듈만 씁니다. |
| 전송 조건 | C를 localhost로 접속하면 PostHog 요청이 0건입니다. B는 `analytics:force="1"`이어도 0건이고, 푸터 안내도 나오지 않습니다. `analytics:force="0"`이면 0건입니다. |
| 이벤트 | C에 `analytics:force="1"`을 설정하면 `us.i.posthog.com/e/`로 이벤트가 나갑니다. 페이지뷰 2건(홈, 상세)이 잡혔고, 태그가 붙은 요소 43개를 클릭하니 nav 10, cta 2, resume 2, contact 5, project_open 24로 요소 수와 정확히 같았습니다. section_view 6건, scroll_depth 25/50/75/100도 나갔고 콘솔 에러는 0건입니다. `$pageleave`는 확인하지 못했습니다. |
| 봇 필터 | PostHog는 headless 브라우저를 봇으로 판단해 이벤트를 버립니다. QA에서는 user agent와 `navigator.userAgentData`를 바꿔야 이벤트를 확인할 수 있습니다. |
| 푸터 안내 | "방문 통계는 익명 분석 도구 PostHog(미국 서버)로 수집하며, 개인을 식별하는 정보는 수집하지 않습니다." 키가 있을 때만 나옵니다. |
| 회귀(페이지 16개 × 390, 1024, 1440) | 48회 점검에서 상태 코드, 콘솔 에러, 실패한 요청, 허용 목록 밖 외부 요청, 가로 스크롤 모두 0건입니다. 허용 목록은 `*.posthog.com`입니다. |

결과 파일은 `/workspace/portfolio-qa/r-analytics-5b22348/`에 있습니다.

## 2026-12-02 3단계 콘텐츠 대조: 이포넷 그룹 (커밋 `1a1554d` 기준)

기준: `docs/experience-master.md` (시트 스냅샷 `d3d03af`, 사용자 확인 2026.12.02). 대조 대상: `projects.ts`, `employers.ts`, 빌드 HTML `out/index.html`.

| 항목 | 시트 | 사이트 | 결과 |
| --- | --- | --- | --- |
| 이포넷 입사 | 2022.10 입사 | `employers.ts` since "2022.10", 화면 "2022.10 –" | 일치 |
| 우리은행 | 2026.06~ 진행 중, 웹뷰 오픈 없이 철수 / 이포넷 소속 | 2026.06 - (웹뷰는 오픈하지 않고 철수) / employer 이포넷 | 일치 |
| 케이뱅크 | 2025.12~2026.05 / 이포넷 소속 | 2025.12 - 2026.05 / employer 이포넷 | 일치 |
| 롯데호텔 | 2024.04.08~2025.05.13 / 이포넷 소속 | 2024.04 - 2025.05 / employer 이포넷 | 일치 |
| 이포넷 홈페이지 리뉴얼 | 2023.10~2023.11 / 회사 홈페이지 리뉴얼 | 2023.10 - 2023.11 / employer 이포넷 | 일치 |
| 관리자 TS 전환 | 2023.10 / 이포넷 회사 프로젝트 | 2023.10 / employer 이포넷 | 일치 |
| Sect9ine Pay2.0 | 2023.01~2023.07 / 이포넷 소속 | 2023.01 - 2023.07 / employer 이포넷 | 일치 |
| e4-edu aos·ios·web | 개인 프로젝트 (사용자 확인 2026.12.01) | employer 없음 | 일치 |
| 그룹 내 순서 | 최신순 | 우리은행, 케이뱅크, 롯데호텔, 홈페이지 리뉴얼, TS 전환, Pay2.0 | 일치 |
| "파견"·"소속" 문구, 자사/파견 구분 필드 | 표기하지 않음 (사용자 요청 2026.12.02) | 빌드 HTML에 "파견" 0건, 코드에는 주석에만 "소속" 있음, 구분 필드 없음 | 일치 |

누락·왜곡: 없음. 텍스트 수정: 없음.

## 이포넷 그룹·검증 메타태그 QA (기준 커밋 1a1554d, 7458db9, 2026-12-02)

- 빌드: `GITHUB_ACTIONS=true pnpm build` 통과(두 커밋 모두). `/portfolio` 경로로 정적 서빙해 점검.
- 메타태그: 빌드된 16개 페이지(홈, 상세 14개, 404) `<head>`에 `<meta name="pofol-verify" content="pofol-verify-312047db2071e05f">` 존재. 누락 0.
- 경력 타임라인: 그룹 1개 "이포넷", 재직 시작 "2022.10 –". 하위 순서 우리은행 → 케이뱅크 → 롯데호텔 → 이포넷 홈페이지 리뉴얼 → 관리자 페이지 Typescript 마이그레이션 → Pay2.0(최신순). 각 링크가 해당 상세 페이지로 이동. 중첩 `ol`에 `aria-labelledby` 연결.
- 문구·데이터: 홈 화면 텍스트에 "파견"·"소속" 0건. 자사/파견 구분 필드 없음. `employer: "이포넷"`은 위 6개에만 있고 e4-edu 3개에는 없음.
- 7458db9 변경(그룹 제목 확대): 320~1440px에서 제목이 프로젝트 제목보다 크게 표시되고 행 넘침 없음.
- 회귀: 16페이지 × 320/390/1024/1440px = 64회. 콘솔 에러 0, 실패 요청 0, 가로 스크롤 0.
- 스크린샷: `/workspace/portfolio-qa/r-aff-7458db9/shots/timeline-*.png`(공용 컴퓨터). 320px 요소 캡처에 고정 메뉴와 "본문 바로가기"가 겹쳐 찍히는 것은 캡처 방식 때문이며, 실제 화면에서 "본문 바로가기"는 포커스 전 화면 밖(top -44px)에 있음을 확인.
- 결론: 문제 없음. push와 PR은 사용자 승인 후 진행.

## 2026-12-11 3단계 콘텐츠 대조: 케이뱅크 상세 페이지 개편 및 SVG 6장 (커밋 `9863479`, `f7852eb` 기준)

기준: `docs/experience-master.md` (`케이뱅크_경험정리` 1~30행, 스냅샷 `c4f6e6f`, 사용자 확인 2026.12.11). 대조 대상: `src/content/projects/kbank-admin-portal.mdx`, `public/resources/img/projects/kbank-admin-portal/*.svg`, `f7852eb`(`ArchitectureImage.tsx`만 변경, 텍스트·SVG 무변경).

| 항목 | 시트 | 사이트 | 결과 |
| --- | --- | --- | --- |
| 기간·회사·역할 | 2025.12~2026.05 / 케이뱅크(이포넷 소속) / 프론트엔드 공통 담당 | 개요 및 `projects.ts` 동일 | 일치 |
| 모노레포·Module Federation | Turborepo·Module Federation 도입(사내 참고 프로젝트 검토), 당시 앱별 독립 배포 미실현, 신규 구축이라 빌드 시간 비교값 없음 | 1번 섹션에 경계 분리 목표로만 기술, "단독 배포 가능" 및 빌드 시간 변화 미기재, SVG 2장 반영 | 일치 |
| MDI 구현 및 구성 요소 | `display: none` 상태 유지, Activity 미채택, 독립 MemoryRouter, 탭 상한(숫자 미확정), 구성 요소 7종(29행) | 2번 섹션·일반화 구성 요소 표 7행·`mdi-architecture.svg` 반영, 탭 상한 숫자 미기재 | 일치 |
| 브라우저 탭 간 세션 공유 | localStorage `storage` 이벤트 기반 공유·삭제·로그아웃 전파, AI 활용 범위 구분 | 3번 섹션·`session-storage-share.svg`·AI 활용 범위 박스 반영 | 일치 |
| 마스킹 해제 | 메뉴·URL·메서드별 토큰 저장, 검색 조건 비교, 서버 30분 정책, 응답·화면 변경 시 토큰 정리 | 4번 섹션·SVG 2장(시퀀스·흐름) 반영 | 일치 |
| 교육과 코드 리뷰 | Confluence 가이드·실습·MR 리뷰, 교육 기간 2주 예상에서 이틀(사용자 확인 2026.12.02) | 5번 섹션에 동일 반영 | 일치 |
| 일반화·보안·금지 수치 | 업무 도메인·내부 식별자 일반화, 내부 경로 제외, 60%·80%·0%·6명 미기재 | MDX 및 SVG 6장 전체에서 금지어·내부 식별자·경로·미확인 수치·특수문자 0건 | 일치 |

누락·왜곡: 없음. 텍스트 수정: 없음.

## 케이뱅크 상세 페이지·ArchitectureImage 라이트박스 QA (기준 커밋 4500b83, 2026-12-11)

- 빌드·정적 검사: `pnpm install --frozen-lockfile`, `npx tsc --noEmit`, `pnpm run lint`(에러 0, 기존 `<img>` 경고 4건), `GITHUB_ACTIONS=true pnpm build` 모두 통과. `/portfolio` 경로로 정적 서빙해 점검.
- 전체 회귀: 16페이지 × 320/390/1024/1440px = 64회 점검. 콘솔 에러 0건, 실패 요청 0건, 가로 스크롤 0건.
- 케이뱅크 상세 페이지(`/portfolio/projects/kbank-admin-portal/`):
  - 정적 SVG 6장(`monorepo-structure`, `module-hierarchy`, `mdi-architecture`, `session-storage-share`, `masking-revocation-sequence`, `masking-revocation-flow`) 모두 정상 로드(`complete: true`, `naturalWidth > 0`, 404 0건).
  - 수행업무 내부 앵커 링크 5건 모두 대상 섹션 헤딩과 일치(누락 0건).
  - MDI 구성 요소 표(헤더 포함 8행) 320/390/1440px 모두 가로 넘침 0건, 줄바꿈 정상.
- `ArchitectureImage` 라이트박스(`masking-revocation-sequence.svg`, viewBox 1600×744 기준):
  - 1440px: 본문 750px(최소 글자 약 8.4px) → 라이트박스 `맞춤` 1334px(최소 글자 약 15px)로 확대되어 가독성 확보. `200%` 2668px, `300%` 4002px.
  - 390px: 본문 340px(약 3.8px) → 라이트박스 `200%` 705px(약 7.9px), `300%` 1058px(약 11.9px)에서 가로 스크롤 이동 확인.
  - 320px: 본문 270px(약 3.0px) → 라이트박스 `200%` 572px(약 6.4px), `300%` 858px(약 9.7px)에서 가로 스크롤 이동 확인.
  - 모든 너비에서 이미지 클릭 `맞춤`↔`200%` 전환, `Esc`·닫기 버튼 닫힘, 키보드 `Enter` 재열림 시 `맞춤` 초기화, 툴바 버튼 최소 크기 44px, 바깥 페이지 가로 스크롤 0건 확인.
- 스크린샷·결과: `/workspace/portfolio-qa/r-kbank-detail/` (공용 컴퓨터).
- 결론: 기능·레이아웃·회귀 이상 없음. push와 PR은 사용자 승인 후 진행.

## 이력서 링크 제거·OS 다크모드 통일 재검증 QA (기준 커밋 e932393, 2026-12-11)

- 빌드·정적 검사: `pnpm install --frozen-lockfile`, `npx tsc --noEmit`, `pnpm run lint`(에러 0, 기존 `<img>` 경고 4건), `GITHUB_ACTIONS=true pnpm build` 통과.
- 이력서 링크 제거(`6083baf`): 빌드 HTML 전체에서 `이력서 보기` 0건, 홈 내 `이력서`/`resume` 링크 0건. 히어로 버튼은 `프로젝트 보기`(기본)와 `이메일 보내기`만 표시, 연락 섹션 링크는 `GitHub`, `LinkedIn`, `블로그`만 표시.
- 라이트·다크 회귀: 16페이지 × 라이트(320/390/1024/1440px) + 다크(390/1440px) = 96회 점검. 콘솔 에러 0건, 실패 요청 0건, 가로 스크롤 0건.
- 테마 통일·대비 확인(`e932393`):
  - 라이트모드: 홈·상세 모두 `#ecebe6` 배경, `#2a2d34` 텍스트, 라이트박스 `#f6f5f1` 유지.
  - 다크모드(`prefers-color-scheme: dark`): 홈(`#about`, `#timeline` 포함)·상세 모두 `#14161a` 배경, `#f1f2f5` 텍스트, 라이트박스 `#1c1f26`으로 통일.
  - 우측 `TECH STACK` 배지(`rgb(130, 170, 255)`), `HighlightBox`, `ArchitectureImage` `확대` 배지 대비 정상 및 밝은 배경 SVG 톤 보정 확인.
- 스크린샷·결과: `/workspace/portfolio-qa/r-kbank-dark/` (공용 컴퓨터).
- 결론: 이상 없음. push와 PR은 사용자 승인 후 진행.

## 메인 라이트 고정·상세 라이트/다크 구분 재검증 QA (기준 커밋 43137ba, 2026-12-11)

- 빌드·정적 검사: `pnpm install --frozen-lockfile`, `npx tsc --noEmit`, `pnpm run lint`(에러 0, 기존 `<img>` 경고 4건), `GITHUB_ACTIONS=true pnpm build` 통과.
- 라이트·다크 회귀: 16페이지 × 라이트(320/390/1024/1440px) + 다크(390/1440px) = 96회 점검. 콘솔 에러 0건, 실패 요청 0건, 가로 스크롤 0건.
- 테마 동작 확인:
  - 메인 페이지(`/`): OS 라이트·다크 모드 모두 동일하게 `rgb(236, 235, 230)` 배경, `rgb(42, 45, 52)` 텍스트, `color-scheme: light`로 고정(데스크톱 히어로·타임라인 및 모바일 390px 확인). 이력서 링크 0건 유지.
  - 상세 페이지(`/projects/kbank-admin-portal/`): 라이트모드는 `rgb(236, 235, 230)` 배경·라이트박스 `rgb(246, 245, 241)`, 다크모드는 `rgb(20, 22, 26)` 배경·`rgb(241, 242, 245)` 텍스트·라이트박스 `rgb(28, 31, 38)`·`TECH STACK` 배지 `rgb(130, 170, 255)` 대비 보정 유지.
- 스크린샷·결과: `/workspace/portfolio-qa/r-kbank-43137ba/` (공용 컴퓨터).
- 결론: 이상 없음. push와 PR은 사용자 승인 후 진행.

## 3단계 콘텐츠 1:1 대조 (portfolio-pipeline, 기준 커밋 c419ebb, 2026-12-12)

| 항목 | 원본(experience-master.md) | 사이트 텍스트(projects.ts / MDX / SVG) | 판정 | 비고 |
| --- | --- | --- | --- | --- |
| 프로젝트 식별과 기간 | portfolio-pipeline, 개인 포트폴리오 사이트 및 멀티 에이전트 운영 파이프라인, 2025.09부터 | 카드의 slug는 portfolio-pipeline, 분류는 personal, 기간은 2025.09부터. 카드와 MDX 제목 모두 포트폴리오 구축과 멀티 에이전트 운영을 명시 | 일치 | 표시 제목은 설명형 |
| 초기 제작과 첫 커밋 | 초기 제작 2025.09~2026.03, 첫 커밋 2025-09-09 e6ec6d9 | MDX 초기 제작 기간과 개요의 첫 커밋 날짜 및 해시 | 보완 후 일치 | 첫 커밋 추가 |
| 본인 화면 설계 | Apple Freeform에 Hero, Skills, 핵심역량, Career, Projects 슬라이더, Footer와 웹 및 모바일 헤더와 푸터를 직접 스케치 | MDX에 소개, 기술, 핵심 역량, 경력, 프로젝트 슬라이더, 푸터 순서와 두 화면의 스케치 명시 | 일치 | 카드에도 직접 설계한 역할 표기 |
| 디자인 기준 | Minimalist와 Simple, Calm과 Peaceful, Inter와 Pretendard, 색상, 그림자, radius, Liquid-Glass | MDX에 디자인 방향, 글꼴, 색상, 그림자, 모서리 반경, Liquid-Glass 기준 명시 | 수정 후 일치 | 그림자 보완. 원본에 없는 개별 색과 4px에서 8px 수치 삭제 |
| 초기 AI 역할 | 본인이 설계안을 캡처해 전달, Claude Code가 초기 UI 구현, 경험은 AI와 1:1 상담 | MDX에 설계안 전달, Claude Code 구현, AI와 1:1 상담을 구분 | 일치 | 초기 상담의 도구명은 특정하지 않음 |
| 기술과 배포 | Next.js 정적 내보내기, GitHub Pages 자동 배포, FSD, eslint-plugin-boundaries, Radix UI 접근성 | MDX에 다섯 기술과 용도 명시. 카드 태그는 Next.js, Radix UI, FSD, Playwright. SVG에 GitHub Pages 자동 배포 표기 | 수정 후 일치 | Next.js 표기 교정. 원본에 없는 Typescript 태그와 Skip Link 설명 삭제 |
| 도입일과 단일 원본 | 2026.11.29부터 Google 시트와 저장소 스냅샷 docs/experience-master.md 기준으로 4단계 운영 | MDX에 시작일과 원본 관계 명시. SVG에 Google 시트, 파일 경로, 1~4단계 표기 | 수정 후 일치 | 근거 없는 대화 맥락 단절 경험과 원인 서술 삭제 |
| 본인 운영 기여 | 역할, 규칙, 승인 게이트 설계, 매 단계 승인과 main 머지 | 카드와 MDX에 본인 설계, 승인, 머지 명시. SVG에 단계별 사용자 승인과 사용자 main 머지 표기 | 수정 후 일치 | SVG 승인 범위와 MDX 승인 주체 명확화 |
| 1단계와 3단계 | Codex가 경험 정리와 1:1 콘텐츠 대조 담당 | MDX와 SVG에 1단계 경험 정리, 3단계 1:1 콘텐츠 대조 담당자를 각각 Codex로 표기 | 일치 | 단계 번호 확인 |
| 2단계 | Claude Code가 UI 구현 | MDX와 SVG에 Claude Code의 UI 구현 명시 | 수정 후 일치 | 본인 설계와 구분 |
| 4단계 | QA 에이전트가 Playwright로 브라우저 점검 후 PR 생성 | MDX와 SVG에 도구, 담당자, 점검과 PR 생성 명시 | 수정 후 일치 | 원본에 없는 390px, 1440px 및 테마 조합 삭제 |
| 운영 및 설계 근거 | 저장소, PR #1~#8 이력(2026-11-29~2026-12-12), Apple Freeform 원본 PDF(2026-12-12 제공) | 카드의 GitHub 저장소 링크, MDX의 PR 범위와 해당 기간, Freeform PDF 제공일 | 보완 후 일치 | 원본에 없는 QA 보고서 누적 실적 설명 삭제 |
| 미측정 성과 | 생산성 향상률과 제작 시간 단축 수치 미측정 | 세 파일 모두 향상률과 단축 수치 미기재 | 일치 | PR 범위는 운영 이력 |
| 향후 계획 | 채용 심사 워크플로우 합류 예정 | MDX 향후 계획 절과 SVG 하단 점선 영역에 합류 예정으로 표기 | 수정 후 일치 | 원본에 없는 제출 서류 점검 방식 삭제 |
| 금지 기호 | 본문 산문에 적용하는 표기 규칙 | 카드, MDX, SVG 산문에 화살표, 가운뎃점, 긴 대시, 장식용 슬래시 없음 | 적합 | 파일 경로, URL, SVG 연결선은 산문 밖의 표기 |

## 포트폴리오 파이프라인 프로젝트 추가 최종 QA (기준 커밋 ea81f6c, 2026-12-12)

- 빌드·정적 검사: `pnpm install --frozen-lockfile`, `npx tsc --noEmit`, `pnpm run lint`(에러 0, 기존 `<img>` 경고 4건), `GITHUB_ACTIONS=true pnpm build`(정적 페이지 20개 생성, `/portfolio` basePath 적용) 모두 통과.
- 전체 회귀: 16페이지(`/` + 프로젝트 15건) × 라이트(320/390/1024/1440px) + 다크(390/1440px) = 96회 점검. 콘솔 에러 0건, 404/실패 요청 0건, 가로 스크롤 0건.
- 메인 페이지(`/`):
  - OS 다크 모드에서도 라이트 팔레트(`rgb(236, 235, 230)`, `color-scheme: light`) 고정 유지 확인.
  - `portfolio-pipeline` 4:5 전용 카드(`card.png`) 로드 및 우측 인덱스 레일 `포트폴리오 파이프라인` 한 줄 표기 확인.
- 신규 상세 페이지(`/portfolio/projects/portfolio-pipeline/`):
  - 라이트(`rgb(236, 235, 230)`)·다크(`rgb(20, 22, 26)`) 전환, `<h1>` `break-keep` 줄바꿈(390/1440px), 다크 모드 히어로 밝기 보정 및 `TECH STACK` 배지 가독성 확인.
  - 이미지 3종(`thumbnail.png` 1600×1000, `freeform-wireframe.png` 2400×1692, `multi-agent-pipeline.svg` 300×123) 모두 정상 로드(`complete: true`, `naturalWidth > 0`).
  - `ArchitectureImage` 라이트박스 2건 열림(`-`/`맞춤`/`+`/`×` 툴바), 확대 보기, `Esc` 닫힘 정상 동작 확인.
- 스크린샷·결과: `/workspace/portfolio-qa/r-portfolio-project/` (공용 컴퓨터).
- 결론: 기능·레이아웃·라이트/다크·회귀 이상 없음. push와 PR은 사용자 승인 후 진행.

## 3단계 콘텐츠 1:1 대조 (SEO·GEO, 기준 커밋 2d87bb7, 2026-12-15)

### 요약

- 대상은 `GITHUB_ACTIONS=true pnpm run build`로 만든 `out/`의 16개 페이지, JSON-LD, `public/llms.txt`입니다. 대조 항목은 189개이고, 일치 189건, 누락 0건, 왜곡 0건입니다.
- 비교 기준은 `docs/experience-master.md`(시트 스냅샷, 수정하지 않음)와 승인된 최종값 `seo-content-final.md`입니다. 두 기준과 맞지 않는 수치, 기간, 회사명, 기술명은 없었습니다.
- 대조표 밖에서 본문 철자 4곳을 공식 표기로 고쳤습니다. 텍스트만 바꿨고 레이아웃, 스타일, 컴포넌트는 건드리지 않았습니다.
- 구현 단계 산출물(메타데이터, JSON-LD, llms.txt)은 수정할 항목이 없어 그대로 두었습니다.

### 방법

- 빌드: `pnpm install --frozen-lockfile`과 `GITHUB_ACTIONS=true pnpm run build`로 정적 HTML 16개를 만들었습니다.
- 추출: `out/`의 각 HTML에서 title, description, canonical, og와 twitter 값, JSON-LD를 스크립트로 읽었습니다. JSON-LD 16개는 모두 문법 오류 없이 읽혔습니다.
- 1차 대조: 스크립트가 추출값을 최종값 문서의 1장(페이지별 값), 2장(JSON-LD), 4장(llms.txt)과 글자 단위로 비교했습니다. 이 결과가 아래 표입니다.
- 2차 대조: Codex(`codex exec --sandbox workspace-write`, 기본 모델)가 같은 입력으로 기간, 회사명, 수치, 기술명을 마스터와 대조했고 불일치 0건으로 답했습니다. 저는 이 결과를 그대로 믿지 않고, 기간과 회사명과 설명 문장의 근거를 마스터 해당 줄에서 직접 다시 확인했습니다. 기술명(keywords, knowsAbout)은 마스터에 철자 변형을 무시한 문자열이 있는지 스크립트로 확인해 아래 잔여 확인 항목 외에는 모두 마스터에서 찾았습니다.
- 도구가 작업 폴더에 쓴 파일은 없고, 작업 스크립트는 `/workspace/seo-geo-research/`에 있습니다.

### 철자 수정 (본문 텍스트)

- `src/content/projects/kbank-admin-portal.mdx` 29행: `Axios-Mock-Adapter`를 `Axios Mock Adapter`로 고쳤습니다.
- `src/content/projects/sectanine-pay2.mdx` 28행: `Javascript`를 `JavaScript`로, `Styled-Component`를 `Styled Components`로 고쳤습니다.
- `src/content/projects/lotte-hotel-renewal.mdx` 33행과 96행: `Tanstack-Query`를 `TanStack Query`로 고쳤습니다. 이 두 곳은 요청 목록에는 없었고, 전체 검색에서 추가로 찾았습니다.
- 남겨 둔 구철자는 모두 표시 텍스트가 아닙니다. 코드 블록 언어 표기(`javascript`), API 이름(`runJavascriptAlert`), 프로젝트 주소와 이미지 경로의 `admin-typescript-migration`, 아이콘 라이브러리 식별자(`siGitlab`, `siTypescript`), 주석입니다.
- 마스터의 Pay2.0 행(L303)에는 예전 표기 `Styled-Component`와 `Javascript`가 그대로 적혀 있습니다. 시트 스냅샷은 수정하지 않았고, 사이트 표기만 공식 철자로 맞췄습니다.

### 대조표

판정은 일치, 누락, 왜곡 중 하나입니다. 최종값 문서의 장 번호는 `seo-content-final.md` 기준입니다. 마스터 줄 번호는 `docs/experience-master.md` 기준입니다.

| 항목 | 사이트 값 | 원본 값(출처) | 판정 | 조치 |
| --- | --- | --- | --- | --- |
| home title | 김기현 \| 프론트엔드 개발자 포트폴리오 | seo-content-final.md 1장 1번 (김기현 \| 프론트엔드 개발자 포트폴리오) | 일치 | 없음 |
| home description | 프론트엔드 개발자 김기현(kingkiboots)의 포트폴리오입니다. 여러 업무 화면이 함께 쓰는 컴포넌트와 라우팅을 개발했고, 롯데호텔 채널시스템과 케이뱅크 관리자 포털에서 공통 개발을 맡았습니다. | seo-content-final.md 1장 1번; 사실 근거 experience-master.md L212, L254 | 일치 | 없음 |
| home canonical | https://kingkiboots.github.io/portfolio/ | seo-content-final.md 1장 1번 | 일치 | 없음 |
| home og와 twitter(title, description, url, image) | og:image og/og-default.png | title, description, url은 1장 1번과 동일, image는 절대 주소 PNG | 일치 | 없음 |
| admin-typescript-migration title | 관리자 페이지 TypeScript 마이그레이션 \| 김기현 포트폴리오 | seo-content-final.md 1장 10번 (관리자 페이지 TypeScript 마이그레이션 \| 김기현 포트폴리오) | 일치 | 없음 |
| admin-typescript-migration description | 2023.10에 관리자 페이지 템플릿의 공통 레이아웃과 컴포넌트, 유틸리티를 TypeScript로 옮겼습니다. 공통 컴포넌트의 인터페이스를 정의했고, MDI에서 비활성 탭에 React.memo를 적용했습니다. | seo-content-final.md 1장 10번; 사실 근거 experience-master.md L315 | 일치 | 없음 |
| admin-typescript-migration canonical | https://kingkiboots.github.io/portfolio/projects/admin-typescript-migration/ | seo-content-final.md 1장 10번 | 일치 | 없음 |
| admin-typescript-migration og와 twitter(title, description, url, image) | og:image og/projects/admin-typescript-migration.png | title, description, url은 1장 10번과 동일, image는 절대 주소 PNG | 일치 | 없음 |
| e4-edu-aos title | E4.카드결제시스템실습프로젝트-AOS \| 김기현 포트폴리오 | seo-content-final.md 1장 12번 (E4.카드결제시스템실습프로젝트-AOS \| 김기현 포트폴리오) | 일치 | 없음 |
| e4-edu-aos description | 2022.12 사내 카드결제 실습에서 Android 로그인 화면과 회원가입 화면을 만들고, FCM으로 거래 알림을 보냈습니다. 안드로이드 Activity와 Fragment의 생명주기를 활용했습니다. | seo-content-final.md 1장 12번; 사실 근거 experience-master.md L318 | 일치 | 없음 |
| e4-edu-aos canonical | https://kingkiboots.github.io/portfolio/projects/e4-edu-aos/ | seo-content-final.md 1장 12번 | 일치 | 없음 |
| e4-edu-aos og와 twitter(title, description, url, image) | og:image og/projects/e4-edu-aos.png | title, description, url은 1장 12번과 동일, image는 절대 주소 PNG | 일치 | 없음 |
| e4-edu-ios title | E4.카드결제시스템실습프로젝트-IOS \| 김기현 포트폴리오 | seo-content-final.md 1장 13번 (E4.카드결제시스템실습프로젝트-IOS \| 김기현 포트폴리오) | 일치 | 없음 |
| e4-edu-ios description | 2022.12부터 2023.01까지 사내 카드결제 실습에서 SwiftUI 회원가입 화면과 웹뷰의 카메라와 갤러리 연동을 구현했습니다. ViewModel에 화면 상태 관리 로직을 분리했습니다. | seo-content-final.md 1장 13번; 사실 근거 experience-master.md L319 | 일치 | 없음 |
| e4-edu-ios canonical | https://kingkiboots.github.io/portfolio/projects/e4-edu-ios/ | seo-content-final.md 1장 13번 | 일치 | 없음 |
| e4-edu-ios og와 twitter(title, description, url, image) | og:image og/projects/e4-edu-ios.png | title, description, url은 1장 13번과 동일, image는 절대 주소 PNG | 일치 | 없음 |
| e4-edu-web title | E4.카드결제시스템실습프로젝트-web \| 김기현 포트폴리오 | seo-content-final.md 1장 11번 (E4.카드결제시스템실습프로젝트-web \| 김기현 포트폴리오) | 일치 | 없음 |
| e4-edu-web description | 2022.11 사내 수습 기간에 Spring Boot로 카드결제 서버를 구축하고 React.js로 웹 화면을 개발했습니다. 선불 머니 충전, 상품 결제와 판매는 Webview에서 처리했습니다. | seo-content-final.md 1장 11번; 사실 근거 experience-master.md L317 | 일치 | 없음 |
| e4-edu-web canonical | https://kingkiboots.github.io/portfolio/projects/e4-edu-web/ | seo-content-final.md 1장 11번 | 일치 | 없음 |
| e4-edu-web og와 twitter(title, description, url, image) | og:image og/projects/e4-edu-web.png | title, description, url은 1장 11번과 동일, image는 절대 주소 PNG | 일치 | 없음 |
| e4net-homepage-renewal title | 이포넷 홈페이지 리뉴얼 \| 김기현 포트폴리오 | seo-content-final.md 1장 5번 (이포넷 홈페이지 리뉴얼 \| 김기현 포트폴리오) | 일치 | 없음 |
| e4net-homepage-renewal description | 2023.10부터 2023.11까지 Express.js 기반 홈페이지를 React와 Spring Boot로 개편하며 구조와 개발 환경을 맡았습니다. 다국어 페이지의 중복 레이아웃을 공통 컴포넌트로 나눴습니다. | seo-content-final.md 1장 5번; 사실 근거 experience-master.md L288 - L291 | 일치 | 없음 |
| e4net-homepage-renewal canonical | https://kingkiboots.github.io/portfolio/projects/e4net-homepage-renewal/ | seo-content-final.md 1장 5번 | 일치 | 없음 |
| e4net-homepage-renewal og와 twitter(title, description, url, image) | og:image og/projects/e4net-homepage-renewal.png | title, description, url은 1장 5번과 동일, image는 절대 주소 PNG | 일치 | 없음 |
| game-matching-site title | Game Matching Site \| 김기현 포트폴리오 | seo-content-final.md 1장 14번 (Game Matching Site \| 김기현 포트폴리오) | 일치 | 없음 |
| game-matching-site description | 2022.07 함께 게임할 사람을 찾는 서비스입니다. 카테고리 필터와 추천으로 파티를 찾고, 방을 만들어 실시간으로 대화할 수 있습니다. 게시판과 설문조사도 제공합니다. | seo-content-final.md 1장 14번; 사실 근거 experience-master.md L320 | 일치 | 없음 |
| game-matching-site canonical | https://kingkiboots.github.io/portfolio/projects/game-matching-site/ | seo-content-final.md 1장 14번 | 일치 | 없음 |
| game-matching-site og와 twitter(title, description, url, image) | og:image og/projects/game-matching-site.png | title, description, url은 1장 14번과 동일, image는 절대 주소 PNG | 일치 | 없음 |
| glimpse-of-epiphany title | glimpse-of-epiphany \| 김기현 포트폴리오 | seo-content-final.md 1장 9번 (glimpse-of-epiphany \| 김기현 포트폴리오) | 일치 | 없음 |
| glimpse-of-epiphany description | 2026.08에 개발한 사이드프로젝트입니다. 행사 참가자가 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리합니다. 레이아웃과 컴포넌트 CSS를 직접 작성했습니다. | seo-content-final.md 1장 9번; 사실 근거 experience-master.md L195 | 일치 | 없음 |
| glimpse-of-epiphany canonical | https://kingkiboots.github.io/portfolio/projects/glimpse-of-epiphany/ | seo-content-final.md 1장 9번 | 일치 | 없음 |
| glimpse-of-epiphany og와 twitter(title, description, url, image) | og:image og/projects/glimpse-of-epiphany.png | title, description, url은 1장 9번과 동일, image는 절대 주소 PNG | 일치 | 없음 |
| ho-eat title | Ho Eat \| 김기현 포트폴리오 | seo-content-final.md 1장 15번 (Ho Eat \| 김기현 포트폴리오) | 일치 | 없음 |
| ho-eat description | 2022.08 레시피를 올리고 서로 의견을 나누는 서비스입니다. 카테고리별로 인기 레시피를 볼 수 있습니다. RPA(uipath)로 회원의 더미데이터를 생성하고 레시피와 이미지를 수집했습니다. | seo-content-final.md 1장 15번; 사실 근거 experience-master.md L321 | 일치 | 없음 |
| ho-eat canonical | https://kingkiboots.github.io/portfolio/projects/ho-eat/ | seo-content-final.md 1장 15번 | 일치 | 없음 |
| ho-eat og와 twitter(title, description, url, image) | og:image og/projects/ho-eat.png | title, description, url은 1장 15번과 동일, image는 절대 주소 PNG | 일치 | 없음 |
| kbank-admin-portal title | 케이뱅크 서비스 관리자 포털 구축 \| 김기현 포트폴리오 | seo-content-final.md 1장 3번 (케이뱅크 서비스 관리자 포털 구축 \| 김기현 포트폴리오) | 일치 | 없음 |
| kbank-admin-portal description | 2025.12부터 2026.05까지 케이뱅크 서비스 관리자 포털의 프론트엔드 공통 담당으로 구조와 개발 환경을 설계했습니다. Turborepo와 Module Federation으로 업무 앱을 런타임에 통합했습니다. | seo-content-final.md 1장 3번; 사실 근거 experience-master.md L212 | 일치 | 없음 |
| kbank-admin-portal canonical | https://kingkiboots.github.io/portfolio/projects/kbank-admin-portal/ | seo-content-final.md 1장 3번 | 일치 | 없음 |
| kbank-admin-portal og와 twitter(title, description, url, image) | og:image og/projects/kbank-admin-portal.png | title, description, url은 1장 3번과 동일, image는 절대 주소 PNG | 일치 | 없음 |
| lotte-hotel-renewal title | 롯데호텔 채널시스템 리뉴얼 \| 김기현 포트폴리오 | seo-content-final.md 1장 4번 (롯데호텔 채널시스템 리뉴얼 \| 김기현 포트폴리오) | 일치 | 없음 |
| lotte-hotel-renewal description | 2024.04부터 2025.05까지 롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당으로 아키텍처, 빌드 환경, 공통 UI와 모듈, 앱 브릿지, 가이드와 교육을 맡았습니다. | seo-content-final.md 1장 4번; 사실 근거 experience-master.md L254 | 일치 | 없음 |
| lotte-hotel-renewal canonical | https://kingkiboots.github.io/portfolio/projects/lotte-hotel-renewal/ | seo-content-final.md 1장 4번 | 일치 | 없음 |
| lotte-hotel-renewal og와 twitter(title, description, url, image) | og:image og/projects/lotte-hotel-renewal.png | title, description, url은 1장 4번과 동일, image는 절대 주소 PNG | 일치 | 없음 |
| mr-dog-ms-cat title | Mr.강 & Ms.고 \| 김기현 포트폴리오 | seo-content-final.md 1장 16번 (Mr.강 & Ms.고 \| 김기현 포트폴리오) | 일치 | 없음 |
| mr-dog-ms-cat description | 2022.08부터 2022.09까지 부트캠프 최종 프로젝트에서 머신러닝으로 두 가지 추천 기능을 만들었습니다. 설문 응답으로 강아지나 고양이를 추천하고, 소개글로 비슷한 성향의 친구를 찾았습니다. | seo-content-final.md 1장 16번; 사실 근거 experience-master.md L316 | 일치 | 없음 |
| mr-dog-ms-cat canonical | https://kingkiboots.github.io/portfolio/projects/mr-dog-ms-cat/ | seo-content-final.md 1장 16번 | 일치 | 없음 |
| mr-dog-ms-cat og와 twitter(title, description, url, image) | og:image og/projects/mr-dog-ms-cat.png | title, description, url은 1장 16번과 동일, image는 절대 주소 PNG | 일치 | 없음 |
| portfolio-pipeline title | AI 협업 기반 포트폴리오 구축과 멀티 에이전트 운영 파이프라인 \| 김기현 포트폴리오 | seo-content-final.md 1장 7번 (AI 협업 기반 포트폴리오 구축과 멀티 에이전트 운영 파이프라인 \| 김기현 포트폴리오) | 일치 | 없음 |
| portfolio-pipeline description | 2025년 9월에 시작한 개인 포트폴리오입니다. 초기 화면을 직접 설계해 Claude Code에 UI 구현을 맡겼고, 2026년 11월 29일부터 경험 정리, 화면 점검까지 4단계 멀티 에이전트 파이프라인으로 운영합니다. | seo-content-final.md 1장 7번; 사실 근거 experience-master.md L201 | 일치 | 없음 |
| portfolio-pipeline canonical | https://kingkiboots.github.io/portfolio/projects/portfolio-pipeline/ | seo-content-final.md 1장 7번 | 일치 | 없음 |
| portfolio-pipeline og와 twitter(title, description, url, image) | og:image og/projects/portfolio-pipeline.png | title, description, url은 1장 7번과 동일, image는 절대 주소 PNG | 일치 | 없음 |
| sectanine-pay2 title | Pay2.0 \| 김기현 포트폴리오 | seo-content-final.md 1장 6번 (Pay2.0 \| 김기현 포트폴리오) | 일치 | 없음 |
| sectanine-pay2 description | 2023.01부터 2023.07까지 Sect9ine의 Pay2.0 프로젝트에서 SPC 관리자 페이지와 웹뷰, MDI 개발에 참여했습니다. 이 경험이 이후 롯데호텔에서 FSD를 도입한 계기였습니다. | seo-content-final.md 1장 6번; 사실 근거 experience-master.md L303 | 일치 | 없음 |
| sectanine-pay2 canonical | https://kingkiboots.github.io/portfolio/projects/sectanine-pay2/ | seo-content-final.md 1장 6번 | 일치 | 없음 |
| sectanine-pay2 og와 twitter(title, description, url, image) | og:image og/projects/sectanine-pay2.png | title, description, url은 1장 6번과 동일, image는 절대 주소 PNG | 일치 | 없음 |
| woori-samsung-wallet-money title | 우리은행 삼성월렛머니 고도화 \| 김기현 포트폴리오 | seo-content-final.md 1장 2번 (우리은행 삼성월렛머니 고도화 \| 김기현 포트폴리오) | 일치 | 없음 |
| woori-samsung-wallet-money description | 2026.06부터 우리은행 삼성월렛머니 고도화에서 텐페이 해외 QR 결제 연동의 C 계정계 프로그램을 개발하고 오픈 후 안정화를 맡았습니다. 웹뷰에서 개발한 카드번호 조회와 FAQ는 오픈하지 않고 철수했습니다. | seo-content-final.md 1장 2번; 사실 근거 experience-master.md L174, L175 | 일치 | 없음 |
| woori-samsung-wallet-money canonical | https://kingkiboots.github.io/portfolio/projects/woori-samsung-wallet-money/ | seo-content-final.md 1장 2번 | 일치 | 없음 |
| woori-samsung-wallet-money og와 twitter(title, description, url, image) | og:image og/projects/woori-samsung-wallet-money.png | title, description, url은 1장 2번과 동일, image는 절대 주소 PNG | 일치 | 없음 |
| worth-it-auction title | 실시간 경매 시스템 \| 김기현 포트폴리오 | seo-content-final.md 1장 8번 (실시간 경매 시스템 \| 김기현 포트폴리오) | 일치 | 없음 |
| worth-it-auction description | 2026.07부터 2026.08까지 개발한 사이드프로젝트입니다. 오프라인 행사 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황을 봅니다. 기획은 AI와 함께 결정했고 구현 대부분은 바이브 코딩으로 진행했습니다. | seo-content-final.md 1장 8번; 사실 근거 experience-master.md L194 | 일치 | 없음 |
| worth-it-auction canonical | https://kingkiboots.github.io/portfolio/projects/worth-it-auction/ | seo-content-final.md 1장 8번 | 일치 | 없음 |
| worth-it-auction og와 twitter(title, description, url, image) | og:image og/projects/worth-it-auction.png | title, description, url은 1장 8번과 동일, image는 절대 주소 PNG | 일치 | 없음 |
| home Person name | 김기현 | seo-content-final.md 2-1 | 일치 | 없음 |
| home Person alternateName | ["Kihyeon Kim","kingkiboots"] | 2-1 (영문 이름 Kihyeon Kim, 사용자 확인 2026-12-15) | 일치 | 없음 |
| home Person jobTitle | 프론트엔드 개발자 | 2-1 | 일치 | 없음 |
| home Person description | 프론트엔드 개발자로서 여러 업무 화면이 함께 쓰는 컴포넌트와 라우팅을 개발했습니다. | 2-1; 사실 근거 experience-master.md L212, L254 | 일치 | 없음 |
| home Person url | https://kingkiboots.github.io/portfolio/ | 2-1 | 일치 | 없음 |
| home Person sameAs | https://github.com/kingkiboots, https://www.linkedin.com/in/kihyeon-kim-4b175b200/, https://wheatbeingdeep-codinggiliee.tistory.com/ | 2-1; 홈 연락처 링크 3개 모두 확인 | 일치 | 없음 |
| home Person knowsAbout (24개) | React, TypeScript, Next.js, Vite, TanStack Query, Zustand, MUI, Turborepo, Module Federation, FSD, pnpm, Maven, GitLab CI/CD, Docker, Storybook, Vitest, Confluence, Puppeteer, i18n, Google Analytics, Supabase, Spring Boot, C, SQL | 2-1 (홈 기술 섹션 skill-groups.ts와 동일 철자) | 일치 | 없음 |
| home Person worksFor | {"@type":"Organization","name":"이포넷","alternateName":"E4NET"} | 2-3 조건부 블록; 재직 확인 2026-12-15, experience-master.md L293 (소속 이포넷) | 일치 | 없음 |
| home Person email, image, telephone, address 미포함 | 없음 | 2-1 공통 규칙 (넣지 않음) | 일치 | 없음 |
| home WebSite @id | "https://kingkiboots.github.io/portfolio/#website" | 2-2 | 일치 | 없음 |
| home WebSite url | "https://kingkiboots.github.io/portfolio/" | 2-2 | 일치 | 없음 |
| home WebSite name | "김기현 포트폴리오" | 2-2 | 일치 | 없음 |
| home WebSite inLanguage | "ko-KR" | 2-2 | 일치 | 없음 |
| home WebSite author | {"@id":"https://kingkiboots.github.io/portfolio/#person"} | 2-2 | 일치 | 없음 |
| home WebSite publisher | {"@id":"https://kingkiboots.github.io/portfolio/#person"} | 2-2 | 일치 | 없음 |
| admin-typescript-migration CreativeWork name | 관리자 페이지 TypeScript 마이그레이션 | 2-5 표 | 일치 | 없음 |
| admin-typescript-migration CreativeWork description | 2023.10에 관리자 페이지 템플릿의 공통 레이아웃과 컴포넌트, 유틸리티를 TypeScript로 옮겼습니다. 공통 컴포넌트의 인터페이스를 정의했고, MDI에서 비활성 탭에 React.memo를 적용했습니다. | 1장 10번; 사실 근거 experience-master.md L315 | 일치 | 없음 |
| admin-typescript-migration CreativeWork keywords | TypeScript, React | 2-5 표 (공식 철자) | 일치 | 없음 |
| admin-typescript-migration CreativeWork temporalCoverage | 2023-10 | 2-5 표; 기간 근거 experience-master.md L315 | 일치 | 없음 |
| admin-typescript-migration CreativeWork sameAs | (생략) | 2-5 표: 없음 | 일치 | 없음 |
| admin-typescript-migration BreadcrumbList | 1:홈, 2:관리자 페이지 TypeScript 마이그레이션 (item ok,ok) | 2-4 템플릿: 1:홈, 2:관리자 페이지 TypeScript 마이그레이션 | 일치 | 없음 |
| e4-edu-aos CreativeWork name | E4.카드결제시스템실습프로젝트-AOS | 2-5 표 | 일치 | 없음 |
| e4-edu-aos CreativeWork description | 2022.12 사내 카드결제 실습에서 Android 로그인 화면과 회원가입 화면을 만들고, FCM으로 거래 알림을 보냈습니다. 안드로이드 Activity와 Fragment의 생명주기를 활용했습니다. | 1장 12번; 사실 근거 experience-master.md L318 | 일치 | 없음 |
| e4-edu-aos CreativeWork keywords | Android, Retrofit2, Room Database, FCM | 2-5 표 (공식 철자) | 일치 | 없음 |
| e4-edu-aos CreativeWork temporalCoverage | 2022-12 | 2-5 표; 기간 근거 experience-master.md L318 | 일치 | 없음 |
| e4-edu-aos CreativeWork sameAs | (생략) | 2-5 표: 없음 | 일치 | 없음 |
| e4-edu-aos BreadcrumbList | 1:홈, 2:E4.카드결제시스템실습프로젝트-AOS (item ok,ok) | 2-4 템플릿: 1:홈, 2:E4.카드결제시스템실습프로젝트-AOS | 일치 | 없음 |
| e4-edu-ios CreativeWork name | E4.카드결제시스템실습프로젝트-IOS | 2-5 표 | 일치 | 없음 |
| e4-edu-ios CreativeWork description | 2022.12부터 2023.01까지 사내 카드결제 실습에서 SwiftUI 회원가입 화면과 웹뷰의 카메라와 갤러리 연동을 구현했습니다. ViewModel에 화면 상태 관리 로직을 분리했습니다. | 1장 13번; 사실 근거 experience-master.md L319 | 일치 | 없음 |
| e4-edu-ios CreativeWork keywords | SwiftUI, Alamofire, Codable, MVVM | 2-5 표 (공식 철자) | 일치 | 없음 |
| e4-edu-ios CreativeWork temporalCoverage | 2022-12/2023-01 | 2-5 표; 기간 근거 experience-master.md L319 | 일치 | 없음 |
| e4-edu-ios CreativeWork sameAs | (생략) | 2-5 표: 없음 | 일치 | 없음 |
| e4-edu-ios BreadcrumbList | 1:홈, 2:E4.카드결제시스템실습프로젝트-IOS (item ok,ok) | 2-4 템플릿: 1:홈, 2:E4.카드결제시스템실습프로젝트-IOS | 일치 | 없음 |
| e4-edu-web CreativeWork name | E4.카드결제시스템실습프로젝트-web | 2-5 표 | 일치 | 없음 |
| e4-edu-web CreativeWork description | 2022.11 사내 수습 기간에 Spring Boot로 카드결제 서버를 구축하고 React.js로 웹 화면을 개발했습니다. 선불 머니 충전, 상품 결제와 판매는 Webview에서 처리했습니다. | 1장 11번; 사실 근거 experience-master.md L317 | 일치 | 없음 |
| e4-edu-web CreativeWork keywords | React.js, React Hooks, Router, Axios, Bootstrap, Spring Boot, PostgreSQL, Docker, JPA, Querydsl | 2-5 표 (공식 철자) | 일치 | 없음 |
| e4-edu-web CreativeWork temporalCoverage | 2022-11 | 2-5 표; 기간 근거 experience-master.md L317 | 일치 | 없음 |
| e4-edu-web CreativeWork sameAs | (생략) | 2-5 표: 없음 | 일치 | 없음 |
| e4-edu-web BreadcrumbList | 1:홈, 2:E4.카드결제시스템실습프로젝트-web (item ok,ok) | 2-4 템플릿: 1:홈, 2:E4.카드결제시스템실습프로젝트-web | 일치 | 없음 |
| e4net-homepage-renewal CreativeWork name | 이포넷 홈페이지 리뉴얼 | 2-5 표 | 일치 | 없음 |
| e4net-homepage-renewal CreativeWork description | 2023.10부터 2023.11까지 Express.js 기반 홈페이지를 React와 Spring Boot로 개편하며 구조와 개발 환경을 맡았습니다. 다국어 페이지의 중복 레이아웃을 공통 컴포넌트로 나눴습니다. | 1장 5번; 사실 근거 experience-master.md L288 - L291 | 일치 | 없음 |
| e4net-homepage-renewal CreativeWork keywords | React, TypeScript, Vite, i18n, Spring Boot, Maven, GitLab CI/CD | 2-5 표 (공식 철자) | 일치 | 없음 |
| e4net-homepage-renewal CreativeWork temporalCoverage | 2023-10/2023-11 | 2-5 표; 기간 근거 experience-master.md L288 - L291 | 일치 | 없음 |
| e4net-homepage-renewal CreativeWork sameAs | (생략) | 2-5 표: 없음 | 일치 | 없음 |
| e4net-homepage-renewal BreadcrumbList | 1:홈, 2:이포넷 홈페이지 리뉴얼 (item ok,ok) | 2-4 템플릿: 1:홈, 2:이포넷 홈페이지 리뉴얼 | 일치 | 없음 |
| game-matching-site CreativeWork name | Game Matching Site | 2-5 표 | 일치 | 없음 |
| game-matching-site CreativeWork description | 2022.07 함께 게임할 사람을 찾는 서비스입니다. 카테고리 필터와 추천으로 파티를 찾고, 방을 만들어 실시간으로 대화할 수 있습니다. 게시판과 설문조사도 제공합니다. | 1장 14번; 사실 근거 experience-master.md L320 | 일치 | 없음 |
| game-matching-site CreativeWork keywords | 웹소켓, Spring | 2-5 표 (공식 철자) | 일치 | 없음 |
| game-matching-site CreativeWork temporalCoverage | 2022-07 | 2-5 표; 기간 근거 experience-master.md L320 | 일치 | 없음 |
| game-matching-site CreativeWork sameAs | (생략) | 2-5 표: 없음 | 일치 | 없음 |
| game-matching-site BreadcrumbList | 1:홈, 2:Game Matching Site (item ok,ok) | 2-4 템플릿: 1:홈, 2:Game Matching Site | 일치 | 없음 |
| glimpse-of-epiphany CreativeWork name | glimpse-of-epiphany | 2-5 표 | 일치 | 없음 |
| glimpse-of-epiphany CreativeWork description | 2026.08에 개발한 사이드프로젝트입니다. 행사 참가자가 휴대폰으로 올린 사진을 프로젝터에 표시하고 운영자가 노트북으로 관리합니다. 레이아웃과 컴포넌트 CSS를 직접 작성했습니다. | 1장 9번; 사실 근거 experience-master.md L195 | 일치 | 없음 |
| glimpse-of-epiphany CreativeWork keywords | Vite, Turborepo, Supabase, Storybook, Figma | 2-5 표 (공식 철자) | 일치 | 없음 |
| glimpse-of-epiphany CreativeWork temporalCoverage | 2026-08 | 2-5 표; 기간 근거 experience-master.md L195 | 일치 | 없음 |
| glimpse-of-epiphany CreativeWork sameAs | https://github.com/kingkiboots/glimpse-of-epiphany | 2-5 표 | 일치 | 없음 |
| glimpse-of-epiphany BreadcrumbList | 1:홈, 2:glimpse-of-epiphany (item ok,ok) | 2-4 템플릿: 1:홈, 2:glimpse-of-epiphany | 일치 | 없음 |
| ho-eat CreativeWork name | Ho Eat | 2-5 표 | 일치 | 없음 |
| ho-eat CreativeWork description | 2022.08 레시피를 올리고 서로 의견을 나누는 서비스입니다. 카테고리별로 인기 레시피를 볼 수 있습니다. RPA(uipath)로 회원의 더미데이터를 생성하고 레시피와 이미지를 수집했습니다. | 1장 15번; 사실 근거 experience-master.md L321 | 일치 | 없음 |
| ho-eat CreativeWork keywords | RPA(uipath), c3.js | 2-5 표 (공식 철자) | 일치 | 없음 |
| ho-eat CreativeWork temporalCoverage | 2022-08 | 2-5 표; 기간 근거 experience-master.md L321 | 일치 | 없음 |
| ho-eat CreativeWork sameAs | (생략) | 2-5 표: 없음 | 일치 | 없음 |
| ho-eat BreadcrumbList | 1:홈, 2:Ho Eat (item ok,ok) | 2-4 템플릿: 1:홈, 2:Ho Eat | 일치 | 없음 |
| kbank-admin-portal CreativeWork name | 케이뱅크 서비스 관리자 포털 구축 | 2-5 표 | 일치 | 없음 |
| kbank-admin-portal CreativeWork description | 2025.12부터 2026.05까지 케이뱅크 서비스 관리자 포털의 프론트엔드 공통 담당으로 구조와 개발 환경을 설계했습니다. Turborepo와 Module Federation으로 업무 앱을 런타임에 통합했습니다. | 1장 3번; 사실 근거 experience-master.md L212 | 일치 | 없음 |
| kbank-admin-portal CreativeWork keywords | React, TypeScript, Turborepo, Module Federation, Vite, FSD, MUI, TanStack Query, Zustand, Axios Mock Adapter, Storybook, Vitest, Confluence, GitLab, Docker, pnpm | 2-5 표 (공식 철자) | 일치 | 없음 |
| kbank-admin-portal CreativeWork temporalCoverage | 2025-12/2026-05 | 2-5 표; 기간 근거 experience-master.md L212 | 일치 | 없음 |
| kbank-admin-portal CreativeWork sameAs | (생략) | 2-5 표: 없음 | 일치 | 없음 |
| kbank-admin-portal BreadcrumbList | 1:홈, 2:케이뱅크 서비스 관리자 포털 구축 (item ok,ok) | 2-4 템플릿: 1:홈, 2:케이뱅크 서비스 관리자 포털 구축 | 일치 | 없음 |
| lotte-hotel-renewal CreativeWork name | 롯데호텔 채널시스템 리뉴얼 | 2-5 표 | 일치 | 없음 |
| lotte-hotel-renewal CreativeWork description | 2024.04부터 2025.05까지 롯데호텔 채널시스템 리뉴얼의 프론트엔드 공통 담당으로 아키텍처, 빌드 환경, 공통 UI와 모듈, 앱 브릿지, 가이드와 교육을 맡았습니다. | 1장 4번; 사실 근거 experience-master.md L254 | 일치 | 없음 |
| lotte-hotel-renewal CreativeWork keywords | React, TypeScript, Vite, TanStack Query, Zustand, Storybook, FSD, i18n, Puppeteer, Google Analytics | 2-5 표 (공식 철자) | 일치 | 없음 |
| lotte-hotel-renewal CreativeWork temporalCoverage | 2024-04/2025-05 | 2-5 표; 기간 근거 experience-master.md L254 | 일치 | 없음 |
| lotte-hotel-renewal CreativeWork sameAs | (생략) | 2-5 표: 없음 | 일치 | 없음 |
| lotte-hotel-renewal BreadcrumbList | 1:홈, 2:롯데호텔 채널시스템 리뉴얼 (item ok,ok) | 2-4 템플릿: 1:홈, 2:롯데호텔 채널시스템 리뉴얼 | 일치 | 없음 |
| mr-dog-ms-cat CreativeWork name | Mr.강 & Ms.고 | 2-5 표 | 일치 | 없음 |
| mr-dog-ms-cat CreativeWork description | 2022.08부터 2022.09까지 부트캠프 최종 프로젝트에서 머신러닝으로 두 가지 추천 기능을 만들었습니다. 설문 응답으로 강아지나 고양이를 추천하고, 소개글로 비슷한 성향의 친구를 찾았습니다. | 1장 16번; 사실 근거 experience-master.md L316 | 일치 | 없음 |
| mr-dog-ms-cat CreativeWork keywords | svm, tf-idf, knn, cnn, Spring, Django | 2-5 표 (공식 철자) | 일치 | 없음 |
| mr-dog-ms-cat CreativeWork temporalCoverage | 2022-08/2022-09 | 2-5 표; 기간 근거 experience-master.md L316 | 일치 | 없음 |
| mr-dog-ms-cat CreativeWork sameAs | (생략) | 2-5 표: 없음 | 일치 | 없음 |
| mr-dog-ms-cat BreadcrumbList | 1:홈, 2:Mr.강 & Ms.고 (item ok,ok) | 2-4 템플릿: 1:홈, 2:Mr.강 & Ms.고 | 일치 | 없음 |
| portfolio-pipeline CreativeWork name | AI 협업 기반 포트폴리오 구축과 멀티 에이전트 운영 파이프라인 | 2-5 표 | 일치 | 없음 |
| portfolio-pipeline CreativeWork description | 2025년 9월에 시작한 개인 포트폴리오입니다. 초기 화면을 직접 설계해 Claude Code에 UI 구현을 맡겼고, 2026년 11월 29일부터 경험 정리, 화면 점검까지 4단계 멀티 에이전트 파이프라인으로 운영합니다. | 1장 7번; 사실 근거 experience-master.md L201 | 일치 | 없음 |
| portfolio-pipeline CreativeWork keywords | Next.js, Radix UI, FSD, Playwright | 2-5 표 (공식 철자) | 일치 | 없음 |
| portfolio-pipeline CreativeWork temporalCoverage | (생략) | 2-5 표: 생략 (기간이 열려 있거나 설명이 붙음; experience-master.md L201) | 일치 | 없음 |
| portfolio-pipeline CreativeWork sameAs | https://github.com/kingkiboots/portfolio | 2-5 표 | 일치 | 없음 |
| portfolio-pipeline BreadcrumbList | 1:홈, 2:AI 협업 기반 포트폴리오 구축과 멀티 에이전트 운영 파이프라인 (item ok,ok) | 2-4 템플릿: 1:홈, 2:AI 협업 기반 포트폴리오 구축과 멀티 에이전트 운영 파이프라인 | 일치 | 없음 |
| sectanine-pay2 CreativeWork name | Pay2.0 | 2-5 표 | 일치 | 없음 |
| sectanine-pay2 CreativeWork description | 2023.01부터 2023.07까지 Sect9ine의 Pay2.0 프로젝트에서 SPC 관리자 페이지와 웹뷰, MDI 개발에 참여했습니다. 이 경험이 이후 롯데호텔에서 FSD를 도입한 계기였습니다. | 1장 6번; 사실 근거 experience-master.md L303 | 일치 | 없음 |
| sectanine-pay2 CreativeWork keywords | React, JavaScript, Webpack, Recoil, Gulp, Bootstrap, Styled Components, Git, Figma | 2-5 표 (공식 철자) | 일치 | 없음 |
| sectanine-pay2 CreativeWork temporalCoverage | 2023-01/2023-07 | 2-5 표; 기간 근거 experience-master.md L303 | 일치 | 없음 |
| sectanine-pay2 CreativeWork sameAs | (생략) | 2-5 표: 없음 | 일치 | 없음 |
| sectanine-pay2 BreadcrumbList | 1:홈, 2:Pay2.0 (item ok,ok) | 2-4 템플릿: 1:홈, 2:Pay2.0 | 일치 | 없음 |
| woori-samsung-wallet-money CreativeWork name | 우리은행 삼성월렛머니 고도화 | 2-5 표 | 일치 | 없음 |
| woori-samsung-wallet-money CreativeWork description | 2026.06부터 우리은행 삼성월렛머니 고도화에서 텐페이 해외 QR 결제 연동의 C 계정계 프로그램을 개발하고 오픈 후 안정화를 맡았습니다. 웹뷰에서 개발한 카드번호 조회와 FAQ는 오픈하지 않고 철수했습니다. | 1장 2번; 사실 근거 experience-master.md L174, L175 | 일치 | 없음 |
| woori-samsung-wallet-money CreativeWork keywords | C, SQL, Next.js, Spring Boot, JSP | 2-5 표 (공식 철자) | 일치 | 없음 |
| woori-samsung-wallet-money CreativeWork temporalCoverage | (생략) | 2-5 표: 생략 (기간이 열려 있거나 설명이 붙음; experience-master.md L174, L175) | 일치 | 없음 |
| woori-samsung-wallet-money CreativeWork sameAs | (생략) | 2-5 표: 없음 | 일치 | 없음 |
| woori-samsung-wallet-money BreadcrumbList | 1:홈, 2:우리은행 삼성월렛머니 고도화 (item ok,ok) | 2-4 템플릿: 1:홈, 2:우리은행 삼성월렛머니 고도화 | 일치 | 없음 |
| worth-it-auction CreativeWork name | 실시간 경매 시스템 | 2-5 표 | 일치 | 없음 |
| worth-it-auction CreativeWork description | 2026.07부터 2026.08까지 개발한 사이드프로젝트입니다. 오프라인 행사 참가자가 휴대폰으로 입찰하고 현장 TV로 경매 상황을 봅니다. 기획은 AI와 함께 결정했고 구현 대부분은 바이브 코딩으로 진행했습니다. | 1장 8번; 사실 근거 experience-master.md L194 | 일치 | 없음 |
| worth-it-auction CreativeWork keywords | Next.js, TypeScript, Supabase, FSD | 2-5 표 (공식 철자) | 일치 | 없음 |
| worth-it-auction CreativeWork temporalCoverage | 2026-07/2026-08 | 2-5 표; 기간 근거 experience-master.md L194 | 일치 | 없음 |
| worth-it-auction CreativeWork sameAs | https://github.com/kingkiboots/worth-it-auction | 2-5 표 | 일치 | 없음 |
| worth-it-auction BreadcrumbList | 1:홈, 2:실시간 경매 시스템 (item ok,ok) | 2-4 템플릿: 1:홈, 2:실시간 경매 시스템 | 일치 | 없음 |
| llms.txt 전체 파일 (줄 수 34) | 최종본과 글자 단위 동일 | seo-content-final.md 4장 | 일치 | 없음 |
| llms.txt 줄 9 | - [우리은행 삼성월렛머니 고도화](https://kingkiboots.github.io/portfolio/projects/woori-samsung-wallet-money/): 2026.06부터 참여. 텐페이 해외 QR 결제 연동의 C 계정계 프로그램 개발과 오픈 후 안정화. 모바일 웹뷰는 오픈하지 않고 철수. | 4장 같은 줄; 기간 근거 experience-master.md L174, L175 | 일치 | 없음 |
| llms.txt 줄 10 | - [케이뱅크 서비스 관리자 포털 구축](https://kingkiboots.github.io/portfolio/projects/kbank-admin-portal/): 2025.12 - 2026.05, 프론트엔드 공통 담당. Turborepo와 Module Federation 구조, MDI. | 4장 같은 줄; 기간 근거 experience-master.md L212 | 일치 | 없음 |
| llms.txt 줄 11 | - [롯데호텔 채널시스템 리뉴얼](https://kingkiboots.github.io/portfolio/projects/lotte-hotel-renewal/): 2024.04 - 2025.05, 프론트엔드 공통 담당. | 4장 같은 줄; 기간 근거 experience-master.md L254 | 일치 | 없음 |
| llms.txt 줄 12 | - [이포넷 홈페이지 리뉴얼](https://kingkiboots.github.io/portfolio/projects/e4net-homepage-renewal/): 2023.10 - 2023.11, 프론트엔드 구조와 개발 환경 담당. | 4장 같은 줄; 기간 근거 experience-master.md L288 - L291 | 일치 | 없음 |
| llms.txt 줄 13 | - [Pay2.0](https://kingkiboots.github.io/portfolio/projects/sectanine-pay2/): 2023.01 - 2023.07, SPC 관리자 페이지와 웹뷰, MDI 개발 참여. | 4장 같은 줄; 기간 근거 experience-master.md L303 | 일치 | 없음 |
| llms.txt 줄 14 | - [관리자 페이지 TypeScript 마이그레이션](https://kingkiboots.github.io/portfolio/projects/admin-typescript-migration/): 2023.10. | 4장 같은 줄; 기간 근거 experience-master.md L315 | 일치 | 없음 |
| llms.txt 줄 18 | - [AI 협업 기반 포트폴리오 구축과 멀티 에이전트 운영 파이프라인](https://kingkiboots.github.io/portfolio/projects/portfolio-pipeline/): 2025.09부터. | 4장 같은 줄; 기간 근거 experience-master.md L201 | 일치 | 없음 |
| llms.txt 줄 19 | - [실시간 경매 시스템](https://kingkiboots.github.io/portfolio/projects/worth-it-auction/): 2026.07 - 2026.08. | 4장 같은 줄; 기간 근거 experience-master.md L194 | 일치 | 없음 |
| llms.txt 줄 20 | - [glimpse-of-epiphany](https://kingkiboots.github.io/portfolio/projects/glimpse-of-epiphany/): 2026.08. | 4장 같은 줄; 기간 근거 experience-master.md L195 | 일치 | 없음 |
| llms.txt 줄 21 | - [E4.카드결제시스템실습프로젝트-web](https://kingkiboots.github.io/portfolio/projects/e4-edu-web/): 2022.11. | 4장 같은 줄; 기간 근거 experience-master.md L317 | 일치 | 없음 |
| llms.txt 줄 22 | - [E4.카드결제시스템실습프로젝트-AOS](https://kingkiboots.github.io/portfolio/projects/e4-edu-aos/): 2022.12. | 4장 같은 줄; 기간 근거 experience-master.md L318 | 일치 | 없음 |
| llms.txt 줄 23 | - [E4.카드결제시스템실습프로젝트-IOS](https://kingkiboots.github.io/portfolio/projects/e4-edu-ios/): 2022.12 - 2023.01. | 4장 같은 줄; 기간 근거 experience-master.md L319 | 일치 | 없음 |
| llms.txt 줄 24 | - [Game Matching Site](https://kingkiboots.github.io/portfolio/projects/game-matching-site/): 2022.07. | 4장 같은 줄; 기간 근거 experience-master.md L320 | 일치 | 없음 |
| llms.txt 줄 25 | - [Ho Eat](https://kingkiboots.github.io/portfolio/projects/ho-eat/): 2022.08. | 4장 같은 줄; 기간 근거 experience-master.md L321 | 일치 | 없음 |
| llms.txt 줄 26 | - [Mr.강 & Ms.고](https://kingkiboots.github.io/portfolio/projects/mr-dog-ms-cat/): 2022.08 - 2022.09. | 4장 같은 줄; 기간 근거 experience-master.md L316 | 일치 | 없음 |
| llms.txt 줄 30 | - [홈](https://kingkiboots.github.io/portfolio/) | 4장 같은 줄 | 일치 | 없음 |
| llms.txt 줄 31 | - [GitHub](https://github.com/kingkiboots) | 4장 같은 줄 | 일치 | 없음 |
| llms.txt 줄 32 | - [LinkedIn](https://www.linkedin.com/in/kihyeon-kim-4b175b200/) | 4장 같은 줄 | 일치 | 없음 |
| llms.txt 줄 33 | - [블로그](https://wheatbeingdeep-codinggiliee.tistory.com/) | 4장 같은 줄 | 일치 | 없음 |

### 잔여 확인 항목 (판정은 일치, 마스터에 세부 근거 없음)

아래 값은 최종값 문서와 사이트 본문(기존 MDX)에는 있고, 마스터에는 해당 프로젝트 기록만 있거나 철자가 다릅니다. 지어낸 값이 아니라 기존 본문에서 온 값이어서 일치로 판정했고, 기현님 확인이 필요하면 시트에 먼저 추가해야 합니다.

- Mr.강 & Ms.고: `svm`, `tf-idf`, `knn`, `Django`, 추천 기능 두 가지의 구분. 마스터(L316)에는 CNN 품종 분류와 90% 정확도만 있습니다. `cnn`은 마스터에 `CNN`으로 적혀 있습니다.
- E4 카드결제 웹: `React Hooks`, `Router`, `Axios`, `Bootstrap`, 웹뷰에서 충전, 결제, 판매 처리. 마스터(L317)에는 React.js, Spring Boot, JPA, Querydsl, PostgreSQL, Docker가 있습니다.
- E4 카드결제 Android: `Room Database`(마스터는 `Room DB`), Activity와 Fragment 생명주기 활용. iOS: `Alamofire`, `Codable`, ViewModel 상태 관리 분리. 마스터(L318, L319)에는 Retrofit2, FCM, SwiftUI, MVVM까지 있습니다.
- 이포넷 홈페이지: `i18n`. 마스터(L289)에는 한국어, 영어, 중국어 공통 컴포넌트와 언어별 Properties 파일만 있고 라이브러리 이름은 없습니다.
- 관리자 페이지 TypeScript 마이그레이션: 공통 컴포넌트의 인터페이스 정의. 마스터(L315)에는 공통 레이아웃, 컴포넌트, 유틸리티의 TypeScript 전환과 React.memo만 있습니다.
- Game Matching Site의 파티 추천 문구와 Ho Eat의 더미데이터 생성과 이미지 수집 문구. 마스터(L320, L321)에는 카테고리 필터, 채팅, 게시판, 설문과 RPA 수집, 조회수 차트까지만 있습니다.
- 대문자 표기 차이: Ho Eat `RPA(uipath)`(마스터는 `RPA(UiPath)`). 승인된 최종값을 그대로 따랐습니다.
- URL 슬러그 `sectanine-pay2`는 회사명 `Sect9ine`과 철자가 다릅니다. 주소를 바꾸면 링크가 깨지므로 그대로 두었고, 화면 텍스트와 메타데이터에는 `Sect9ine`이 쓰였습니다.
- 우리은행은 마스터 L174에 종료 예정일(2026.12.04)이 있지만, 사이트와 메타데이터는 시작월(2026.06부터)만 쓰고 종료일을 넣지 않았습니다. `temporalCoverage`도 생략했습니다. 의도한 처리이고 불일치가 아닙니다.

### 판정 집계

- 항목 189개: 일치 189건, 누락 0건, 왜곡 0건.
- 내역: 페이지 메타 64개(16페이지 곱하기 title, description, canonical, og와 twitter), 홈 Person 9개, 홈 WebSite 6개, 상세 JSON-LD 90개(15페이지 곱하기 name, description, keywords, temporalCoverage, sameAs, BreadcrumbList), llms.txt 20개(파일 전체 1개와 링크 줄 19개).
- 홈의 `worksFor`(이포넷, E4NET)와 `alternateName`(Kihyeon Kim)은 2026-12-15 사용자 확인과 일치합니다.
- 이 대조는 메타데이터, JSON-LD, llms.txt가 범위입니다. 상세 본문 전체의 수치 대조는 이전 단계의 대조표(위 절들)에서 한 것을 따릅니다.

## SEO·GEO 적용과 링 카드 이동 최종 QA (기준 커밋 fdf395d, 2026-12-15)

- 빌드: `GITHUB_ACTIONS=true pnpm build` 통과, `tsc --noEmit` 오류 0, `pnpm lint` 오류 0(기존 `<img>` 경고 유지).
- 화면: 16개 페이지 × 라이트 320/390/1024/1440px + 다크 390/1440px = 96회, 콘솔 에러 0, 404 0, 가로 스크롤 0.
- 메타: 16개 페이지 모두 title·description 있음, 중복 0. canonical과 og:url은 `https://kingkiboots.github.io/portfolio/...`(끝 `/`)로 경로와 일치.
- 공유 이미지: og:image·twitter:image 16쌍 모두 절대 주소, `/portfolio` 중복 0, 파일 존재, 1200×630.
- JSON-LD: 16개 페이지 모두 파싱 오류 0. 홈 Person·WebSite, 상세 15개 CreativeWork·BreadcrumbList.
- sitemap.xml: 주소 16개, 페이지 목록과 누락·초과 0, 모두 200. robots.txt는 `Allow: /`와 sitemap 주소 포함(하위 경로라 크롤러 효과는 제한적). llms.txt 200.
- 링 카드 이동(1440px 라이트·다크): 카드 15개를 모두 눌러 쇼케이스 번호(NN / 15)가 누른 카드와 일치, 키보드 Enter 동작, 콘솔 에러 0. 390px에서는 설계상 링이 표시되지 않음.
- 남은 사항: 키보드로 이동한 뒤 포커스가 해당 프로젝트로 옮겨지지 않음(2단계 보고와 동일, 차단 사항 아님).

## 3단계 콘텐츠 1:1 대조 (비씨카드 프로젝트 추가, 우리은행 기간 종료, 기준 커밋 d315e7e, 2026-12-20)

- 대조 범위: 비씨카드, 우리은행 두 프로젝트의 기간, 회사(소속과 대상 조직), 역할, 기술명. 원본은 `docs/experience-master.md`(2026-12-20 01:20 KST 내보냄).
- 빌드: `pnpm exec tsc --noEmit` 오류 0, `GITHUB_ACTIONS=true pnpm build` 통과.

| 프로젝트 | 항목 | 마스터(docs/experience-master.md) | 사이트 | 판정 |
| --- | --- | --- | --- | --- |
| 비씨카드 | 프로젝트명 | 기타프로젝트_경험정리 9행: 비씨카드 AI 기반 빅데이터플랫폼 고도화 사업 | projects.ts, MDX, 상세 title 동일 | 일치 |
| 비씨카드 | 기간 | 2025.09 ~ 2025.11 | projects.ts "2025.09 - 2025.11", MDX "2025.09부터 2025.11까지", llms.txt "2025.09 - 2025.11", JSON-LD temporalCoverage 2025-09/2025-11 | 일치 |
| 비씨카드 | 소속 | E9 "소속: 이포넷(사용자 확인 2026.12.20)", 이포넷_경험정리 7행 파견 목록에 비씨카드 | employer 이포넷, 타임라인 이포넷 묶음 | 일치 |
| 비씨카드 | 대상 조직 | 프로젝트명 첫머리의 비씨카드 | organization 비씨카드 | 일치 |
| 비씨카드 | 역할 | E9 "역할: 풀스택 개발(사용자 확인 2026.12.20)" | role "풀스택 개발" (쇼케이스, 타임라인, 상세 제목 아래) | 일치 |
| 비씨카드 | 기술명 | Java, Spring Boot, Thymeleaf | tags와 MDX 기술 스택 동일 | 일치 |
| 우리은행 | 기간 | 우리은행_경험정리 2행 "2026.06 ~ 2026.12" (2026.12 철수, 사용자 확인 2026.12.20) | projects.ts "2026.06 - 2026.12", MDX "2026.06부터 2026.12까지", llms.txt "2026.06 - 2026.12", JSON-LD temporalCoverage 2026-06/2026-12 | 일치 |
| 우리은행 | 소속과 대상 조직 | 2행 "소속: 이포넷(우리은행 파견 수행, 사용자 확인 2026.12.02)" | employer 이포넷, organization 우리은행 | 일치 |
| 우리은행 | 역할 | 역할 직함 기재 없음. 3행 C 프로그램 개발, SQL 작성, 6행 모바일 웹뷰 개발 참여 | role "계정계 연동 개발 · 모바일 웹뷰 기능 개발" (기존 문구, 이번 변경 없음) | 일치 (직함 없이 수행 업무로 표기) |
| 우리은행 | 기술명 | 3행 C, SQL, 6행 JSP, Spring Boot, Next.js | tags C, SQL, Next.js, Spring Boot, JSP | 일치 |
| 우리은행 | 진행 상태 문구 | 기간 종료(2026.12 철수) | MDX의 "이후 담당 프로그램의 안정화와 유지보수를 맡고 있습니다."와 결과 카드 "오픈 후 담당 프로그램 안정화 진행 중" 제거 (사용자 요청 2026.12.20) | 수정 |

- 결과: 대조 10항목 모두 일치. 진행 상태 문구 2곳은 사용자 요청으로 제거했습니다.

## 3단계 콘텐츠 1:1 대조 (핵심 성과 개편, 2026-12-20)

- 대조 범위: 브랜치 `pipeline/20261220-keyperf`(기준 origin/main `a1e1bf9`, PR #11 머지 포함)에서 origin/main 대비 바뀐 사이트 텍스트. 핵심 성과 5장 카드(값, 제목, 보조 표기, 설명, 주석, 프로젝트 줄, 도구 배지, 차트 수치와 Before/After 라벨)와 수련회 행사 이용자 문구를 고친 프로젝트 텍스트.
- 원본: `docs/experience-master.md`(2026-12-20 01:54 KST 내보냄). 수련회 행사 이용자는 2026.12.20 사용자 정정으로 약 150명이며 "사용자 진술" 표기는 쓰지 않는다.
- 방법: Codex CLI로 1:1 대조표를 만들고, 경험 정리 단계가 원본과 직접 다시 대조해 판정을 확인했다.

| # | 위치(파일:줄) | 사이트 문구 | 원본 근거 | 판정 |
| --- | --- | --- | --- | --- |
| 1 | key-results.ts:31 | 2s → 200ms | 롯데호텔_경험정리 8행, 전환 시간 2초에서 200ms | 일치 |
| 2 | key-results.ts:32 | 롯데호텔 링크 호버 청크 프리로딩 | 롯데호텔_경험정리 8행, 링크 호버 시 대상 페이지 청크 미리 로드 | 일치 |
| 3 | key-results.ts:33 | 측정 환경: 브라우저 개발자 도구 네트워크 탭 | 롯데호텔_경험정리 8행, 2026.11.30 사용자 확인 | 일치 |
| 4 | result-charts.ts:66-67 | Before 2s, After 200ms | 롯데호텔_경험정리 8행 | 일치 |
| 5 | key-results.ts:37 | 250 → 2,000 | 롯데호텔_경험정리 12행, 시간당 250페이지에서 2,000페이지 | 일치 |
| 6 | key-results.ts:38 | 롯데호텔 프리렌더링 병렬 처리 | 롯데호텔_경험정리 12행 | 일치 |
| 7 | key-results.ts:39 | 페이지/시간, 약 8배 | 롯데호텔_경험정리 12행, 약 8배 | 일치 |
| 8 | key-results.ts:40 | 상세 자료 기재 기준 | 롯데호텔_경험정리 12행, 포트폴리오와 이력서 기재 | 일치 |
| 9 | result-charts.ts:75-77 | 아이콘 1개 = 50페이지, Before 250, After 2,000 | 롯데호텔_경험정리 12행 (250은 50의 5배, 2,000은 40배) | 일치 |
| 10 | key-results.ts:44 | FCP 79% 감소 | 기타프로젝트_경험정리 2행 | 일치 |
| 11 | key-results.ts:45 | 관리자 페이지 템플릿 TypeScript 전환과 렌더링 개선 | 기타프로젝트_경험정리 2행 | 일치 |
| 12 | result-charts.ts:82 | Lighthouse 감소율 | 기타프로젝트_경험정리 2행, Lighthouse 측정값 | 일치 |
| 13 | result-charts.ts:84 | FCP 79% 감소, After 1.0초 | 기타프로젝트_경험정리 2행 | 일치 |
| 14 | result-charts.ts:85 | LCP 60% 감소, After 4.2초 | 기타프로젝트_경험정리 2행 | 일치 |
| 15 | result-charts.ts:86 | TBT 31% 감소, After 150ms | 기타프로젝트_경험정리 2행 | 일치 |
| 16 | result-charts.ts:87 | Speed Index 67% 감소, After 1.9초 | 기타프로젝트_경험정리 2행 | 일치 |
| 17 | result-charts.ts:83-87 | 개선 전 값 없음 | 기타프로젝트_경험정리 2행, 개선 후 값만 기재 | 일치 |
| 18 | key-results.ts:49 | 6회 → 1회 | 롯데호텔_경험정리 15행, 2026.12.02 사용자 확인 | 일치 |
| 19 | key-results.ts:50-51 | 롯데호텔 TanStack Query 캐시 관리, 중복 API 호출 | 롯데호텔_경험정리 15행 | 일치 |
| 20 | result-charts.ts:94-95 | Before 6회, After 1회 | 롯데호텔_경험정리 15행 | 일치 |
| 21 | key-results.ts:55 | 3개 프로젝트 | 사이드프로젝트_경험정리 2, 3, 9행 | 일치 |
| 22 | key-results.ts:56 | AI 도구 활용 개발 | 사이드프로젝트_경험정리 2, 3, 9행 | 일치 |
| 23 | key-results.ts:58 | AI 도구로 기획부터 배포까지 진행 | 사이드프로젝트_경험정리 9행 B열 "(AI 도구로 기획부터 배포까지 진행, 사용자 확인 2026.12.20)" | 일치 (사용자 확인 2026.12.20, 시트 반영) |
| 24 | key-results.ts:58 | 그중 2개는 같은 실제 행사에서 약 150명이 사용 | 사이드프로젝트_경험정리 2, 3행, 같은 수련회 행사, 약 150명 | 일치 |
| 25 | key-results.ts:59 | portfolio-pipeline | 사이드프로젝트_경험정리 9행 | 일치 |
| 26 | key-results.ts:60 | 포트폴리오 파이프라인, 실시간 경매 시스템, glimpse-of-epiphany (쉼표 구분) | 사이드프로젝트_경험정리 2, 3, 9행, 문서 규칙 쉼표 | 일치 |
| 27 | key-results.ts:61 | Claude Code, Codex, Playwright | 사이드프로젝트_경험정리 9행 | 일치 |
| 28 | key-results.ts:61 | Figma MCP | 사이드프로젝트_경험정리 3행, Figma MCP로 UI 기본 틀 구성 | 일치 |
| 29 | projects.ts:234 | 실제 행사 이용자 약 150명 | 사이드프로젝트_경험정리 2행 | 일치 |
| 30 | projects.ts:262 | 실제 행사 이용자 약 150명 | 사이드프로젝트_경험정리 3행 | 일치 |
| 31 | worth-it-auction.mdx:129 | 약 150명, "사용자 진술 기준" 설명 제거 | 사이드프로젝트_경험정리 2행, 2026.12.20 사용자 정정 | 일치 |
| 32 | glimpse-of-epiphany.mdx:39 | 약 150명, "사용자 진술 기준" 설명 제거 | 사이드프로젝트_경험정리 3행, 2026.12.20 사용자 정정 | 일치 |

- 결과: 32항목 중 일치 32, 누락 0, 왜곡 0. 이번 단계에서 고친 사이트 텍스트는 없다.
- Codex 판정 검토: Codex는 사이트 문구 133항목에서 일치 129, 누락 4, 왜곡 0으로 보고했고, 별도로 데스크톱 스크린리더 전달 누락 14건을 적었다. 누락 4건은 다음과 같이 판단했다.
  - 카드 1 제목에서 "전환 시간", 카드 2 제목에서 "Puppeteer"가 빠진 것은 승인된 시안의 제목 축약이며 수치나 사실을 바꾸지 않아 누락으로 세지 않았다.
  - 우리은행 MDX의 유지보수 문구 삭제는 사용자가 2026.12.20에 직접 요청한 것이라 누락으로 세지 않았다.
  - 카드 5 "기획부터 배포까지"는 누락이 아니라 원본 근거가 확인되지 않는 표현이라 처음에 확인 필요로 두었다. 이후 사용자가 2026.12.20에 이 문구가 맞다고 확인했고 시트 사이드프로젝트_경험정리 9행에 반영되어 일치로 바꿨다.
  - 데스크톱 스크린리더 전달 누락(무대 `aria-hidden` 때문에 차트 수치, 주석, 도구 배지가 단계 쪽 대체 텍스트에 없음)은 텍스트가 아니라 컴포넌트 접근성 문제라 텍스트 대조 집계에서 빼고 QA와 디자인 단계에 넘긴다.
- 빌드: `pnpm exec tsc --noEmit` 오류 0, `pnpm lint` 오류 0(기존 `<img>` 경고 4건), `GITHUB_ACTIONS=true pnpm build` 통과. 빌드 결과물에 "150~200", "사용자 진술" 0건.

## 핵심 성과 5장 개편 최종 QA (기준 커밋 738c042, 2026-12-20)

- 기준: 브랜치 `pipeline/20261220-keyperf` HEAD `738c042`. 사이트 코드는 `4a23dfb`와 같고(`46dcd51`, `738c042`는 docs만 변경), 빌드는 `4a23dfb`에서 했다. 검사 환경은 `/workspace/portfolio-keyperf-qa`(분리 워크트리)이며, `/portfolio` 경로로 8099 포트에 정적 서빙했다.

### 빌드·타입·린트

| 항목 | 결과 |
| --- | --- |
| `rm -rf .next out && GITHUB_ACTIONS=true pnpm build` | 통과 (exit 0) |
| `pnpm exec tsc --noEmit` | 오류 0 |
| `pnpm lint` | 오류 0, 기존 `<img>` 경고 4건 |
| `src/`, `out/`의 "150~200", "사용자 진술" | 0건 |

### 전체 매트릭스

사이트맵 URL은 17개(홈 1 + 상세 16)였다. 그래서 17페이지 × 6조건 = 102회를 검사했다.

| 조건 | 실행 | 통과 | 실패 |
| --- | --- | --- | --- |
| 라이트 320 / 390 / 1024 / 1440 | 68 | 68 | 0 |
| 다크 390 / 1440 | 34 | 34 | 0 |
| 합계 | 102 | 102 | 0 |

- 콘솔 오류, 페이지 오류, 실패한 요청과 404(에셋 포함), 깨진 이미지: 0건.
- 가로 스크롤(scrollWidth > clientWidth): 0건.
- 내부 링크 36개(프래그먼트 포함): 모두 200이고 대상 id도 있다. 핵심 성과 카드 링크 3개(`lotte-hotel-renewal`, `admin-typescript-migration`, `portfolio-pipeline`)도 200이다.
- 배경: 홈은 OS 다크에서도 rgb(236, 235, 230)로 라이트 고정이다. 상세 페이지 다크는 rgb(20, 22, 26)이다.

### 핵심 성과 섹션

| 검사 | 1440 라이트 | 1024 라이트 | 1440 다크 | 390 라이트 | 390 다크 | 320 라이트 | reduced-motion 1440/390 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 표시 형태 | 고정 패널 | 고정 패널 | 고정 패널 | 쌓인 카드 | 쌓인 카드 | 쌓인 카드 | 쌓인 카드 |
| 카드/단계 수, `--kp-n` | 5, 5 | 5, 5 | 5, 5 | 5, 5 | 5, 5 | 5, 5 | 5, 5 |
| 단계별 패널 전환 일치 | 5/5 | 5/5 | 5/5 | - | - | - | - |
| 패널 잘림, 패널·텍스트 겹침 | 없음 | 없음 | 없음 | 없음 | 없음 | 없음 | 없음 |
| 가로 넘침 요소 | 없음 | 없음 | 없음 | 없음 | 없음 | 없음 | 없음 |
| 다음 섹션(`#projects`)으로 해제 | 정상 | 정상 | 정상 | - | - | - | - |

- 키보드(1440 라이트·다크): Tab으로 1단계 링크에 들어가면 포커스 링이 보인다(파란 2px 링). ArrowDown으로 1→2→3→4→5단계, ArrowUp으로 5→4→3단계로 옮겨 가고, 패널도 같이 바뀐다. 마지막 단계에서 ArrowDown을 누르면 단계가 유지된다. 이후 Tab으로 섹션을 벗어난다.
- 키보드(390, reduced-motion 1440): 쌓인 카드 형태이고, Tab으로 카드 링크 5개를 차례로 지난다. 포커스 링도 보인다. reduced-motion에서는 방향키가 기본 페이지 스크롤로 동작한다(고정 패널이 꺼진 상태라 정상).
- 1번 카드 로딩 바는 채워지는 시간으로 비율을 보여 주는 연출이다(Before 4초, After 0.4초). 약 5초 뒤에는 두 막대 모두 끝까지 찬다.

### 스크린리더(접근성 트리, CDP)

- 데스크톱 무대 `div.kp-pin`은 `aria-hidden="true"`로 남아 있다(시각용 복제본).
- `4a23dfb` 이후 각 `.kp-step`의 `.sr-only` 영역에 대표 수치, 차트 설명(`role="img"` + aria-label), 주석, 도구 목록이 들어 있다.
- `#summary` 안의 접근성 트리를 1440, 390, 1440 reduced-motion에서 확인했다. 세 경우 모두 노드 수가 97개로 같다. 5단계의 수치("2s → 200ms", "250 → 2,000", "FCP 79% 감소", "6회 → 1회", "3개 프로젝트"), 차트 설명 4개, 주석 2개, 도구 4개가 각각 한 번씩만 나온다. 무대 복제본과 겹쳐 두 번 읽히는 경우는 없다.
- 차트는 `role="img"`에 aria-label이 있지만, 차트 안의 글자(Before/After 값, 게이지 수치)도 접근성 트리에 함께 남아 있다. 그래서 차트 수치는 설명과 안쪽 글자로 두 번 읽힐 수 있다. 모바일 쌓인 카드에서도 똑같이 나타나므로 이번 데스크톱 수정 때문에 생긴 문제는 아니다. 차단 사항은 아닌 참고 항목이다.
- `aria-live="polite"` 안내 영역은 1개 유지된다.

### 카드 값 대조

| 카드 | 기대값 | 화면 | 판정 |
| --- | --- | --- | --- |
| 1 | 롯데호텔 호버 프리로딩 2s → 200ms, Before 2s / After 200ms | 같음, 주석 "측정 환경: 브라우저 개발자 도구 네트워크 탭" | 일치 |
| 2 | 롯데호텔 프리렌더 병렬 처리 250 → 2,000 페이지/시간 | 같음, "페이지/시간, 약 8배", Before 250 / After 2,000 | 일치 |
| 3 | FCP 79% 감소, 게이지 FCP 79% · LCP 60% · TBT 31% · SI 67%, After 1.0초 · 4.2초 · 150ms · 1.9초, 개선 전 값 없음 | 같음, 개선 전 값 없음 | 일치 |
| 4 | 롯데호텔 TanStack Query 6회 → 1회 | 같음, Before 6회 / After 1회 | 일치 |
| 5 | 3개 프로젝트, 도구 배지, 쉼표로 구분한 프로젝트 줄, "약 150명", "사용자 진술" 없음 | "3개 프로젝트", Claude Code · Codex · Figma MCP · Playwright, "포트폴리오 파이프라인, 실시간 경매 시스템, glimpse-of-epiphany", "AI 도구로 기획부터 배포까지 진행, 그중 2개는 같은 실제 행사에서 약 150명이 사용" | 일치 |

- 카드 5의 "AI 도구로 기획부터 배포까지 진행"은 사용자가 2026.12.20에 맞다고 확인한 문구다.

### SEO

| 항목 | 결과 |
| --- | --- |
| sitemap.xml URL | 17개, 모두 200 |
| canonical | 17/17 자기 자신 URL과 일치 |
| og:title, og:url, og:image | 17/17 있음, og:url 일치 |
| JSON-LD | 17/17 1개씩 있고 모두 파싱됨 |
| llms.txt, robots.txt | 200 |

### 발견된 문제

- 레이아웃/컴포넌트(디자인·개발): 차단 사항 없음. 참고로 차트 `role="img"` 안쪽 글자가 접근성 트리에 남아 있어 차트 수치가 두 번 읽힐 수 있다(기존 동작, 모바일도 같음).
- 텍스트(콘텐츠): 없음.

## 기술스택 벤토 교체 최종 QA (기준 커밋 1214ce8, 2026-12-23)

- 기준: 브랜치 `pipeline/20261223-toolkit-bento` HEAD `1214ce8` (origin/main `0c3d49a` 기준). 워크트리 `/workspace/portfolio-bento`, `GITHUB_ACTIONS=true` 빌드 결과를 `/portfolio` 경로로 8101 포트에 정적 서빙했다. 비교용으로 origin/main `0c3d49a`를 `/workspace/portfolio-bento-base`에 따로 빌드해 8102 포트에 서빙했다.
- 사용자 요구: 기술을 고르기 전에는 전체 프로젝트 목록을 보여 주지 않고 기술을 선택하거나 검색하라는 안내만 보인다. 기술을 고르면 해당 프로젝트만 보인다. 홈은 라이트 고정이다.
- 이 브랜치에는 3단계 콘텐츠 대조 기록이 없다. 대신 기술 → 프로젝트 연결을 저장소 데이터와 직접 대조했다(아래).

### 빌드·타입·린트

| 항목 | 결과 |
| --- | --- |
| `pnpm install --frozen-lockfile` | 통과 |
| `npx tsc --noEmit` | 오류 0 |
| `pnpm run lint` | 오류 0, 기존 `<img>` 경고 4건 |
| `npx eslint app/` | 문제 0 |
| `rm -rf .next out && GITHUB_ACTIONS=true pnpm build` | 통과 (exit 0) |
| package.json, pnpm-lock.yaml | origin/main과 차이 없음 |
| 삭제한 파일(ToolkitStage, TechIconsCanvas, backdrop-stage) import 잔존 | 0건 |
| three / R3F 사용처 | 히어로 `HeroPlatesCanvas.tsx`, `InkGradientCanvas.tsx`가 계속 사용. 홈 캔버스 2개(1440) 정상 렌더 |

### 전체 매트릭스

사이트맵 URL 17개(홈 1 + 상세 16) × 너비 390·1440 × 라이트·다크 = 68회.

| 조건 | 실행 | 통과 | 실패 |
| --- | --- | --- | --- |
| 라이트 390 / 1440 | 34 | 34 | 0 |
| 다크 390 / 1440 | 34 | 34 | 0 |
| 합계 | 68 | 68 | 0 |

- 콘솔 오류, 페이지 오류, 실패한 요청과 404, 깨진 이미지: 0건. 가로 스크롤: 0건.
- 내부 링크 36개(프래그먼트 포함): 모두 200이고 대상 id도 있다. basePath가 빠진 내부 링크 0건.
- 배경: 홈은 OS 다크에서도 rgb(236, 235, 230). 상세 페이지 다크는 rgb(20, 22, 26).

### 기술 섹션(#skills)

조건: 390 / 1024 / 1440 × 라이트 / OS 다크 = 6조건. 320px도 추가로 확인했다.

| 검사 | 결과 |
| --- | --- |
| `#skills` 안 canvas | 6조건 모두 0개 |
| 처음 상태 | 안내 문구 "위에서 기술을 선택하거나 검색하면 사용한 프로젝트가 표시됩니다."만 보이고 프로젝트 카드 0장. "선택 해제" 버튼 없음 |
| 칩 선택 | 칩 25개를 모두 눌러 확인. 누른 칩만 `aria-pressed="true"`, 해당 프로젝트만 표시, `aria-live`에 "기술명 · 프로젝트 N개" |
| Turborepo 선택 | 케이뱅크, glimpse-of-epiphany 2장, "Turborepo · 프로젝트 2개" |
| 프로젝트 링크 | 25개 기술에서 나온 카드 링크의 고유 주소 11개 모두 `/portfolio/projects/…/`이고 200 |
| 검색 별칭 | "GitLab", "gitlab" → GitLab CI/CD, "React.js", "react.js" → React, "axios-mock" → Axios Mock Adapter. 결과 없는 검색어는 "일치하는 기술이 없습니다." |
| 검색 Enter | 결과가 하나일 때(GitLab, React.js) 해당 기술을 선택. 결과가 여럿이면("a", 9개) 선택 유지. Esc로 검색어 지움 |
| 선택 해제 | 안내 상태로 돌아가고 "선택이 해제되었습니다." 안내. 같은 칩을 다시 눌러도 해제됨 |
| 키보드 | Tab 순서: 검색 → 칩 25개 → (선택 시) 선택 해제 → 카드 링크 → 다음 섹션. 모두 포커스 링 표시. Enter·Space로 선택, Space로 다시 해제. 카드 링크에서 Enter로 상세 페이지 이동 |
| 터치 영역 | 버튼·링크·입력 모두 44px 이상(44px 미만 0개, 320px 포함) |
| reduced-motion | 1440·390에서 칩·버튼·링크의 `transition-property`가 none. 동작은 같음 |
| 겹침·잘림·화면 밖 | 요소 경계 상자 검사에서 겹침 0, 잘림 0, 화면 밖 0. 가로 스크롤 0 (320px 포함) |
| OS 다크 | 홈 배경 rgb(236, 235, 230), 글자색 rgb(42, 45, 52)로 라이트와 같음 |

### 예전 버그 재확인 (origin/main과 비교)

| 검사 | 결과 |
| --- | --- |
| 1440 → 1024 크기 변경(기술 섹션 위치에서) | `#projects`로 튀지 않음. 기술 섹션이 화면에 남음 |
| 홈 ↔ 상세 빠른 재진입 4회 | 칩 25개, 섹션 높이 1156px 정상. 빈 화면 없음 |
| '우리은행' 글자 가림 | 묶음 설명 두 곳의 '우리은행' 모두 맨 위 요소가 자기 자신. 가림 없음 |

### 기술 → 프로젝트 연결 대조

- `skill-groups.ts`의 기술 25개와 `features/project-card/data/projects.ts`의 프로젝트 16개 태그를 별칭 규칙(`tech-aliases.ts`: GitLab → GitLab CI/CD, React.js → React, Axios-Mock-Adapter → Axios Mock Adapter)으로 맞춰 기대 목록을 따로 계산했다.
- 6조건 × 25개 기술 = 150건 모두 화면 카드 목록이 기대 목록과 같다(순서 포함). 연결된 프로젝트가 없는 기술 0개. 데이터에 없는 연결 0건.
- 표본 5개: Turborepo → 케이뱅크, glimpse-of-epiphany / GitLab CI/CD → 케이뱅크(태그 "GitLab"), 이포넷 / React → 6개(e4-edu-web 태그 "React.js" 포함) / Spring Boot → 우리은행, 비씨카드, 이포넷, E4.카드결제시스템실습프로젝트-web / Supabase → 실시간 경매 시스템, glimpse-of-epiphany.
- Spring과 Spring Boot는 별칭으로 묶지 않았다. game-matching-site, mr-dog-ms-cat(태그 "Spring")은 Spring Boot에 나오지 않는다. 설계상 결정이며 데이터와 모순되지 않는다.

### 홈 나머지와 페이지 높이

- 히어로: 캔버스 2개(1440×900) 렌더, h1 "김기현". 핵심 성과: 고정 패널 5단계가 스크롤 위치마다 1→2→3→4→5로 바뀜(5/5). 프로젝트 링: 상세 링크 16개. origin/main과 같음.
- 페이지 높이(홈): 1440에서 27,517 → 24,353px(−3,164px), 1024에서 27,383 → 24,253px(−3,130px), 390에서 23,250 → 22,241px(−1,009px). 기술 섹션 높이: 1440 4,320 → 1,156px, 1024 4,320 → 1,189px, 390 2,645 → 1,636px(선택 전 기준).

### 발견된 문제

- 레이아웃/컴포넌트(디자인·개발): 차단 사항 없음. 참고(접근성, 경미): "선택 해제" 버튼을 키보드 Enter나 클릭으로 누르면 버튼이 사라지면서 포커스가 `body`로 빠진다(`src/widgets/home/ui/ToolkitBento.tsx:141-147`, 버튼이 조건부 렌더링됨). 다음 Tab은 기술 섹션 다음 링크로 이어지지만, 해제 직후에는 포커스 위치가 보이지 않는다. 해제 뒤 검색 입력이나 섹션으로 포커스를 옮기면 된다.
- 텍스트(콘텐츠): 없음.
- 캡처 참고: 요소 단위·전체 페이지 캡처에 파란 "본문 바로가기" 띠가 찍히는 경우가 있다. 건너뛰기 링크는 평소 화면 위(-44px)에 숨어 있고 포커스할 때만 내려오므로 캡처 방식 때문에 생긴 것이다.

### 재검증 (포커스 수정 `cbc3525`, 2026-12-23)

- 변경 범위: `9a7105f..cbc3525`는 `src/widgets/home/ui/ToolkitBento.tsx` 1개 파일만 바꿨다(+19/−1). "선택 해제" 뒤 방금 고른 칩(`data-tech-key`)으로, 그 칩이 검색으로 숨겨졌으면 검색 입력으로 포커스를 옮긴다.
- 빌드: `npx tsc --noEmit` 오류 0, `pnpm run lint` 오류 0(기존 `<img>` 경고 4건), `npx eslint app/` 문제 0, `rm -rf .next out && GITHUB_ACTIONS=true pnpm build` 통과.

| 검사 | 1440 라이트 | 390 라이트 | 1440 OS 다크 | 390 OS 다크 |
| --- | --- | --- | --- | --- |
| 마우스 클릭으로 "선택 해제" → 포커스 | 이전 칩(Turborepo) | 이전 칩 | 이전 칩 | 이전 칩 |
| 키보드 Enter로 "선택 해제" → 포커스, 링 | 이전 칩(Storybook), 링 보임 | 같음 | 같음 | 같음 |
| 키보드 Space로 "선택 해제" → 포커스, 링 | 이전 칩(Storybook), 링 보임 | 같음 | 같음 | 같음 |
| 검색이 이전 칩을 숨긴 상태에서 해제 → 포커스 | 검색 입력, 링 보임 | 같음 | 같음 | 같음 |
| 해제 뒤 Tab | 이전 칩 다음 칩으로 이어짐 | 같음 | 같음 | 같음 |

- 마우스 클릭이나 터치로 해제하면 포커스는 이전 칩으로 가지만 링은 보이지 않는다. 포커스 링이 `:focus-visible`(키보드 포커스)에만 적용되는 기존 스타일이라 다른 버튼과 같다. 키보드 사용자는 링을 볼 수 있다.
- 기술 섹션 회귀: 6조건(390/1024/1440 × 라이트/OS 다크) 모두 `#skills` 안 canvas 0개, 처음 상태 안내만 보이고 카드 0장, 칩 25개 연결이 데이터와 150/150 일치, 검색 별칭·Enter 선택·Esc, Tab 순서와 포커스 링, 44px 터치 영역(320px 포함), 겹침·잘림 0, 가로 스크롤 0, OS 다크에서 홈 라이트 유지. 1440→1024 크기 변경 시 튀지 않음, 빠른 재진입 4회 정상, '우리은행' 가림 없음. reduced-motion에서 전환 없음.
- 전체 매트릭스: 17 URL × 390/1440 × 라이트/다크 = 68회, 실패 0. 콘솔 오류·404·가로 스크롤 0건. 내부 링크 36개 모두 200.
- 페이지 높이와 기술 섹션 높이는 `1214ce8` 때와 같다(1440 기술 섹션 1,156px).

#### 발견된 문제 (재검증 후)

- 레이아웃/컴포넌트(디자인·개발): 없음. 앞서 적은 "선택 해제 후 포커스가 body로 빠짐"은 `cbc3525`에서 해결됐다.
- 텍스트(콘텐츠): 없음.

## 핵심 성과 앵커 이동·기술 묶음 영문 라벨 (기준 커밋 45d1c1e, 2026-12-24)

- 기준: 브랜치 `pipeline/20261224-anchor-labels` 커밋 `45d1c1e`. `git fetch` 뒤 origin/main 최신 머지 커밋 `de874eb`(PR #13 기술스택 벤토 교체)이 부모이며, 브랜치는 origin/main을 포함한다(origin/main 대비 앞섬 1, 뒤처짐 0). 기준 차이로 인한 충돌 위험은 없다.
- 검사 위치: 디자인·개발 작업 트리와 분리한 전용 워크트리 `/workspace/portfolio-anchor-qa`, 로컬 브랜치 `qa/20261224-anchor-labels`(45d1c1e에서 생성). `GITHUB_ACTIONS=true` 빌드 결과를 `/portfolio` 경로로 8117 포트에 정적 서빙했다.
- 변경 범위(`git diff origin/main...45d1c1e --stat`): 3개 파일, +13/−7.
  - `src/widgets/home/model/key-results.ts`: 카드 1~4에 `anchor`를 추가하고 `href` 뒤에 `#앵커`를 붙인다.
  - `src/shared/ui/mdx-components/index.tsx`: MDX h2·h3·h4에 `scroll-mt-24`를 추가한다.
  - `src/widgets/home/model/skill-groups.ts`: 묶음 이름 3개를 영문으로 바꾼다.

### 빌드·타입·린트

| 항목 | 결과 |
| --- | --- |
| `pnpm install` | 통과 |
| `npx tsc --noEmit` | 오류 0 |
| `pnpm run lint` | 오류 0, 기존 `<img>` 경고 4건 |
| `rm -rf .next out && GITHUB_ACTIONS=true pnpm build` | 통과 (2회 빌드, 제목 id 동일) |

### 핵심 성과 카드 → 상세 제목 앵커

- href 해석: 홈 HTML의 핵심 성과 링크 5종 모두 `/portfolio/`로 시작한다. 1~4번 링크의 대상 id가 상세 HTML에 있고, 제목 텍스트가 각각 "프리로딩 적용 화면의 전환 시간", "처리량 약 8배", "구현 내용", "호텔과 언어별 캐시 관리"와 일치한다. 5번(AI 도구)은 `/portfolio/projects/portfolio-pipeline/`로, 프래그먼트가 없다.
- 이동 검사: 390/1440 × 라이트/OS 다크 × 카드 5장.

| 이동 방법 | 통과 |
| --- | --- |
| 카드 클릭 | 20/20 |
| 키보드 Enter | 20/20 |
| 해시 URL 직접 열기 | 16/20 |

- 클릭과 Enter: 1~4번은 대상 제목 상단이 1440에서 192px(1·2·4번), 367px(3번), 390에서 192px(1·2·4번), 309px(3번)에 멈춘다. 모두 화면 안이고, 고정 헤더(높이 64px)에 가리지 않는다. 깊은 위치에서는 헤더가 숨은 상태(아래쪽 0px)였다. 5번은 scrollY 0, 해시 없음으로 페이지 맨 위에 도착한다.
- 직접 열기 실패 4건: 1440 라이트·OS 다크에서 "처리량 약 8배"와 "호텔과 언어별 캐시 관리" 해시 URL을 직접 열면 대상 제목 상단이 1,037px에 멈춘다(화면 높이 900px). 제목이 화면 아래에 있어 보이지 않는다. 2회씩 반복해도 같았다. 1024에서도 905px로 화면 밖이다. 390에서는 575px로 화면 안에 있지만 의도한 192px보다 383px 아래에 멈춘다.
  - 원인: `html { scroll-behavior: smooth }`(`app/globals.css:217`) 때문에 직접 열 때 해시 이동이 부드럽게 진행된다. 이동이 시작되는 시점에는 대상보다 위에 있는 지연 로딩 이미지(`src/shared/ui/CommonImage.tsx:23`, `:49`, `loading="lazy"`, width·height 없음)가 아직 높이를 차지하지 않는다. 이동 도중 이미지가 로드되어 롯데호텔 페이지 높이가 11,856 → 12,701px로 늘고, 대상 위치는 7,494 → 8,339px로 845px 내려가지만 스크롤은 이전 위치(7,302px)에서 끝난다. reduced-motion(즉시 이동)에서는 이미지 로드 뒤 이동해 192px에 정상 도착한다. 홈에서 카드를 클릭하면 Next.js 클라이언트 이동이라 정상 도착한다.
  - 이번 변경이 만든 링크(홈 → 상세 해시)를 새 탭에서 열거나 주소를 직접 입력하거나 공유 링크로 여는 경우에 해당한다.
- 뒤로 가기: 클릭 뒤 브라우저 뒤로 가기를 하면 20/20 모두 홈 `/portfolio/`로 돌아가고, 누른 카드가 있던 핵심 성과 위치(`#summary`가 화면 안)로 복원된다.
- 앵커 id 안정성: 롯데호텔 제목 id 71개, 관리자 페이지 2개가 빌드 HTML과 런타임 DOM에서 순서까지 같다(4조건 모두). 두 번째 빌드에서도 id 목록이 같다. 대상 id 4개는 각각 1번씩만 있다.
- 고정 패널: 1440·1024 라이트, 1440 OS 다크에서 5단계 모두 보이는 패널과 활성 단계가 일치하고, 패널 잘림·단계 글자 겹침·가로 스크롤·콘솔 오류가 없다. 섹션 끝에서 고정이 풀리고 다음 섹션 `#projects`로 이어진다. 390·320과 reduced-motion에서는 쌓인 카드 형태다.

### 기술 묶음 영문 라벨

- 320/390/1440 × 라이트/OS 다크 6조건 모두 `#skills` 벤토에 `Frontend`, `Architecture & Build`, `Quality & Docs`, `Others`가 보인다. 라벨 높이는 24px(한 줄)이고 넘침·잘림이 없다. 가로 스크롤 0, 홈 배경은 OS 다크에서도 `rgb(236, 235, 230)`이다.
- 그룹의 `aria-labelledby` 이름도 같은 영문 4개다.
- 남은 한글 라벨: "구조와 빌드", "품질과 문서"는 빌드 결과 어디에도 없다. "그 외"도 묶음 이름으로는 남아 있지 않다. 화면 텍스트, aria-label·title·alt 등 속성, 접근성 트리 이름에서 0건이다.
- 필터: 칩 25개. Turborepo를 누르면 케이뱅크, glimpse-of-epiphany 2개가 나오고 안내 문구는 "Turborepo · 프로젝트 2개"다. "선택 해제"를 누르면 안내 상태로 돌아간다.
- 검색: "turbo"는 Turborepo, "gitlab"은 GitLab CI/CD(별칭)를 찾는다. "turborepo" 입력 뒤 Enter를 누르면 Turborepo가 선택되고 같은 2개 프로젝트가 나온다.

### 전체 매트릭스

- sitemap 17 URL × 390/1440 × 라이트/다크 = 68회, 실패 0. 콘솔 오류·404·요청 실패·가로 스크롤 0건.
- 내부 링크 40개(프래그먼트 링크 23개, 새 앵커 링크 4개 포함) 모두 200이고 대상 id가 있다. basePath가 빠진 내부 링크는 없다.
- 배경: 홈은 라이트·OS 다크 모두 `rgb(236, 235, 230)`, 상세 16개는 라이트 `rgb(236, 235, 230)`, OS 다크 `rgb(20, 22, 26)`.

### 발견된 문제

- 레이아웃/컴포넌트(디자인·개발): 해시 URL 직접 열기 시 대상 제목이 화면 밖에 멈춤(1440, 카드 2·4). 관련 위치는 `app/globals.css:217`(smooth), `src/shared/ui/CommonImage.tsx:23`, `:49`(지연 로딩, 크기 미지정). 차단 여부는 직접 열기 요구 기준에 따른다.
- 텍스트(콘텐츠): 없음.

### 재검증 (스크롤 정착·앵커 수정 `f2ffd1c`, `c0f3f00`, 2026-12-24)

- 커밋 순서: `45d1c1e` → `f2ffd1c`(핵심 성과 스크롤 정착, 모바일 고정 카드 전환) → `c0f3f00`(상세 이미지 크기 지정, 해시 재정렬). 검사 위치는 전용 워크트리 `/workspace/portfolio-anchor-qa`이고, `git fetch` 뒤 origin/main은 `de874eb` 그대로다. 브랜치는 origin/main을 포함한다(앞섬 3, 뒤처짐 0).
- 변경 범위(`45d1c1e..c0f3f00`): 7개 파일, +542/−7. `f2ffd1c`는 `app/globals.css`, `src/widgets/home/ui/AchievementCardsSection.tsx`. `c0f3f00`는 `src/shared/lib/image-dimensions.ts`(새 파일), `src/shared/ui/mdx-components/ArchitectureImage.tsx`, `src/views/project-detail/lib/rehype-image-dimensions.ts`(새 파일), `src/views/project-detail/ui/HashAnchorRealign.tsx`(새 파일), `src/views/project-detail/ui/ProjectDetailPage.tsx`. 설명된 범위 밖의 파일은 없다.
- 빌드: `npx tsc --noEmit` 오류 0, `pnpm run lint` 오류 0(기존 `<img>` 경고 4건), `rm -rf .next out && GITHUB_ACTIONS=true pnpm build` 통과. `/portfolio` 경로로 8127 포트에 서빙했다. 비교용 `45d1c1e` 빌드는 8128 포트에 서빙했다.

#### 상세 페이지 앵커

| 이동 방법 | 통과 |
| --- | --- |
| 해시 URL 직접 열기 (1440/1024/390 × 라이트/OS 다크 × 카드 4개 × 2회) | 48/48 |
| 해시 URL 직접 열기, 이미지 응답 2.5초 지연 | 48/48 |
| 카드 클릭(1440) / 카드 링크 탭(390) | 20/20 |
| 키보드 Enter | 20/20 |

- 직접 열기 도착 위치: 카드 1·2·4는 모든 폭에서 제목 상단 192px. 카드 3(관리자 `#구현-내용`)은 1440·1024에서 367px, 390에서 309px이며, 이때 페이지는 스크롤 맨 아래(scrollY = 최대값)였다. 페이지가 더 내려갈 수 없어서 생긴 위치이고, 제목은 화면 안에 있다. 이전 검사(`45d1c1e`)에서 실패했던 1440 카드 2·4 직접 열기는 192px로 해결됐다.
- 모바일 390에서는 핵심 성과가 고정 카드로 바뀌어, 보이는 링크는 카드 안의 복제본(`.kp-panel-link`)이다. 이 복제본을 탭해서 확인했다.
- 재정렬과 사용자 스크롤: 이미지 지연 0/1.5/2.5초에서 도착 직후 휠(위), PageDown, 터치 스와이프를 하면 사용자가 옮긴 위치에 그대로 머물렀다(이후 이동 0px, 12/12). 처음 해시 이동이 진행되는 도중에 휠을 굴리면 브라우저의 부드러운 이동이 대상까지 계속 진행되어 192px에 멈춘다. 사용자가 옮긴 위치를 되돌리는 동작은 없었다.
- 뒤로 가기: 클릭·탭·Enter 뒤 40/40 모두 홈 `/portfolio/`로 돌아가고, 핵심 성과 위치가 화면 안에 복원된다.

#### 이미지 크기와 CLS

- 상세 페이지 `<img>` 110개 중 94개에 width·height가 있다. 94개 모두 원본 파일 크기(SVG는 viewBox)와 정확히 같다. 크기가 없는 16개는 MDX 본문 밖의 상단 이미지 캐러셀 이미지다.
- 화면 비율: 요소 박스 비율이 원본과 다른 경우가 있으나, 모두 `object-fit: contain`이고 계산된 `aspect-ratio`가 속성 비율과 같다. 1440·390 캡처에서 찌그러짐은 보이지 않았다.
- CLS: 17 URL × 390/1440 × 라이트/다크 × 2회 = 빌드별 136회. `45d1c1e` 최대 0.0056, `c0f3f00` 최대 0.0072이고 0.01을 넘은 경우는 없다. 해시로 연 롯데호텔·관리자 페이지도 0이다.

#### 핵심 성과 스크롤 정착

- 데스크톱 1440·1024 × 라이트/OS 다크: 휠을 40px·120px 단위로 굴리고 단계 사이에서 멈추면, 가장 가까운 단계 위치로 정착한다. 40회 모두 오차 0px이고 활성 단계와 보이는 패널이 일치한다.
- 정착까지 걸린 시간: 마지막 휠 입력부터 스크롤이 멈출 때까지 1440에서 1,499~1,811ms, 1024에서 1,699~1,777ms. 이동 자체는 0.5초이고, 나머지는 스크롤이 끝났는지 판단하는 대기 시간이다.
- 벗어남: 계속 아래로 굴리면 `#projects`를 지나 더 내려가고, 첫 단계에서 위로 굴리면 scrollY 0(첫 화면)까지 올라간다. 4조건 모두 같다.
- 키보드: Tab으로 단계 링크에 들어가면 해당 단계로 이동한다. ArrowDown·ArrowUp·PageDown으로 단계가 하나씩 바뀌고, 4초 뒤에도 위치가 유지된다(되돌아가지 않음). 포커스가 단계에 없을 때 Space·PageDown·PageUp도 단계 단위로 이동한다. 마지막 단계 뒤 Tab은 `#projects`로 넘어간다. 1440·1024·390·320에서 확인했고 콘솔 오류는 0건이다.
- 모바일 390·320 × 라이트/OS 다크(터치 에뮬레이션): 카드 한 장이 고정되어 한 장씩 보인다. 5장 모두 활성 카드와 보이는 카드가 일치하고, 카드가 잘리거나 상단 내비(아래쪽 74px)와 겹치지 않는다. 가로 스크롤 0.
- 카드 사이 스크롤 거리: 390에서 759~760px, 320에서 720px.
- 짧은 스와이프: 카드 1에서 60·120·200·300px 스와이프는 카드 1로 돌아오고, 380·450·600px는 카드 2로 넘어간다(4조건 동일). 다음 카드로 넘기려면 카드 간격의 절반(390 약 380px, 320 약 360px) 넘게 스크롤해야 한다.
- 500px 스와이프를 반복하면 카드 1→2→3→4→5로 한 장씩 넘어가고, 이어서 스와이프하면 `#projects`로 벗어난다. 위로 스와이프하면 이전 카드로 돌아가고, 카드 1에서 계속 올리면 scrollY 0까지 올라간다.
- 카드 링크: 5장 모두 탭하면 해당 상세 위치로 이동한다(1·2·4번 제목 상단 192px, 3번 390에서 309px·320에서 192px, 5번 페이지 맨 위). 링크 높이 44px.
- reduced-motion(390 라이트/다크, 1440 라이트)과 JS 없음(390·320)에서는 카드 5장이 세로로 쌓이고, 링크 5개가 그대로 있다.

#### 전체 매트릭스·기술 라벨·링크

- sitemap 17 URL × 390/1440 × 라이트/다크 = 68회. 콘솔 오류·404·요청 실패·가로 스크롤·깨진 이미지 0건. 화면 오른쪽 밖으로 나간 요소로 잡힌 홈 히어로 목록은 `45d1c1e`에도 같게 있고, 상위 요소가 잘라 내며 문서 가로 폭은 1440이다.
- 배경: 홈은 라이트·OS 다크 모두 `rgb(236, 235, 230)`, 상세는 OS 다크에서 `rgb(20, 22, 26)`.
- 내부 링크 40개(프래그먼트 23개, 새 앵커 링크 4개 포함) 모두 200이고 대상 id가 있다. basePath가 빠진 링크는 없다.
- 기술 라벨: 320/390/1440 × 라이트/OS 다크 6조건 모두 `Frontend`, `Architecture & Build`, `Quality & Docs`, `Others`가 한 줄로 보이고 넘침이 없다. 이전 한글 묶음 이름은 텍스트·속성·접근성 트리에서 0건이다. Turborepo를 누르면 케이뱅크, glimpse-of-epiphany가 나오고, 검색·Enter 선택·선택 해제도 정상이다.

#### 발견된 문제 (재검증)

- 레이아웃/컴포넌트(디자인·개발): 차단 사항 없음. 참고: 데스크톱 정착은 마지막 휠 입력 뒤 약 1.5~1.8초에 끝난다.
- 텍스트(콘텐츠): 없음.
## 상단 메뉴 Liquid Glass 동작 QA (기준 커밋 527abbe, 2026-12-24)

- 대상 브랜치·커밋: `pipeline/20261224-nav-liquid-glass` (`527abbe`, 베이스 `c0f3f00`). 검사 위치는 전용 워크트리 `/workspace/portfolio-nav-qa`이며, 로컬 QA 브랜치 `qa/20261224-nav-liquid-glass`에 앞선 QA 기록(`7ac6b0c`, `afc004e`)을 반영한 뒤 본 기록을 추가했다.
- 변경 범위(`git diff c0f3f00..527abbe --stat`): 2개 파일, +555/−24 (`app/globals.css` +23/−2, `src/widgets/header/ui/Header.tsx` +532/−22). 설명된 범위 밖의 파일은 없다.
- 빌드·타입·린트:
  - `rm -rf .next out && GITHUB_ACTIONS=true pnpm build`: 통과 (정적 페이지 17개 + `_not-found`, `robots.txt`, `sitemap.xml`).
  - `npx tsc --noEmit`: 오류 0건.
  - `npx eslint src/`: 오류 0건 (기존 `<img>` 경고 4건).
  - `npx eslint app/`: 오류 0건, 경고 0건.
  - `out/`을 `/portfolio` 경로로 4791 포트에, 비교용 베이스(`c0f3f00`)를 4792 포트에 서빙해 헤드리스 Chrome(`/usr/bin/google-chrome`)으로 검증했다.

### 상단 메뉴 Liquid Glass (1440·1024 × 라이트/OS 다크)

| 항목 | 결과 | 측정값 |
| --- | --- | --- |
| 항목 클릭 이동 (홈·요약·프로젝트·기술·타임라인·연락하기) | 통과 (24/24) | 4조건 × 6개 모두 해시·섹션 상단 오차 ≤1px(타임라인 98px, 풀블리드 0px), `aria-current` 일치 |
| 활성 항목 클릭 (렌즈 하이라이트 간섭 수정) | 통과 (4/4) | `.lqg-glass` `pointer-events: none`, 중앙 `elementFromPoint`가 `A.glass-nav-link` 반환, 스크롤 600px→0px 이동 |
| 누를 때 부풂 (Press swell) | 통과 (4/4) | `--t`/`--b` 6px→2px(상하 각 4px 부풂), `--l`/`--r` 각 8px 확장, `.glass-nav-bar` `style.scale` 1→1.04, 1초 뒤 원복(`scale 1`, `--t/--b 6px`) |
| 5px 미만 미세 이동 클릭 (3px 가로, 3×3px 대각) | 통과 (8/8) | 끌기 모드 미진입(`data-dragging` 없음), 일반 클릭으로 해당 섹션 이동 |
| 마우스 끌어서 고르기 (전체 횡단·인접 항목·바 밖 릴리스·오른쪽 끝 초과) | 통과 (16/16) | `data-dragging` 활성, 렌즈 아래 항목 `data-drag-target` 굵게 표시, 빠른 끌기 시 렌즈 가로 확장·세로 축소 확인, 놓은 뒤 1초 내 원복(`scale 1`, `--t/--b 6px`) |
| 끌기 중 취소 (Escape · `pointercancel`) | 통과 (8/8) | 원래 항목(`홈`)·스크롤 0으로 복귀, 이동 없음, 1초 뒤 상태 원복 |
| 수식 키·가운데 클릭 (Ctrl · Meta · Middle) | 통과 (12/12) | Linux Chrome 기준 Ctrl·가운데 클릭 새 탭 열림(원래 페이지 `y=0` 유지), Meta 클릭은 `handleNavigate` 조기 반환 후 브라우저 기본 앵커 이동 |
| 스크롤 스파이 · 다크 톤 구간(`#projects`, `#contact`) | 통과 | 하향·상향 스크롤 모두 활성 항목·`data-tone`(`light`/`dark`) 일치, 다크 톤 구간에서 누름·끌기 정상 |
| 키보드 Tab · Enter | 통과 (4/4) | 포커스 링 `2px solid rgb(36, 71, 214)`, `Enter`로 부풂 없이 섹션 이동·포커스 이동 |
| 모션 줄이기 (`prefers-reduced-motion: reduce`) | 통과 (2/2) | 1440 라이트·다크에서 누름 부풂(`data-pressed` 없음, `--t 6px`, `scale 1`) 및 끌기 모드 미진입, 일반 클릭 이동 정상 |
| 상세 페이지 (`/projects/lotte-hotel-renewal/`) | 통과 | 메인 `.glass-nav` 미사용(`ProjectDetailHeader` 유지), 콘솔 오류 0건 |
| 인터랙션 중 콘솔 오류 | 통과 | 전 조건 오류 0건 |

### 768px 경계 및 태블릿 터치 (390 · 767 · 768 · 1024)

- 390px·767px (라이트/OS 다크): 모바일 메뉴 버튼(`메뉴: 홈` ↔ `메뉴 닫기`) 유지, `.glass-nav-list` 비표시, `.lqg-glass` 0개, `touch-action: auto`. 메뉴 열기→항목 선택(`#skills`)→패널 닫힘, Escape 닫기, 스크롤 스파이 버튼 문구 갱신 모두 통과. 가로 스크롤·콘솔 오류 0건.
- 768px (라이트/OS 다크): 글래스 내비 표시(`.lqg-glass` 1개), 누름 부풂(`--t 2px`, `scale 1.04`) 및 마우스 끌어서 고르기(`#timeline`) 통과. 가로 스크롤·콘솔 오류 0건.
- **1024px 태블릿 터치 끌기 (라이트/OS 다크): 실패 (결함)**. 터치 탭(`#summary`)은 통과하나, 터치로 누른 채 5px 넘게 끌면 즉시 끌기가 취소되어 `data-dragging`이 풀리고 이동하지 않는다.

### 끌기 성능 비교 (`c0f3f00` 대비 `527abbe`, 헤드리스 Chrome)

| 조건 | 베이스 `c0f3f00` (4792) | 대상 `527abbe` (4791) |
| --- | --- | --- |
| 1440 끌기 (왕복 3회) | long task 0건, p50 17ms / p95 17ms / max 33ms, >50ms 0프레임 | `perf.js`: long task 11건(50~60ms 10건, 655ms 1건), p50 33ms / p95 50ms / max 650ms, >50ms 20/364프레임 (`nav.js` 라이트·다크: long task 7~10건 50~174ms, >50ms 14~24/388~414프레임) |
| 1024 끌기 (왕복 3회) | long task 0건, p50 17ms / p95 17ms / max 17ms, >50ms 0프레임 | `perf.js`: long task 17건(50~65ms 16건, 697ms 1건), p50 33ms / p95 50ms / max 700ms, >50ms 13/369프레임 (`nav.js` 라이트·다크: long task 6~7건 69~107ms, >50ms 8~9/403~431프레임) |
| 일반 스크롤 (1440·1024) | long task 0건, p50 17ms / p95 17ms / max 17ms | long task 0건, p50 17ms / p95 17ms / max 17~33ms |

- 원인: `src/widgets/header/ui/Header.tsx:218`에서 부풂·늘어남 프레임마다 `lens.set({ width: lensW, height: lensH })`를 호출해 굴절 SVG 맵을 매 프레임 재생성한다. 일반 스크롤 성능에는 영향이 없다.

### 이전 브랜치 회귀 점검 (`c0f3f00` 항목)

- 전체 매트릭스: sitemap 17 URL × 390/1440 × 라이트/OS 다크 = **68/68 통과** (콘솔 오류·4xx·요청 실패·가로 스크롤·깨진 이미지·넘침 요소 모두 0건). 배경 홈 `rgb(236, 235, 230)`, 상세 다크 `rgb(20, 22, 26)`.
- 내부 링크: **40개 모두 200**, 프래그먼트 23개 모두 대상 id 존재, basePath 누락 0건 (외부 링크 12개).
- 핵심 성과 카드 앵커: 해시 URL 직접 열기 **48/48**, 이미지 2.5초 지연 **48/48**, 클릭·탭 **20/20**, 키보드 Enter **20/20**, 뒤로 가기 **40/40** 모두 통과 (카드 1·2·4 제목 상단 192px, 카드 3은 스크롤 하단 한계 1440에서 367px·390에서 309px).
- 핵심 성과 스크롤 정착 (데스크톱 1440·1024 × 라이트/다크): **40/40 통과** (정착 오차 0px, 위·아래 벗어남 정상).
- 핵심 성과 모바일 고정 카드 (390·320 × 라이트/다크): 5장 전환(간격 390에서 759~760px, 320에서 720px), 카드 링크 5/5 탭 이동, `reduced-motion` 세로 5장 쌓임, 콘솔 오류 0건 모두 통과.
- 기술 묶음 영문 라벨 (320·390·1440 × 라이트/다크 6조건): `Frontend`, `Architecture & Build`, `Quality & Docs`, `Others` 한 줄 표시·넘침 0건, 이전 한글 라벨 0건, Turborepo 필터·검색·Enter 선택·해제 통과.

### 발견된 문제

1. **[결함 · 레이아웃/컴포넌트 — 디자인·개발] 768px 이상 태블릿 터치 끌어서 고르기 즉시 취소**
   - 위치: `src/widgets/header/ui/Header.tsx:478`, `:551-554`, `:600`
   - 원인: W3C Pointer Events 규격의 터치 암묵적 포인터 캡처(Implicit Pointer Capture)로 인해 터치 `pointerdown` 시 자식 `<a class="glass-nav-link">`가 포인터를 캡처한다. 5px 넘게 움직여 `:478`에서 `list.setPointerCapture(press.pointerId)`를 호출하면 자식 `<a>`의 캡처가 풀리며 `target = <a>`인 `lostpointercapture` 이벤트가 `ul.glass-nav-list`로 버블링된다. `:551-554`의 `onLostCapture`가 `event.target === list`를 확인하지 않고 `pressRef.current?.dragging`만 검사하므로 끌기 시작 직후 `onCancel`이 호출된다. (자식 `<a>`의 `lostpointercapture` 전파를 막아 시뮬레이션하면 1024px 터치 끌기가 `#timeline`까지 정상 동작함.)
   - 수정 제안: `onLostCapture`(`Header.tsx:551-554`) 첫 줄에 `if (event.target !== list) return;`을 추가해 `list` 본인의 캡처 해제만 취소로 처리한다.
2. **[성능 참고 · 레이아웃/컴포넌트 — 디자인·개발] 끌기 중 50ms 초과 프레임 및 long task 반복**
   - 위치: `src/widgets/header/ui/Header.tsx:218` (`lens.set({ width: lensW, height: lensH })`)
   - 내용: 헤드리스 Chrome(소프트웨어 렌더링)에서 끌기 중 50ms 초과 프레임이 8~24회, long task(50~174ms, 릴리스 직후 최대 655~697ms)가 반복 발생한다. 베이스(`c0f3f00`)에서는 0건이었다. 크기 변경 시 매 프레임 굴절 맵 재생성 대신 CSS `transform: scale()` 위주 처리 또는 `lens.set` 호출 빈도 제한 검토가 필요하다.
3. **[경미 참고 · 레이아웃/컴포넌트] 정지 누름 중 Escape 후 마우스 릴리스 시 클릭 이동**
   - 위치: `src/widgets/header/ui/Header.tsx:534-545`
   - 내용: 끌지 않고 누른 상태에서 `Escape`를 누르면 부풂은 풀리지만 `wasDragging`이 `false`여서 `suppressClickRef`가 켜지지 않는다. 이어서 마우스를 떼면 기본 `click`이 발생해 해당 항목으로 이동한다.
- 텍스트(콘텐츠): 없음.


### 재검증 (터치 끌기·끌기 성능·정지 누름 Escape 수정 `2252494`, 2026-12-24)

- 대상: `pipeline/20261224-nav-liquid-glass`의 `2252494`(`527abbe` 위, `Header.tsx` 1개 파일 +187/−107). 로컬 QA 브랜치 `qa/20261224-nav-liquid-glass`에 `2252494`를 병합(병합 커밋 `65b145a`)해 검사했다. 검사 워크트리는 `/workspace/portfolio-nav-qa`.
- 빌드: `rm -rf .next out && GITHUB_ACTIONS=true pnpm build` 통과, `tsc --noEmit` 오류 0, `eslint src/` 오류 0(기존 `<img>` 경고 4건), `eslint app/` 오류 0. 빌드 결과 청크에 `lostpointercapture` 처리의 `target === list` 검사가 들어 있음을 확인했다. `2252494` 빌드는 4791, 비교용 `c0f3f00` 빌드는 4792에 서빙했다.

| 항목 | 결과 |
| --- | --- |
| 터치 끌기 1024·768 × 라이트/OS 다크 (홈→타임라인, 기술→요약) | 8/8 통과. 끌기 중 `data-dragging`, 렌즈 아래 항목 굵게, 놓으면 해당 해시로 이동, 1초 뒤 `--t` 6px·바 배율 1로 원복 |
| 터치 탭 (요약) | 4/4 통과 |
| 터치 끌기 중 `touchCancel` | 통과. 이동 없음, 원래 항목 유지, 원복 |
| 마우스 끌기 1440·1024 × 라이트/OS 다크 | 통과 (횡단·인접·바 밖 릴리스·오른쪽 끝 초과, 릴리스 뒤 원복) |
| 정지 누름 중 Escape 뒤 마우스 릴리스 | 6/6 통과 (1440 라이트, 1024 다크, 768 라이트 × 2회). 이동 없음(scrollY 0), 부풂 원복. 이후 일반 클릭은 정상(`#summary`). 터치 정지 누름 뒤 Escape도 이동 없음 |
| 끌기 중 Escape · `pointercancel` | 8/8 통과, 원래 항목·scrollY 0 복귀 |
| 누름 부풂 | 통과. `--t`/`--b` 6px→2px, 바 배율 1.04, 1초 뒤 원복 |
| 키보드 Tab·Enter | 첫 화면에서 Tab 순서(본문 바로가기→홈→요약→프로젝트)로 프로젝트 Enter: 4/4 통과. 프로젝트에서 Tab→기술→Enter: 아래 참고 |
| 모션 줄이기 | 통과. 부풂·끌기 없음, 클릭 이동 정상 |
| 390·767 모바일 메뉴 | 통과. 열기·선택·Escape 닫기·스크롤 스파이 문구 정상, 가로 스크롤·콘솔 오류 0 |
| 768 글래스 내비 | 통과. 누름 부풂·마우스 끌기 정상 |
| 전체 매트릭스 17 URL × 390/1440 × 라이트/다크 | 68/68 통과. 콘솔 오류·4xx·요청 실패·가로 스크롤·깨진 이미지·넘침 0 |
| 내부 링크 | 40/40 200, 프래그먼트 23개 대상 id 존재, basePath 누락 0 |
| 핵심 성과 해시 직접 열기 | 48/48, 이미지 2.5초 지연 48/48 통과 |
| 기술 묶음 영문 라벨 | 6조건 통과, 이전 한글 라벨 0건 |

#### 끌기 성능 (`c0f3f00` 대비 `2252494`, 헤드리스 Chrome, 같은 방법 3회씩)

끌기 구간(누르고 왕복 3회, 놓기 전)과 놓은 뒤 2.5초를 나눠 측정했다.

| 조건 | 끌기 구간 long task | 끌기 구간 p50 / p95 / max | 끌기 구간 >50ms 프레임 | 놓은 뒤 long task |
| --- | --- | --- | --- | --- |
| 1440 베이스 `c0f3f00` | 회당 1건(56~58ms) | 33 / 33~50 / 50~67ms | 1, 1, 12 | 0건 |
| 1440 `2252494` | 0건 | 33 / 33~50 / 50ms | 0, 0, 8 | 3~7건(68~739ms) |
| 1024 베이스 `c0f3f00` | 회당 1건(51~58ms) | 17~33 / 33 / 34~67ms | 0, 0, 1 | 0건 |
| 1024 `2252494` | 0건 | 17~33 / 33 / 34ms | 0 | 3~4건(52~754ms) |

- 이전 빌드 `527abbe`에서는 끌기 구간에 long task 6~17건(50~174ms)이 반복됐다. `2252494`에서는 끌기 구간 long task가 0건으로 베이스와 같거나 적다.
- 놓은 뒤의 long task는 섹션 이동 스크롤 구간에서 생긴다. 같은 항목을 일반 클릭으로 이동해도 베이스·대상 모두 long task가 나온다(베이스 583~864ms, 대상 54~849ms 포함). 따라서 끌기 자체의 성능 문제는 해결된 것으로 본다. 베이스는 끌기로 이동하지 않아 놓은 뒤 스크롤이 없다.

#### 빠른 끌기 중 렌즈 안 글자

- 1440 라이트/OS 다크에서 홈→타임라인을 빠르게 끌 때 렌즈 가로 배율 약 1.17~1.19. 렌즈 안 `타임라인` 글자가 가로로 조금 늘어나 보이지만 읽을 수 있고, 멈추면 원래 모양으로 돌아온다. 허용 가능한 수준으로 판단한다.

#### 키보드 기술 항목 이동이 중간에 멈추는 현상

- 프로젝트 항목에 포커스를 두고 Tab→기술→Enter를 누르면, `2252494`(4791) 8회 중 3회, 베이스 `c0f3f00`(4792) 8회 중 5회에서 `#skills`·포커스는 기술 섹션으로 옮겨졌지만 스크롤이 목표(scrollY 21042) 전에 멈췄다. 멈춘 위치의 기술 섹션 상단은 3870~14670px.
- 베이스에서도 더 자주 나타나므로 이번 수정으로 생긴 문제가 아니다. 이동은 `Header.tsx:879`의 `runtime.scrollToY`가 처리한다. 원인 분석은 이번 범위에서 하지 않았다.

#### 재검증 결과

- 이전 결함 3건(터치 끌기 취소, 끌기 중 long task 반복, 정지 누름 Escape 뒤 클릭 이동)은 모두 해결됐다. 새로 생긴 차단 문제는 없다.
- 참고(기존 동작): 키보드로 기술 항목을 실행하면 스크롤이 중간에 멈추는 경우가 베이스와 대상 모두에 있다.

## 2026-12-24 상단 메뉴 Liquid Glass 제거 QA (기준 080c558)

- 대상: `pipeline/20261224-nav-glass-revert`의 `080c558`. origin/main `96647d7`(PR #14 병합) 위에 `aceda5e`(2252494 되돌림), `080c558`(527abbe 되돌림)이 있다.
- 코드 확인: `git diff c0f3f00 080c558 -- src app`은 비어 있다. 차이는 `docs/qa-report.md`뿐이다. `src`·`app`에 `data-pressed`, `data-dragging`, `data-drag-target`, 포인터 캡처 처리가 남아 있지 않다.
- 빌드: `rm -rf .next out && GITHUB_ACTIONS=true pnpm build` 통과. `out`을 `/portfolio` 경로로 4817 포트에 정적 서빙했다.
- 배경: 기현님이 상단 메뉴 Liquid Glass 애니메이션을 빼자고 하셔서 해당 커밋 두 개를 되돌린 결과를 점검했다.

### 결과

| 항목 | 결과 |
| --- | --- |
| 전체 매트릭스 17 URL × 390/1440 × 라이트/OS 다크 | 68/68 통과. 콘솔 오류·4xx·요청 실패·가로 스크롤·깨진 이미지·넘침 요소 0건. 배경은 홈이 OS 다크에서도 `rgb(236, 235, 230)`, 상세 다크 `rgb(20, 22, 26)` |
| 내부 링크 | 40/40 200, 프래그먼트 대상 id 모두 존재, basePath 누락 0건 (외부 링크 12개) |
| 핵심 성과 카드 앵커 | 클릭·탭 20/20, 키보드 Enter 20/20, 뒤로 가기 40/40 통과. 카드 1·2·4 제목 상단 192px, 카드 3은 스크롤 하단 한계(1440에서 367px, 390에서 309px), 카드 5는 페이지 상단(scrollY 0, 해시 없음) |
| 해시 URL 직접 열기 | 48/48, 이미지 2.5초 지연 48/48 통과 |
| 기술 묶음 영문 라벨 (320·390·1440 × 라이트/다크 6조건) | `Frontend`, `Architecture & Build`, `Quality & Docs`, `Others` 표시, 높이 24px(한 줄), 넘침 0건. 이전 한글 라벨은 텍스트·속성·접근성 트리에서 0건. Turborepo 필터·검색·Enter 선택·해제 통과 |
| 상단 메뉴 클릭 (1440·1024·768 × 라이트/다크, 요약·프로젝트·기술·타임라인·연락하기·홈) | 36/36 통과. 해시·섹션 위치·활성 표시(`aria-current`) 모두 일치 |
| 키보드 Tab→Enter (1440·1024·768 × 라이트/다크, 요약·프로젝트·타임라인·홈) | 24/24 통과. 포커스 표시 `outline solid 2px` |
| 누름 부풂 | 없음 (6/6 조건). 프로젝트 항목을 450ms 누르는 동안 `data-pressed` 없음, 인디케이터 `--l/--r` 변화 없음, 바 `transform: none`. 놓으면 해당 항목으로 정상 이동 |
| 끌어서 고르기 | 없음 (6/6 조건). 홈→타임라인을 마우스·터치로 끌어도 인디케이터와 렌즈 위치가 홈에 머물고, `data-dragging`·`data-drag-target` 없음. 놓아도 해시·scrollY 변화 없음 |
| 390·767 모바일 메뉴 (라이트/다크) | 4/4 통과. 열기(`aria-expanded` true)·항목 6개 표시·프로젝트 선택 이동 후 닫힘·다시 열고 Escape로 닫힘. 가로 스크롤·콘솔 오류 0 |

### 참고

- 활성 항목 위의 유리 렌즈(`.lqg-lens.glass-nav-lens`, `liquid-glass-js`)는 이번 되돌림 뒤에도 남아 있다. 이 렌즈는 `527abbe` 이전인 `4ae29e5`(글래스 내비 3차 개편)부터 있던 활성 표시이고, `c0f3f00`에도 들어 있다. 되돌린 것은 `527abbe`에서 추가된 누름 부풂·끌어서 고르기·스프링 정착이다. 렌즈 모양까지 없애려면 별도 변경이 필요하다.
- 해시 직접 열기 중 사용자 스크롤 검사 8회 가운데 2회(1440 휠 카드 2, 390 휠 카드 4)는 휠을 멈춘 직후 400ms 측정값이 최종 위치보다 6px·16px 앞이었다. 이후 기록은 모두 정렬 위치(제목 상단 192px)에 머물렀고 사용자가 옮긴 위치를 되돌리는 동작은 아니었다. 휠 관성으로 판단한다.
- 키보드 '기술' 항목: 프로젝트 항목에 포커스를 두고 Tab→기술→Enter를 1440에서 8회 실행해 1회에서 스크롤이 목표(scrollY 21042) 전인 14472에서 멈췄다(기술 섹션 상단 6570px). 기존 이슈이며 이번에는 발생 횟수만 기록한다.

### 발견된 문제

- 레이아웃/컴포넌트: 차단 사항 없음.
- 텍스트(콘텐츠): 없음.

## 상세 강조 문구 통일 QA (기준 a0f81b0, 2026-12-24)

- 기준: 브랜치 `pipeline/20261224-detail-emphasis` 커밋 `a0f81b0`(main `96647d7` 기준, 앞섬 1). 검사 위치: `/workspace/portfolio-emphasis`. `GITHUB_ACTIONS=true` 빌드 결과를 `/portfolio` 경로로 8794 포트에 서빙했다. 비교용 main `96647d7`은 별도 워크트리 `/workspace/portfolio-emph-main`에서 빌드해 8795 포트에 서빙했다.
- 변경 범위(`git diff --stat 96647d7 a0f81b0`): 3개 파일, +45/−6. `app/globals.css`, `src/shared/ui/mdx-components/HighlightBox.tsx`, `src/shared/ui/mdx-components/ResultCard.tsx`. MDX와 docs 변경 없음.

### 빌드·타입·린트

| 항목 | 결과 |
| --- | --- |
| `npx tsc --noEmit` | 오류 0 |
| `pnpm run lint` | 오류 0, 기존 `<img>` 경고 4건 |
| `npx eslint app/` | 오류 0 |
| `rm -rf .next out && GITHUB_ACTIONS=true pnpm build` | 통과 |

### 전체 매트릭스

- sitemap 17 URL × 390/1440 × 라이트/다크 = 68회. 콘솔 오류·4xx·요청 실패·가로 스크롤·깨진 이미지 0건, 68/68 통과.
- 내부 링크 모두 200, 프래그먼트 대상 id 존재, basePath 누락 0.
- 배경: 홈은 라이트·OS 다크 모두 `rgb(236, 235, 230)`, 상세는 라이트 `rgb(236, 235, 230)`, OS 다크 `rgb(20, 22, 26)`.
- 참고: 라이트 1440 홈 1회에서 화면 오른쪽 밖으로 나간 요소가 잡혔다. 롯데호텔 레이어 연출(`.lh-layer`, 조상 `.lh-stage`가 `overflow: clip`)의 애니메이션 중간 상태이며, 같은 조건으로 3회씩 다시 보면 main과 대상 모두 같은 위치에 있다. 가로 스크롤은 없고 이번 변경과 무관하다.

### 본문 강조(strong) 통일

상세 16개 × 390/1440 × 라이트/다크에서 `.mdx-content` 안 strong·b의 computed 값을 모았다. 상세 1개당 strong 91개(본문 75, 소제목 안 16). 링크 안·코드 안 strong은 0개다.

| 구분 | main `96647d7` | `a0f81b0` |
| --- | --- | --- |
| 본문 strong (색 클래스 없음, 71개) | 본문색, 굵기 600, 띠 없음 | 본문색, 굵기 600, 형광펜 띠 |
| 본문 strong (`text-warning`·`text-secondary`·`text-semibold` 클래스, 4개) | 주황·초록·본문색, 굵기 700, 띠 없음 | 본문색, 굵기 600, 형광펜 띠 (클래스 무효) |
| 소제목(h4) 안 strong (16개) | 초록 600 15개, 파랑 900 1개 | 소제목과 같은 색·굵기(본문색 600), 띠 없음 |

- `a0f81b0`에서 본문 strong 75개는 라이트 `rgb(42, 45, 52)`/600, 다크 `rgb(241, 242, 245)`/600으로 모두 같고, 띠는 아래쪽 45%에 깔린다(`linear-gradient(transparent 55%, …)`). 네 조건(390/1440 × 라이트/다크) 모두 같다.
- 소제목 안 strong 16개는 부모 소제목과 색·굵기가 같고 띠가 없다.
- 링크: `.mdx-content a`는 라이트 `rgb(36, 71, 214)`, 다크 `rgb(130, 170, 255)`에 밑줄이고 띠가 없다. strong은 본문색에 밑줄 없는 띠라서 링크와 구분된다. main과 링크 스타일 차이 없음.
- 줄바꿈된 본문 strong: 390에서 10곳(롯데호텔 7, 이포넷·우리은행·glimpse 각 1), 320에서 본문 기준 17곳. `box-decoration-break: clone`이 적용되어 각 줄마다 띠가 이어지고, 스크린샷에서 끊김·줄 사이 겹침 없음(라이트·다크).

### 대비

| 대상 | 라이트 main | 라이트 a0f81b0 | 다크 main | 다크 a0f81b0 |
| --- | --- | --- | --- | --- |
| 본문 strong 글자 / 페이지 배경 | 11.55 (기본), 2.13 (초록), 2.35 (주황) | 11.55 | 16.18 (기본), 9.42 (초록), 8.00 (주황) | 16.18 |
| 본문 strong 글자 / 형광펜 띠 위 | — | 8.48 | — | 9.78 |
| 소제목 안 strong | 2.13 (초록), 5.97 (파랑) | 11.55 | 9.42, 7.89 | 16.18 |
| 성과 카드 수치 초록 (우리은행·롯데호텔, 2개) | 1.94 | 5.86 | 7.69 | 7.69 |
| 성과 카드 수치 주황 (롯데호텔, 1개) | 2.14 | 5.58 | 6.53 | 6.53 |
| 강조 박스 제목 초록 (glimpse "역할 구분", 박스 배경 픽셀 기준) | 2.03 | 6.16 | 7.91 | 7.91 |
| 강조 박스 제목 파랑 (참고, 변경 없음) | 5.55 | 5.55 | 6.76 | 6.76 |

- 라이트에서 바뀐 색은 모두 4.5:1 이상이다. 다크의 성과 카드 수치·강조 박스 제목 색과 대비는 main과 같다.
- 형광펜 띠 자체와 배경의 대비는 라이트 1.36, 다크 1.65로 옅다. 강조는 굵기 600과 띠로 함께 표현된다.

### 메인 페이지

- `/portfolio/` 1440/390 × 라이트/다크, 모션 줄이기 상태에서 전체 페이지 스크린샷을 2회씩 비교했다. 8회 모두 main과 픽셀 차이 0. 모든 요소의 computed 스타일·위치·크기와 본문 텍스트도 차이 0.

### 발견된 문제

- 레이아웃/컴포넌트(디자인·개발): 없음.
- 텍스트(콘텐츠): 없음. 롯데호텔 "수행 업무" 목록처럼 한 목록에 강조가 몰린 곳은 디자인·개발이 제안한 본문 정리 사항이며, 이번 CSS 변경의 결함은 아니다.

### 스크린샷

- `/workspace/portfolio-qa/r-emphasis/lotte-1440-light-body-strong.png`, `lotte-1440-dark-colored-class-strong.png`, `lotte-390-light-body-strong.png`, `lotte-390-dark-body-strong.png`
- `lotte-1440-light-result-cards.png`, `lotte-390-dark-result-cards.png`, `e4net-1440-light-heading-strong.png`, `glimpse-1440-light-highlight-box.png`
- 줄바꿈: `wrap-390-light-lotte-hotel-renewal-12.png`, `wrap-390-dark-lotte-hotel-renewal-18.png`, `wrap-320-light-lotte-hotel-renewal-7.png`

## 3단계 콘텐츠 대조 (상세 강조 표시 정리, 2026-12-24)

기준: `16a8c27`. 기현님이 승인한 디자인·개발 제안 1~4번을 MDX 강조 표시에만 적용했습니다. 문장, 수치, 기간, 회사명, 기술명은 바꾸지 않았습니다. CSS, 컴포넌트, docs/design은 건드리지 않았습니다.

### 적용 내용

1. 롯데호텔 "수행 업무" 목록(23~111행): 강조 37곳 중 핵심 성과와 이어지는 4곳만 남겼습니다. 남긴 곳은 33행 `TanStack Query`, `데이터 캐싱 시스템`(중복 호출 6회 → 1회), 82행 `프리렌더링 전략`, 83행 `프리렌더링`(처리량 250 → 2,000, 약 8배)입니다. 링크 호버 청크 프리로딩(2초 → 200ms)은 수행 업무 목록에 해당 항목이 없어 남길 대상이 없었습니다. 나머지 강조는 제거했습니다.
2. 롯데호텔 34행 `**Axios** **기반 HTTP 클라이언트**`: 1번에 따라 이 항목의 강조를 모두 제거해 `Axios 기반 HTTP 클라이언트`로 이어진 일반 텍스트가 됐습니다.
3. 롯데호텔 83행: 문장 대부분을 덮던 강조를 줄이고 핵심어 `프리렌더링`에만 남겼습니다. 같은 줄의 `Puppeteer` 강조도 1번에 따라 제거했습니다.
4. 이포넷 9곳, 롯데호텔 11곳의 `<strong className=...>`/`<strong class=...>` 색 클래스 강조를 `**...**`로 바꿨습니다. 색 외의 기능이 있는 className은 없었습니다. 소제목 안의 strong은 소제목 모양을 그대로 따릅니다.

### 강조(strong) 개수

| 파일 | 수정 전 (`**` 굵게 + `<strong>`) | 수정 후 | 렌더링된 HTML `<strong>` 수정 전 → 후 |
|---|---|---|---|
| lotte-hotel-renewal.mdx | 48 + 11 = 59 (수행 업무 목록 37) | 26 + 0 = 26 (수행 업무 목록 4) | 59 → 26 (수행 업무 목록 37 → 4) |
| e4net-homepage-renewal.mdx | 3 + 9 = 12 | 12 + 0 = 12 | 12 → 12 |

### 텍스트 동일성 확인

- 두 파일 모두 수정 전(HEAD `16a8c27`)과 수정 후에서 `**`와 `<strong ...>`/`</strong>` 태그를 제거하고 공백을 정규화한 뒤 비교했습니다. 차이 0건입니다.
- 확인 스크립트가 문구 변경을 잡는지 보려고 단어 하나를 바꾼 대조군을 넣었더니 차이를 검출했습니다.
- `** **`, 빈 `****` 검색 결과 0건입니다.
- 렌더링된 HTML에서 글자로 보이는 `**`는 0건이고, 남은 `<strong>`의 클래스는 모두 `text-foreground font-semibold`입니다.

### 빌드

- `pnpm exec tsc --noEmit` 통과, `pnpm lint` 오류 0건(기존 `<img>` 경고 4건), `GITHUB_ACTIONS=true pnpm build` 통과.
- 롯데호텔 상세 1440/390 스크린샷에서 콘솔 오류와 가로 스크롤은 0건입니다.

### 스크린샷

- `/workspace/shots-emphasis-mdx/lotte-tasks-before-1440.png`, `lotte-tasks-after-1440.png`, `lotte-tasks-before-390.png`, `lotte-tasks-after-390.png`

- 추가 정정: 34행은 사용자 승인 2번에 따라 `**Axios 기반 HTTP 클라이언트**` 하나로 합쳐 굵게를 유지했습니다. 롯데호텔 "수행 업무" 목록의 강조는 5곳, 파일 전체는 27곳입니다. 표시를 걷어 낸 텍스트 차이는 여전히 0건입니다.


### 재검증 (상세 강조 MDX 정리 `b57aaad`, `2b85e49`, 2026-12-24)

- 대상: `pipeline/20261224-detail-emphasis`의 HEAD `2b85e49`(`16a8c27` 위에 `b57aaad`, `2b85e49`). 검사 위치 `/workspace/portfolio-emphasis`, 빌드 결과를 `/portfolio` 경로로 8794 포트에 서빙했다. 비교용 main `96647d7`(8795)은 콘텐츠가 `16a8c27`과 같다(`git diff 96647d7 16a8c27 -- src/content` 없음).
- 변경 범위(`git diff --stat 16a8c27 2b85e49`): 3개 파일. `src/content/projects/e4net-homepage-renewal.mdx`(+9/−9), `src/content/projects/lotte-hotel-renewal.mdx`(+41/−41), `docs/qa-report.md`(+36, 3단계 대조 기록). CSS·컴포넌트 변경 없음.

#### 빌드·타입·린트

| 항목 | 결과 |
| --- | --- |
| `rm -rf .next out && GITHUB_ACTIONS=true pnpm build` | 통과 |
| `npx tsc --noEmit` | 오류 0 |
| `pnpm run lint` | 오류 0, 기존 `<img>` 경고 4건 |
| `npx eslint app/` | 오류 0 |

#### 텍스트 동일성

- 두 MDX에서 `**`, `<strong …>`/`</strong>`, `<b>`/`</b>`만 지우고 `16a8c27`과 줄 단위로 비교했다. 이포넷 74줄, 롯데호텔 336줄 모두 차이 0줄이고, 공백을 정규화한 전체 텍스트도 같다.
- 렌더링된 페이지에서도 `main`과 `.mdx-content`의 textContent가 main 빌드와 같다(롯데호텔 8,680자, 이포넷 1,280자). 수치·회사명·기간·기술명 변경 없음.

#### 강조 개수

| 파일 | `16a8c27` MDX | `2b85e49` MDX | 렌더링 strong `16a8c27` → `2b85e49` |
| --- | --- | --- | --- |
| 롯데호텔 | `**` 48 + `<strong>` 11 = 59 | `**` 27, `<strong>` 0 | 59 → 27 (소제목 안 11 포함) |
| 이포넷 | `**` 3 + `<strong>` 9 = 12 | `**` 12, `<strong>` 0 | 12 → 12 (소제목 안 5 포함) |

- 롯데호텔 "수행 업무" 목록(23~111행): 37 → 5곳. 남은 곳은 `TanStack Query`, `데이터 캐싱 시스템`, `Axios 기반 HTTP 클라이언트`, `프리렌더링 전략`, `프리렌더링`이다.
- 34행: `<strong>Axios 기반 HTTP 클라이언트</strong> 및 인터셉터 시스템 구현`으로 하나의 strong이다. 83행: `Puppeteer 기반 <strong>프리렌더링</strong> 구현을 …`로 핵심어만 강조된다.
- 색 클래스 strong은 두 파일 모두 0곳이다. 렌더링된 strong의 클래스는 모두 `text-foreground font-semibold`다.

#### 모양 통일

- 상세 16개 × 390/1440 × 라이트/다크에서 모은 결과, 본문 strong 43개는 모두 본문색(라이트 `rgb(42, 45, 52)`, 다크 `rgb(241, 242, 245)`), 굵기 600, 형광펜 띠가 있다. 대비는 라이트 11.55, 다크 16.18이다.
- 소제목(h4) 안 strong 16개는 소제목과 같은 본문색·굵기 600이고 띠가 없다.
- 화면 텍스트의 `**`와 리터럴 마크업: 롯데호텔·이포넷 4조건 모두 0건. 다른 상세의 `**`는 코드 예시 안의 주석 구분선(e4-edu-ios)과 `**kwargs`(mr-dog-ms-cat)이며 main에도 같은 수로 있는 기존 내용이다.

#### 전체 매트릭스

- sitemap 17 URL × 390/1440 × 라이트/다크 = 68회, 실패 0. 콘솔 오류·4xx·요청 실패·가로 스크롤·깨진 이미지·화면 밖 요소 0건.
- 내부 링크 52개 모두 200, 프래그먼트 대상 존재, basePath 누락 0.
- 배경: 홈 라이트·OS 다크 `rgb(236, 235, 230)`, 상세 라이트 `rgb(236, 235, 230)`, OS 다크 `rgb(20, 22, 26)`.

#### 발견된 문제

- 레이아웃/컴포넌트(디자인·개발): 없음.
- 텍스트(콘텐츠): 없음.

#### 스크린샷

- `/workspace/portfolio-qa/r-emphasis2/lotte-tasks-1440-light-section.png`, `lotte-tasks-1440-dark.png`, `lotte-tasks-390-light.png`, `lotte-tasks-390-dark.png`
- `lotte-34-83-1440-light.png`, `lotte-34-83-1440-dark.png`, `e4net-1440-light.png`, `e4net-1440-dark.png`

## 2026-12-28 LinkedIn 주소 변경 검증

- 대상: `pipeline/20261228-linkedin-url` `0dbd9e4` (main `7ebcfb9` 기준)
- 변경: `.env` `URL_LINKEDIN`, `app/(main)/page.tsx` Person sameAs, `public/llms.txt`
- 새 주소: https://www.linkedin.com/in/%EA%B8%B0%ED%98%84-%EA%B9%80-584a44228/
- `GITHUB_ACTIONS=true` 빌드: 통과. `out/` 안의 LinkedIn 주소 7곳 모두 새 주소, 기존 주소 0곳.
- 홈 390/1440 × 라이트/다크: 응답 200, 연락처 링크 href 새 주소(target `_blank`, rel `noopener noreferrer`), JSON-LD sameAs 새 주소, 콘솔 에러 0, 가로 스크롤 없음.
- 새 프로필 페이지가 열리는지는 LinkedIn의 자동화 차단 때문에 확인하지 못함.
- 스크린샷: `/workspace/portfolio-qa/r-linkedin/`

## 2026-12-28 롯데호텔 페이지 수·Jenkins 근거, 케이뱅크 교육 기간 정정 검증

- 대상: `pipeline/20261228-lotte-pagecount` (main `c35ee5a` 기준) `e71f748`, `060e64c`
- 롯데호텔: 처리량 문단에 "약 14,000개 페이지를 대상으로", "Jenkins 실행 로그로 확인했습니다", 결과 카드 "(Jenkins 실행 로그 기준)". 기존 "실행 로그는 확인하지 못했습니다", "상세 자료 기재 기준" 0건.
- 롯데 상세 390/1440 × 라이트/다크: 200, 콘솔 에러 0, 가로 스크롤 없음, `#처리량-약-8배` 제목 top 192px.
- 케이뱅크: "2주 예상에서 이틀로" → "일주일 예상에서 이틀로" (시트 12/20 정정 기준). 빌드 결과에 "2주 예상" 0건.
- `GITHUB_ACTIONS=true` 빌드 통과. 스크린샷: `/workspace/portfolio-qa/r-lotte-pages/`
## 2026-12-28 참고 사이트 반영분 콘텐츠 대조 (3단계)

`git diff c35ee5a..HEAD`에서 확인한 16개 파일 중 새로 노출되거나 달라진 문구를 검토했다. 비교 시점은 `1ddf148`이며 근거는 `docs/experience-master.md`의 2026-12-28 14:20 KST 스냅샷이다. 시트 행은 각 탭 첫 열의 번호다. Jenkins 원본 로그는 열람하지 않았고 시트의 사용자 확인 기록을 따랐다.

### 대조 기준과 원문 확인

- 표의 사이트 문구와 판정은 수정 전 기준이다. 시트가 확인한 범위를 넘으면 ‘근거 없음’, 탭에서 안내와 실제 내용이 달라지면 ‘불일치’로 기록했다. 카드와 탭은 따로 세고, 같은 영역에서 같은 사실을 반복하는 본문, 대체 텍스트와 링크는 한 항목으로 묶었다. 한 번의 전후 비교는 단위와 함께 대조했다. 문구가 길면 해당 부분만 발췌했다.
- 파일명은 `src/widgets/home/model/`, `src/widgets/home/ui/`, `src/content/projects/` 아래를 가리킨다. `projects.ts`는 `src/features/project-card/data/projects.ts`다. 카드 순서는 롯데호텔, 케이뱅크, 우리은행이다. 세 회사는 이포넷 소속으로 참여한 고객사다(이포넷_경험정리 7행).
- `company-summary.ts:61~78`과 `project-tabs.ts:152~170`에서 이름, 제목, 기간, 역할을 가져온다. `project-format.ts:7~8, 20~21`에서 기간 구분 기호를 바꾸고 역할을 나눈다. 기간 사이의 기호는 날짜 범위를 나타낸다.
- `project-tabs.ts:48~60, 81~137`은 첫 문제, 해결, 결과에서 단계별 최대 네 줄을 표시한다. 01 롯데호텔 11줄, 03 케이뱅크 5줄, 05 이포넷 10줄은 MDX에서 가져왔다. 마크다운, 목록 번호, JSX 표기를 걷어 낸 뒤 원문과 대조했다. 롯데호텔의 처리량과 케이뱅크의 교육 전후 소요 시간은 해당 탭의 첫 사례에 나오지 않는다.
- `project-tabs.ts:139~149`는 개요, 별도 상세 설명, 주요 성과를 `projects.ts`에서 가져온다. 02 우리은행 5줄, 04 비씨카드 4줄, 06 Pay2.0 4줄, 07 관리자 페이지 3줄이 각각 원문과 같다. 수정 전후 모두 42줄의 수치와 단위가 원문과 일치했다. 이포넷은 예시 코드가 빠져 안내 문장만 남는 문제가 있었다. 나머지 발췌에서는 요약으로 인해 담당 범위나 성과의 의미가 바뀐 부분이 없었다.

### 항목별 대조

| 항목 | 사이트 문구 | 파일:행 | 시트 근거(탭, 행) | 판정 | 조치 |
| --- | --- | --- | --- | --- | --- |
| 카드 1 회사명 | 롯데호텔 | company-summary.ts:67, projects.ts:107 | 롯데호텔_경험정리 6행 | 일치 | 유지 |
| 카드 1 프로젝트명 | 롯데호텔 채널시스템 리뉴얼 | company-summary.ts:72, projects.ts:95 | 롯데호텔_경험정리 6행 | 일치 | 유지 |
| 카드 1 기간 | 2024.04 – 2025.05 | company-summary.ts:73, projects.ts:100 | 롯데호텔_경험정리 6행 | 일치 | 2024.04.08부터 2025.05.13까지 월 단위로 표시 |
| 카드 1 역할 | 프론트엔드 공통 담당 | company-summary.ts:74, projects.ts:101 | 롯데호텔_경험정리 6행 | 일치 | 유지 |
| 카드 1 전환 시간 | 화면 전환 시간 2s → 200ms | company-summary.ts:45 | 롯데호텔_경험정리 8행, 경험 리스트업 22행 | 일치 | projects.ts:110과 동일한 전후 값 |
| 카드 1 시간당 처리량 | 시간당 처리량 250 → 2,000페이지 | company-summary.ts:46 | 롯데호텔_경험정리 12행, 경험 리스트업 21행 | 일치 | projects.ts:109와 동일 |
| 카드 1 처리량 배수 | 약 8배 | company-summary.ts:46 | 롯데호텔_경험정리 12행 | 일치 | 2,000 ÷ 250 = 8 |
| 카드 2 회사명 | 케이뱅크 | company-summary.ts:67, projects.ts:43 | 케이뱅크_경험정리 2행 | 일치 | 유지 |
| 카드 2 프로젝트명 | 케이뱅크 서비스 관리자 포털 구축 | company-summary.ts:72, projects.ts:32 | 케이뱅크_경험정리 2행 | 일치 | 유지 |
| 카드 2 기간 | 2025.12 – 2026.05 | company-summary.ts:73, projects.ts:37 | 케이뱅크_경험정리 2행 | 일치 | 유지 |
| 카드 2 역할 | 프론트엔드 공통 담당 | company-summary.ts:74, projects.ts:38 | 케이뱅크_경험정리 2행 | 일치 | 유지 |
| 카드 2 교육 대상 | 운영 개발자 교육 전후 소요 시간 | company-summary.ts:51 | 케이뱅크_경험정리 11행 | 일치 | 유지 |
| 카드 2 예상과 실제 | 예상 일주일 → 이틀 | company-summary.ts:51 | 케이뱅크_경험정리 11행 | 일치 | 12월 20일 정정 반영. 교육 전 수치는 예상치 |
| 카드 3 회사명 | 우리은행 | company-summary.ts:67, projects.ts:19 | 우리은행_경험정리 2행 | 일치 | 유지 |
| 카드 3 프로젝트명 | 우리은행 삼성월렛머니 고도화 | company-summary.ts:72, projects.ts:10 | 우리은행_경험정리 2행 | 일치 | 유지 |
| 카드 3 기간 | 2026.06 – 2026.12 | company-summary.ts:73, projects.ts:15 | 우리은행_경험정리 2행 | 일치 | 12월 철수 확인. 일자는 생략 |
| 카드 3 역할 | `계정계 연동 개발 · 모바일 웹뷰 기능 개발` | company-summary.ts:74, projects.ts:16, CompanySummarySection.tsx:49 | 우리은행_경험정리 2, 3, 6행 | 일치 | 두 역할을 쉼표로 구분 |
| 카드 3 연동 대상 | 텐페이 해외 QR 결제 연동 | company-summary.ts:56 | 우리은행_경험정리 2, 3행 | 일치 | projects.ts:21과 동일 |
| 카드 3 담당 범위 | C 계정계 프로그램 개발, 오픈 후 안정화 | company-summary.ts:56 | 우리은행_경험정리 3, 5행 | 일치 | 연동 오픈에 한정. 웹뷰 오픈 주장은 없음 |
| 탭 01 회사명 | 롯데호텔 | project-tabs.ts:159, projects.ts:107 | 롯데호텔_경험정리 6행 | 일치 | 유지 |
| 탭 01 프로젝트명 | 롯데호텔 채널시스템 리뉴얼 | project-tabs.ts:163, projects.ts:95 | 롯데호텔_경험정리 6행 | 일치 | 유지 |
| 탭 01 기간 | 2024.04 – 2025.05 | project-tabs.ts:164, projects.ts:100 | 롯데호텔_경험정리 6행 | 일치 | 2024.04.08부터 2025.05.13까지 월 단위로 표시 |
| 탭 01 역할 | 프론트엔드 공통 담당 | project-tabs.ts:165, projects.ts:101 | 롯데호텔_경험정리 6행 | 일치 | 유지 |
| 탭 01 문제 | 초기 화면의 렌더링 시간을 줄일 필요 | lotte-hotel-renewal.mdx:117 | 롯데호텔_경험정리 9행, 3C 4P 23행 | 일치 | 유지 |
| 탭 01 문제 | 라우트 이동 시 대상 페이지 청크 | lotte-hotel-renewal.mdx:118 | 롯데호텔_경험정리 8행 | 일치 | 유지 |
| 탭 01 문제 | 배포 후 구버전 캐시와 청크 로드 실패 | lotte-hotel-renewal.mdx:119 | 롯데호텔_경험정리 10행 | 일치 | 유지 |
| 탭 01 해결 | 라우트 설정과 페이지 로딩 | lotte-hotel-renewal.mdx:122 | 롯데호텔_경험정리 7, 8행 | 일치 | 유지 |
| 탭 01 설계 | IA 기반 라우트 구조 설계 및 RouteObject 선언적 관리 | lotte-hotel-renewal.mdx:124 | 롯데호텔_경험정리 7행 | 일치 | 유지 |
| 탭 01 영역 | 체인, 글로벌, 아라이 | lotte-hotel-renewal.mdx:125 | 롯데호텔_경험정리 7행 | 일치 | 유지 |
| 탭 01 이전 방식 | Route 대신 | lotte-hotel-renewal.mdx:126 | 롯데호텔_경험정리 7행 | 근거 없음 | MDX의 `<Route />`가 탭에 Route로 표시됨. 이전 방식은 시트에 없어 비교 삭제 |
| 탭 01 구현 | `RouteObject[]`를 도입해 라우트 설정과 View를 분리 | lotte-hotel-renewal.mdx:126 | 롯데호텔_경험정리 7행 | 일치 | `RouteObject[]`로 라우트 설정과 View를 분리했습니다. |
| 탭 01 성과 범위 | 독립적인 라우트 관리 환경을 구축 | lotte-hotel-renewal.mdx:126 | 롯데호텔_경험정리 7행 | 근거 없음 | 시트는 설정과 View 분리까지 확인. 독립성 표현 삭제 |
| 탭 01 최적화 | 초기 렌더링 최적화 / 코드 스플리팅과 terser 압축 | lotte-hotel-renewal.mdx:150, 151 | 롯데호텔_경험정리 9행 | 일치 | 유지 |
| 탭 01 인프라 협의 | 인프라팀과 CloudFront 캐싱 정책을 협의 | lotte-hotel-renewal.mdx:151 | 롯데호텔_경험정리 9행 | 일치 | 유지 |
| 탭 01 측정 한계 | FCP 수치는 측정 조건 확인 전까지 표기를 보류 | lotte-hotel-renewal.mdx:151 | 롯데호텔_경험정리 9, 30행 | 일치 | 서로 다른 기록의 수치를 채택하지 않음 |
| 탭 01 전환 방식 | 링크 호버 시 대상 페이지 청크를 미리 불러오는 프리로딩 | lotte-hotel-renewal.mdx:153, 154 | 롯데호텔_경험정리 8행 | 일치 | 유지 |
| 탭 01 전환 시간 | 프리로딩을 적용한 화면의 전환 시간이 2초에서 200ms로 | lotte-hotel-renewal.mdx:154 | 롯데호텔_경험정리 8행, 3C 4P 47행 | 일치 | 적용 화면에 한정 |
| 탭 01 측정 환경 | 브라우저 개발자 도구 네트워크 탭 | lotte-hotel-renewal.mdx:154 | 롯데호텔_경험정리 8행 | 일치 | 유지 |
| 탭 02 회사명 | 우리은행 | project-tabs.ts:159, projects.ts:19 | 우리은행_경험정리 2행 | 일치 | 유지 |
| 탭 02 프로젝트명 | 우리은행 삼성월렛머니 고도화 | project-tabs.ts:163, projects.ts:10 | 우리은행_경험정리 2행 | 일치 | 유지 |
| 탭 02 기간 | 2026.06 – 2026.12 | project-tabs.ts:164, projects.ts:15 | 우리은행_경험정리 2행 | 일치 | 12월 철수 확인. 일자는 생략 |
| 탭 02 역할 | `계정계 연동 개발 · 모바일 웹뷰 기능 개발` | project-tabs.ts:165, projects.ts:16, ProjectTabs.tsx:89 | 우리은행_경험정리 2, 3, 6행 | 일치 | 두 역할을 쉼표로 구분 |
| 탭 02 결제 연동 | 텐페이 해외 QR 결제 연동의 C 계정계 프로그램 개발 | projects.ts:12, 14, 21 | 우리은행_경험정리 2, 3행 | 일치 | 개요, 담당 업무, 주요 성과에서 같은 범위 |
| 탭 02 안정화 | 오픈 후 안정화 | projects.ts:12, 14, 21 | 우리은행_경험정리 3, 5행 | 일치 | 유지 |
| 탭 02 오픈일 | 2026.10.26 오픈 | projects.ts:21 | 우리은행_경험정리 2, 3행 | 일치 | 텐페이 연동 날짜 |
| 탭 02 통역 | 국내 팀과 텐페이 간 기술 질의응답을 한영 양방향으로 통역 | projects.ts:22 | 우리은행_경험정리 4행 | 일치 | 유지 |
| 탭 02 웹뷰 개발 | 모바일 웹뷰 리뉴얼에서 카드번호 조회와 FAQ를 개발 | projects.ts:12, 14, 23 | 우리은행_경험정리 6, 8, 11행 | 일치 | 유지 |
| 탭 02 웹뷰 상태 | 웹뷰는 오픈하지 않고 철수했습니다. | projects.ts:12, 14, 23 | 우리은행_경험정리 2행 | 일치 | 유지 |
| 탭 03 회사명 | 케이뱅크 | project-tabs.ts:159, projects.ts:43 | 케이뱅크_경험정리 2행 | 일치 | 유지 |
| 탭 03 프로젝트명 | 케이뱅크 서비스 관리자 포털 구축 | project-tabs.ts:163, projects.ts:32 | 케이뱅크_경험정리 2행 | 일치 | 유지 |
| 탭 03 기간 | 2025.12 – 2026.05 | project-tabs.ts:164, projects.ts:37 | 케이뱅크_경험정리 2행 | 일치 | 유지 |
| 탭 03 역할 | 프론트엔드 공통 담당 | project-tabs.ts:165, projects.ts:38 | 케이뱅크_경험정리 2행 | 일치 | 유지 |
| 탭 03 문제 | 여러 업무 도메인을 하나의 관리자 포털로 통합하면서 여러 팀이 업무별 앱을 병렬로 개발 | kbank-admin-portal.mdx:65 | 케이뱅크_경험정리 3, 4행 | 일치 | 유지 |
| 탭 03 이전 경험 | 이전 롯데호텔 프로젝트에서는 FSD로 파일 탐색과 재사용은 나아졌지만 | kbank-admin-portal.mdx:65 | 케이뱅크_경험정리 4행, 롯데호텔_경험정리 29행 | 일치 | 유지 |
| 탭 03 이전 제약 | 서비스별 디렉터리가 여러 계층에 반복되고 한 서비스만 바꿔도 앱 전체를 빌드 | kbank-admin-portal.mdx:65 | 롯데호텔_경험정리 5행 | 일치 | 유지 |
| 탭 03 선택 근거 | 케이뱅크 내 참고 프로젝트의 구조를 검토 | kbank-admin-portal.mdx:73 | 케이뱅크_경험정리 3, 26행 | 일치 | 유지 |
| 탭 03 개발 환경 | 기존 CI/CD와 테스트 환경을 활용할 수 있다고 판단 | kbank-admin-portal.mdx:73 | 케이뱅크_경험정리 4행 | 일치 | 선택 당시 판단으로 유지 |
| 탭 03 제안 및 구축 | Turborepo와 Module Federation 기반 구조 | kbank-admin-portal.mdx:73 | 케이뱅크_경험정리 3, 28행 | 일치 | 유지 |
| 탭 03 패키지 관리 | Turborepo와 pnpm으로 업무 앱과 공유 패키지를 관리 | kbank-admin-portal.mdx:75 | 케이뱅크_경험정리 3행 | 일치 | 유지 |
| 탭 03 앱 구조 | apps에는 포털 레이아웃을 담당하는 Host 앱과 업무별 Remote 앱 | kbank-admin-portal.mdx:75 | 케이뱅크_경험정리 3, 28, 30행 | 일치 | 유지 |
| 탭 03 공통 기능 | packages에는 UI, 설정, 유틸리티 등 공통 기능을 역할별로 | kbank-admin-portal.mdx:75 | 케이뱅크_경험정리 3, 26, 30행 | 일치 | 유지 |
| 탭 03 설계 목적 | 단일 프로젝트가 비대해지는 것을 막고 모듈을 병렬로 빌드 | kbank-admin-portal.mdx:75 | 케이뱅크_경험정리 30행 | 일치 | 목적으로만 표기 |
| 탭 03 동작 | Host 앱에서 업무 메뉴를 선택하면 Module Federation으로 해당 Remote 앱을 불러옵니다. | kbank-admin-portal.mdx:83 | 케이뱅크_경험정리 28, 29, 30행 | 일치 | 유지 |
| 탭 03 통합 | 런타임에 하나의 포털 레이아웃 안에서 열립니다. | kbank-admin-portal.mdx:83 | 케이뱅크_경험정리 28행 | 일치 | 유지 |
| 탭 03 결과 | 공통 자원을 공유하며 병렬로 개발하는 구조 | kbank-admin-portal.mdx:93 | 케이뱅크_경험정리 3행 | 일치 | 유지 |
| 탭 03 변경 영향 | 공통 패키지를 바꾸면 이를 참조하는 여러 앱에 영향 | kbank-admin-portal.mdx:93 | 케이뱅크_경험정리 27행 | 일치 | 유지 |
| 탭 03 배포 제약 | 당시 인프라에서는 앱별 독립 배포를 실현하지 못했습니다. | kbank-admin-portal.mdx:93 | 케이뱅크_경험정리 28행 | 일치 | 유지 |
| 탭 03 비교 기준 | 신규 구축이라 비교할 이전 빌드 시간은 없습니다. | kbank-admin-portal.mdx:93 | 케이뱅크_경험정리 3, 30행 | 일치 | 유지 |
| 탭 04 회사명 | 비씨카드 | project-tabs.ts:159, projects.ts:82 | 기타프로젝트_경험정리 9행 | 일치 | 유지 |
| 탭 04 프로젝트명 | 비씨카드 AI 기반 빅데이터플랫폼 고도화 사업 | project-tabs.ts:163, projects.ts:75 | 기타프로젝트_경험정리 9행 | 일치 | 유지 |
| 탭 04 기간 | 2025.09 – 2025.11 | project-tabs.ts:164, projects.ts:78 | 기타프로젝트_경험정리 9행 | 일치 | 유지 |
| 탭 04 역할 | 풀스택 개발 | project-tabs.ts:165, projects.ts:79 | 기타프로젝트_경험정리 9행 | 일치 | 유지 |
| 탭 04 개발 기술 | Java | projects.ts:77 | 기타프로젝트_경험정리 9행 | 일치 | 유지 |
| 탭 04 개발 기술 | Spring Boot | projects.ts:77 | 기타프로젝트_경험정리 9행 | 일치 | 유지 |
| 탭 04 개발 기술 | Thymeleaf | projects.ts:77 | 기타프로젝트_경험정리 9행 | 일치 | 유지 |
| 탭 04 구현 범위 | 데이터 경진대회 REST API와 UI의 CRUD 기능 구현 | projects.ts:77, 84 | 기타프로젝트_경험정리 9행 | 일치 | 유지 |
| 탭 04 개발 방식 | MVC 패턴 | projects.ts:85 | 기타프로젝트_경험정리 9행 | 일치 | 유지 |
| 탭 04 개발 기능 | 경진대회 목록, 상세 페이지, 데이터 파일 제출, 리더보드 | projects.ts:85 | 기타프로젝트_경험정리 9행 | 일치 | 유지 |
| 탭 04 계산식 | RMSE | projects.ts:86 | 기타프로젝트_경험정리 9행 | 일치 | 제공받은 계산식을 코드로 구현 |
| 탭 04 계산식 | MAE | projects.ts:86 | 기타프로젝트_경험정리 9행 | 일치 | 제공받은 계산식을 코드로 구현 |
| 탭 04 계산식 | F1 Score | projects.ts:86 | 기타프로젝트_경험정리 9행 | 일치 | 제공받은 계산식을 코드로 구현 |
| 탭 04 계산식 | AUC | projects.ts:86 | 기타프로젝트_경험정리 9행 | 일치 | 제공받은 계산식을 코드로 구현 |
| 탭 05 회사명 | 이포넷 | project-tabs.ts:159, projects.ts:142 | 이포넷_경험정리 7행 | 일치 | 유지 |
| 탭 05 프로젝트명 | 이포넷 홈페이지 리뉴얼 | project-tabs.ts:163, projects.ts:133 | 이포넷_경험정리 7행 | 일치 | 유지 |
| 탭 05 기간 | 2023.10 – 2023.11 | project-tabs.ts:164, projects.ts:138 | 이포넷_경험정리 2행 | 일치 | 유지 |
| 탭 05 역할 | `프론트엔드 구조·개발 환경 담당` | project-tabs.ts:165, projects.ts:139 | 이포넷_경험정리 2행 | 일치 | 프론트엔드 구조 설계와 개발 환경 구축으로 표기 |
| 탭 05 기존 환경 | 기존 Express.js 환경 | e4net-homepage-renewal.mdx:24, 25 | 이포넷_경험정리 2행 | 일치 | 유지 |
| 탭 05 관리 단위 | 한국어, 영어, 중국어 등 각 언어별 HTML 페이지 | e4net-homepage-renewal.mdx:24, 25, 35, 36 | 이포넷_경험정리 3행 | 일치 | 언어와 HTML을 유지하고 문장 정리 |
| 탭 05 예시 안내 | 아래는 언어별 레이아웃 중복을 나타낸 예시입니다. | e4net-homepage-renewal.mdx:25 | 이포넷_경험정리 3행(중복 구조), 예시 유무는 MDX 대조 | 불일치 | MDX 26~34행의 예시가 탭에서는 생략됨. 안내 문장 삭제 |
| 탭 05 문제 | 공통 UI 수정 위치가 언어별로 나뉘어 있었습니다. | e4net-homepage-renewal.mdx:35, 36 | 이포넷_경험정리 3행 | 일치 | 유지 |
| 탭 05 다국어 처리 | 다국어 리소스 중앙 관리 (i18n) | e4net-homepage-renewal.mdx:40, 41 | 이포넷_경험정리 3행 | 일치 | i18n은 다국어 처리의 약칭으로 사용 |
| 탭 05 공통 화면 | React.js 도입 이후에는 각 언어별 페이지를 물리적으로 분리하지 않고 | e4net-homepage-renewal.mdx:41 | 이포넷_경험정리 2, 3행 | 일치 | 유지 |
| 탭 05 번역 리소스 | Properties 파일 형태로 중앙에서 관리 | e4net-homepage-renewal.mdx:41 | 이포넷_경험정리 3행 | 일치 | 유지 |
| 탭 05 결과 | 공통 UI를 한 곳에서 변경 | e4net-homepage-renewal.mdx:59, 60 | 이포넷_경험정리 3행 | 일치 | 유지 |
| 탭 05 언어 확장 | 기존 HTML을 복제하지 않고 언어별 리소스 파일을 추가 | e4net-homepage-renewal.mdx:62, 63 | 이포넷_경험정리 3행 | 일치 | 번역 시 재배포가 필요 없다는 주장은 없음 |
| 탭 06 탭명 | Pay2.0 | project-tabs.ts:159, projects.ts:178 | Pay2.0_경험정리 2행 | 일치 | 프로젝트명 사용. 회사는 Sect9ine |
| 탭 06 프로젝트명 | Pay2.0 | project-tabs.ts:163, projects.ts:167 | Pay2.0_경험정리 2행 | 일치 | 유지 |
| 탭 06 기간 | 2023.01 – 2023.07 | project-tabs.ts:164, projects.ts:172 | Pay2.0_경험정리 2행 | 일치 | 유지 |
| 탭 06 역할 | `관리자 페이지 · 웹뷰 · MDI` | project-tabs.ts:165, projects.ts:173, ProjectTabs.tsx:89 | Pay2.0_경험정리 2행 | 일치 | 세 항목을 쉼표로 구분 |
| 탭 06 업무 | SPC 관리자 페이지와 웹뷰, MDI 개발에 참여 | projects.ts:169, 171, 180 | Pay2.0_경험정리 2행 | 일치 | SPC는 서비스 맥락으로 사용 |
| 탭 06 관리자 페이지 | Recoil로 MDI를 구현 | projects.ts:171 | Pay2.0_경험정리 2행 | 일치 | 유지 |
| 탭 06 엑셀 변환 | sheet-js | projects.ts:171 | Pay2.0_경험정리 2행 | 일치 | 유지 |
| 탭 06 엑셀 변환 | xlsx-populate | projects.ts:171 | Pay2.0_경험정리 2행 | 일치 | 유지 |
| 탭 06 웹뷰 전환 | Webpack으로 React SPA를 MPA로 | projects.ts:171 | Pay2.0_경험정리 2행 | 일치 | 유지 |
| 탭 06 자원 최적화 | Gulp로 정적 자원을 최적화 | projects.ts:171 | Pay2.0_경험정리 2행 | 일치 | 유지 |
| 탭 06 회고 | 업무 코드와 공통 코드가 흩어져 파일을 찾기 어려웠습니다. | projects.ts:169, 181 | 롯데호텔_경험정리 28행 | 일치 | 유지 |
| 탭 06 후속 선택 | 이후 롯데호텔에서 FSD를 도입 | projects.ts:169, 181 | 롯데호텔_경험정리 28, 29행 | 일치 | Pay2.0에 적용한 기술로 해석하지 않음 |
| 탭 07 프로젝트명 | 관리자 페이지 TypeScript 마이그레이션 | project-tabs.ts:163, projects.ts:276 | 기타프로젝트_경험정리 2행 | 일치 | 탭명도 동일. 개요에서 템플릿 범위 명시 |
| 탭 07 기간 | 2023.10 | project-tabs.ts:164, projects.ts:279 | 기타프로젝트_경험정리 2행 | 일치 | 유지 |
| 탭 07 역할 | 프론트엔드 개발 | project-tabs.ts:165, projects.ts:280 | 기타프로젝트_경험정리 2행 | 일치 | 유지 |
| 탭 07 대상과 기술 | 관리자 페이지 템플릿의 공통 레이아웃과 컴포넌트, 유틸리티를 TypeScript로 | projects.ts:278 | 기타프로젝트_경험정리 2행 | 일치 | 유지 |
| 탭 07 결과 | 불필요한 리렌더링을 줄였습니다. | projects.ts:284 | 기타프로젝트_경험정리 2행 | 일치 | 유지 |
| 탭 07 결과 | 최초 렌더링 속도를 개선했습니다. | projects.ts:285 | 기타프로젝트_경험정리 2행 | 일치 | 수치 추가 없음 |
| 핵심 성과 대상과 방식 | 롯데호텔 프리렌더링 병렬 처리 | key-results.ts:41 | 롯데호텔_경험정리 12행 | 일치 | 유지 |
| 핵심 성과 처리량 | 250 → 2,000 페이지/시간 | key-results.ts:40, 42 | 롯데호텔_경험정리 12행, 경험 리스트업 21행 | 일치 | 유지 |
| 핵심 성과 배수 | 약 8배 | key-results.ts:42 | 롯데호텔_경험정리 12행 | 일치 | 유지 |
| 핵심 성과 대상 | 대상 약 14,000페이지 | key-results.ts:43 | 롯데호텔_경험정리 12행, 3C 4P 33행 | 일치 | 전체 규모의 근삿값 |
| 핵심 성과 측정 근거 | Jenkins 실행 로그 기준 | key-results.ts:43 | 롯데호텔_경험정리 12행 | 일치 | 처리량은 Jenkins 실행 로그 기준으로 범위 명시 |
| 케이뱅크 상세 수행 결과 | 교육받은 운영 개발자가 가이드를 활용해 화면을 추가하고 수정했습니다. | kbank-admin-portal.mdx:207 | 케이뱅크_경험정리 11행 | 일치 | 유지 |
| 케이뱅크 상세 교육 전 예상 | 일주일 예상 | kbank-admin-portal.mdx:207 | 케이뱅크_경험정리 11행 | 일치 | 12월 20일 정정과 일치 |
| 케이뱅크 상세 교육 후 실제 | 이틀 | kbank-admin-portal.mdx:207 | 케이뱅크_경험정리 11행 | 일치 | 카드 2와 동일 |
| 롯데호텔 상세 배수 | 프리렌더링 처리량 / 약 8배 | lotte-hotel-renewal.mdx:220, 225, 226 | 롯데호텔_경험정리 12행 | 일치 | 본문과 결과 카드 동일 |
| 롯데호텔 상세 전체 대상 | 약 14,000개 페이지 | lotte-hotel-renewal.mdx:221 | 롯데호텔_경험정리 12행, 경험 리스트업 21행 | 일치 | 전체 대상과 시간 비교 단위를 분리 |
| 롯데호텔 상세 시간 비교 단위 | 1,000페이지 | lotte-hotel-renewal.mdx:221, 227 | 롯데호텔_경험정리 12행 | 일치 | 본문에서 환산 기준 명시 |
| 롯데호텔 상세 처리 시간 | 약 4시간에서 30분 내외 | lotte-hotel-renewal.mdx:221, 227 | 롯데호텔_경험정리 12행 | 일치 | 1,000 ÷ 250 = 4시간, 1,000 ÷ 2,000 = 0.5시간 |
| 롯데호텔 상세 시간당 처리량 | 시간당 처리량으로는 250페이지에서 2,000페이지 | lotte-hotel-renewal.mdx:221 | 롯데호텔_경험정리 12행 | 일치 | 시간당 처리량을 먼저 제시 |
| 롯데호텔 상세 확인 경로 | Jenkins 실행 로그로 확인했습니다. | lotte-hotel-renewal.mdx:221 | 롯데호텔_경험정리 12행 | 일치 | 12월 28일 확인 대상은 시간당 처리량 |
| 롯데호텔 상세 카드 출처 | 1,000페이지 처리 시간이 약 4시간에서 30분 내외로 단축 (Jenkins 실행 로그 기준) | lotte-hotel-renewal.mdx:227 | 롯데호텔_경험정리 12행 | 근거 없음 | 로그로 직접 확인한 시간당 250페이지에서 2,000페이지로 수정 |

### 고정 문구와 순번 확인

경험을 주장하지 않는 탐색 문구와 순번은 표시 위치와 원문을 확인하고 위 집계에서 제외했다.

- `CompanySummarySection.tsx:22, 31, 35, 39~49, 59`의 ‘회사 프로젝트’, ‘기간’, ‘역할’, ‘프로젝트명 화면’, ‘회사명 사례 보기’는 카드의 제목과 이름을 사용한다. 링크 문구는 `company-summary.ts:78`에서 조합한다.
- `ProjectTabs.tsx:50, 53, 71~73, 108~110, 133~150`의 ‘회사 프로젝트 바로가기’, ‘회사 프로젝트’, ‘사례 보기’, ‘쇼케이스에서 보기’, ‘화면’과 이름을 확인했다. 01~07은 회사 프로젝트 표시 순서다. 01~03은 ‘문제, 해결, 결과’ 또는 ‘개요, 담당 업무, 주요 성과’의 순서이며 04와 07 탭은 ‘개요, 주요 성과’ 두 단계다. `project-tabs.ts:132~134, 141~147, 169`에서 이름을 정한다.
- `src/shared/ui/mdx-components/index.tsx:23~30, 74~85`는 기존 제목에 01 ‘문제 상황’, 02 ‘해결 방법/해결 방안/해결방안’, 03 ‘성과 및 결과/성과 및 기대 효과/성과 및 기대효과’를 대응시킨다. 제목과 수치 본문은 그대로다.
- `ProjectShowcaseStage.tsx:377`은 ‘자세히 보기’만 추가했다. `ProjectTabsSection.tsx`, `LayeredHero.tsx`, 캔버스, 홈 진입점과 CSS 변경에는 다른 표시 문구가 없다.

### 판정 요약

- 총 128개 항목 중 일치 124개, 불일치 1개, 근거 없음 3개다. 수정 후 미해결 항목은 없다.
- 이포넷 탭에서 보이지 않는 예시를 가리키던 안내를 삭제했다. 롯데호텔은 이전 라우트 구현과 독립성 표현을 빼고 확인된 설정과 View 분리만 남겼다. Jenkins 로그 근거는 시간당 처리량에 붙이고 1,000페이지 소요 시간은 환산값으로 구분했다.
- 카드와 탭의 역할 구분은 쉼표로 바꾸고 이포넷 역할은 구조 설계와 환경 구축으로 풀었다. 기존 카드의 수치 화살표만 유지했다. 회사명, 기간, 성과 값은 변경하지 않았다.
- 카드 3장과 탭 7개를 React로 정적 렌더링해 단계별 본문과 역할 표기를 다시 확인했다. TypeScript 검사, 변경한 TS와 TSX 파일의 ESLint 검사, `git diff --check`를 통과했다.

### 경험 정리 봇 검토 후 조정 (2026-12-28)

- 이포넷 상세 MDX의 "아래는 언어별 레이아웃 중복을 나타낸 예시입니다" 문장은 되돌렸다. 상세 페이지에는 바로 아래에 예시 코드 블록이 있어 문장이 맞다. 탭에서 코드 블록 없이 이 문장만 보이는 문제는 탭 추출 쪽에서 처리할 사항으로 디자인·개발 봇에 넘긴다.
- `projects.ts`의 이포넷 역할 표기("프론트엔드 구조·개발 환경 담당") 변경은 이번 범위 밖이라 되돌렸다. 화면의 역할 연결 기호를 쉼표로 바꾼 수정은 유지했다.
- 롯데호텔 라우트 문장은 시트(롯데호텔_경험정리 7행)에 근거가 없는 "독립적인 라우트 관리 환경을 구축"만 빼고, "`<Route />` 대신 `RouteObject[]`를 도입해 라우트 설정과 View를 분리했습니다"로 남겼다.
- 롯데호텔 처리량 문단과 결과 카드는 Jenkins 실행 로그로 확인한 값(시간당 250페이지에서 2,000페이지)과 1,000페이지 기준 환산 시간을 구분한 Codex 수정안을 유지했다.


## 2026-12-28 4단계 QA: 참고 사이트 반영분 (`pipeline/20261228-reference-features`, `90510bd` 기준)

- 빌드: `GITHUB_ACTIONS=true pnpm build` 통과 (정적 23개). `out/`을 `/portfolio` 경로로 정적 서빙해 점검.
- 전체 매트릭스: sitemap 17페이지 × 390/1440 × 라이트/다크 = 68회. 전부 200, 콘솔 에러 0, 실패 요청 0, 가로 스크롤 0, 깨진 이미지 0. 내부 링크 41개 모두 200, 앵커 일치.
  - 390 홈에서 탭 04~07 버튼이 화면 밖으로 잡히는 것은 탭 목록 자체의 가로 스크롤(`overflow-x: auto`)이라 페이지 가로 스크롤은 없음. 03 탭이 잘려 보여 넘겨 볼 수 있다는 단서가 있음.
- 회사 프로젝트 요약 카드 위치 (문서 기준 top): 1440은 섹션 1,440px, 제목 1,520px, 첫 카드 1,595px. 900px 한 번 스크롤하면 제목이 화면 위 621px, 카드 윗부분이 696px부터 보임. 390은 제목 1,148px, 첫 카드 1,210px (변경 전과 같음). reduced-motion 1440은 제목 980px.
  - 카드 3장 문구: 롯데 "2s → 200ms", "250 → 2,000페이지 (약 8배)", 케이뱅크 "예상 일주일 → 이틀", 우리은행 수치 없음. 시트와 일치.
- 탭 01~07: 7개 모두 선택 시 패널 전환, 열린 단계 1개, 빈 단계 0, "예시입니다" 문장 0, 링크(사례 보기, 쇼케이스 앵커) 정상. 방향키 → 로 다음 탭 선택, 단계 펼침 aria-expanded 전환 정상.
- 링 카드 "자세히 보기": 1440에서 기본 opacity 0, hover 1, 키보드 focus 1. 390(터치)에서는 링 자체가 보이지 않음(기존 모바일 레이아웃).
- 히어로 포인터 기울임 조건(`hover: hover`, `pointer: fine`, reduced-motion 아님): 1440 마우스 true, 390 터치 false, reduced-motion false.
- 상세 01/02/03 번호: 롯데·케이뱅크·이포넷·포트폴리오 파이프라인에 표시, 제목 id(앵커)는 번호 없이 유지. 포트폴리오 파이프라인은 두 번째 묶음이 "문제 상황" 제목 없이 02, 03부터 시작함(MDX 구조 그대로, 결함 아님).
- 홈은 라이트 고정이라 다크 설정에서도 라이트로 표시됨(기존 결정).
- 스크린샷: `/workspace/portfolio-qa/r-ref-features/` (summary-onescroll-*, summary-cards-*, tabs-*, ring-1440-*, detail-steps-1440-light.png)
- 결과: 수정 필요 항목 없음.

## 3단계 재대조: 주요 프로젝트 바로가기 5탭 (2026-12-28, ee8a3d6, c3cba77 기준)

- 두 커밋은 텍스트를 새로 쓰지 않았습니다. `src/content` 변경은 없고, 탭 문구는 기존 MDX와 `projects.ts` 필드에서 가져옵니다.
- 시트 대조 결과는 다음과 같습니다.

| 탭 | 항목 | 사이트 | 시트(experience-master.md) | 결과 |
| --- | --- | --- | --- | --- |
| 03 관리자 페이지 TypeScript 마이그레이션 | 기간, 회사, 역할 | 2023.10, 이포넷, 프론트엔드 개발 | 2023.10, 이포넷(2026.12.01 확인), 프론트엔드 개발 | 일치 |
| 03 | 주요 성과 | 불필요한 리렌더링 감소, 최초 렌더링 속도 개선 | 2026.12.02 사용자 확인 동일 | 일치 |
| 04 실시간 경매 시스템 | 기간, 이용자 | 2026.07 - 2026.08, 약 150명 | 2026.07~08, 약 150명(2026.12.20 정정) | 일치 |
| 05 glimpse-of-epiphany | 기간, 이용자 | 2026.08, 약 150명 | 2026.08, 약 150명 | 일치 |
| 01 롯데호텔, 02 케이뱅크 | 문제/해결/결과 | 변경 없음(df197c2 대조 결과 유지) | - | 일치 |

- 확인 필요 1건: c3cba77에서 05 탭의 "담당 업무"(detail)가 빠지면서 "Figma MCP로 기본 틀을 잡은 뒤"라는 정보가 탭에서 사라졌습니다. 개요(description)에는 이 내용이 없습니다. 오류는 아니며, 남길지는 사용자 판단에 맡깁니다.

## 2026-12-28 4단계 재검증: 주요 프로젝트 바로가기 5탭 (`259cbc2` 기준)

- 빌드 통과. 68회 매트릭스(17페이지 × 390/1440 × 라이트/다크): 전부 200, 콘솔 에러 0, 실패 요청 0, 가로 스크롤 0, 깨진 이미지 0. 내부 링크 41개 정상.
  - 390 홈 탭 03~05가 화면 밖으로 잡히는 것은 탭 목록의 가로 스크롤(`overflow-x: auto`)이며 페이지 가로 스크롤은 없음.
- 회사 프로젝트 요약 카드(`#company-projects`) 없음 확인. 섹션 순서는 about, project-tabs, summary, projects, skills, timeline.
- "주요 프로젝트 바로가기" 위치: 1440 제목 1,520px, 탭 목록 1,595px. 390 제목 1,148px, 탭 목록 1,210px.
- 탭 5개: 01 롯데호텔, 02 케이뱅크(문제/해결/결과), 03 관리자 페이지 TypeScript 마이그레이션, 04 실시간 경매 시스템, 05 glimpse-of-epiphany(개요/주요 성과). 빈 단계 0. 상세 링크와 쇼케이스 앵커 5개 모두 대상 id 존재, 쇼케이스 링크 클릭 시 대상이 화면 위 192px에 위치.
- 스크린샷: `/workspace/portfolio-qa/r-ref-features/r2/`
- 결과: 수정 필요 항목 없음.

## 3단계 대조: 인트로 문구 intro-copy.ts (2026-12-29, 5db02f9 기준)

- `intro-copy.ts`는 경험 정리 봇이 방에 올린 초안과 글자 단위로 같습니다. 문구는 사용자 확정 전입니다.

| 항목 | 사이트 | 근거 | 결과 |
| --- | --- | --- | --- |
| 소개 문구 | 여러 업무 화면이 함께 쓰는 / 공통 기반을 만드는 프론트엔드 개발자 김기현입니다 | 기존 히어로 문장(여러 업무 화면이 함께 쓰는 컴포넌트와 라우팅을 개발) | 일치 |
| 역량 1 | Turborepo와 Module Federation으로 관리자 포털 구성 | 케이뱅크_경험정리 2, 26~28행 | 일치 |
| 역량 2 | 탭을 전환해도 입력값과 조회 상태 유지 | 케이뱅크_경험정리 7~9, 29행 | 일치 |
| 역량 3 | Figma 토큰을 MUI 테마에 적용하고 Storybook 가이드 제공 | 케이뱅크_경험정리 10, 31행 | 일치 |
| 역량 4 | 화면 전환 2초에서 200ms, 프리렌더링 처리량 약 8배 | 경험 리스트업 F21, 22행, 롯데호텔_경험정리 D13 | 일치 |
| 스택 10개 | React, TypeScript, Next.js, TanStack Query, Zustand, MUI, Vite, Turborepo, Module Federation, Storybook | projects.ts 태그에 모두 존재 | 일치 |

- glimpse-of-epiphany "담당 업무" 복원(fa41475)은 기존 projects.ts detail을 그대로 쓰므로 이전 대조 결과(일치)를 유지합니다.

## 3단계 대조: 인트로 문구 변경 (2026-12-29, 54cd483 기준)

| 항목 | 사이트 | 근거 | 결과 |
| --- | --- | --- | --- |
| 인트로 문장 | Developer who builds / better experiences | 사용자 제안 및 승인(2026-12-29 01:27~01:28, 포트폴리오 파이프라인 방) | 일치 |
| 핵심 역량 4개 | 제거 | 사용자 요청(2026-12-29 01:26) | 반영 |
| 스택 10개 | 변경 없음 | projects.ts 태그 | 일치 |

- `intro-copy.ts` 머리 주석의 "사용자 확인 전"을 확정 표기로 고쳤습니다(주석만 수정).

## 2026-12-29 4단계 재검증: 섹션 순서, glimpse 담당 업무, 인트로 (`066be76` 기준)

- 빌드: `GITHUB_ACTIONS=true pnpm build` 통과. `out`을 `/portfolio` 경로로 정적 서빙해 확인했다.
- 전체 매트릭스: sitemap 17개 URL을 390/1440 × 라이트/다크로 68회 방문했다. 모두 200이고 콘솔 에러 0, 실패 요청 0, 깨진 이미지 0, 가로 스크롤 0이다. 내부 링크 41개와 앵커는 모두 정상이다. 390 홈에서 03~05 탭 버튼이 화면 밖으로 잡히는 것은 탭 목록 자체의 가로 스크롤(의도된 동작)이고 페이지 가로 스크롤은 없다.
- 섹션 순서: about(히어로), summary(Key Performances), project-tabs(주요 프로젝트), projects, skills, timeline, contact. 사용자가 요청한 순서와 같다.
- 인트로(1440, 390, 라이트, 다크 모두 확인):
  - 문구는 "Developer who builds" / "better experiences"이고 `lang="en"`이 붙어 있다.
  - 표시 시간은 실측 약 2.0~2.2초(나타남 후 2.2초 안에 사라짐).
  - 표시 중 휠과 PageDown 스크롤이 막히고(scrollY 0 유지), Skip 버튼에 포커스가 간다. Skip 클릭과 Esc 모두 약 0.25초 안에 닫힌다.
  - 같은 탭에서 새로고침하면 다시 나오지 않는다. sessionStorage 기준이라 새 탭에서는 다시 나온다.
  - 모션 줄이기 설정에서는 나오지 않는다. JS를 끄면 인트로 없이 이름과 스택 배지가 그대로 보인다.
  - 인트로 뒤 핵심 역량 카드 4개는 없다. 스택 배지 10개는 첫 화면에 보이고 이름, 메뉴와 겹치지 않는다.
- 스크린샷: `/workspace/portfolio-qa/r-ref-features/r4/` (hero-*, intro-*).
- 판정: 수정 요청 없음.

## 2026-12-29 4단계 재검증: 히어로 스택 배지 제거 (`0d23d3c` 기준)

- 빌드 통과. 68회 매트릭스(390/1440 × 라이트/다크, 17페이지)는 모두 200이고 콘솔 에러, 실패 요청, 깨진 이미지, 가로 스크롤 0건이다. 내부 링크 41개 정상. 390 홈 탭 목록의 자체 가로 스크롤은 이전과 같은 의도된 동작이다.
- 히어로: 인트로는 네 조합 모두 정상 표시 후 사라지고, 이후 스택 배지 요소는 없다. 이름, 소개, 버튼, 메뉴가 화면에서 겹치지 않고, 인트로 종료 뒤 스크롤 잠금도 풀린다.
- 스크린샷: `/workspace/portfolio-qa/r-ref-features/r5/hero-*`.
- 판정: 수정 요청 없음.

## 2026-12-29 4단계 재검증: 3D 쌓임 인트로, 섹션 제목 등장 (`f6c868f` 기준)

- 빌드 통과. 68회 매트릭스(390/1440 × 라이트/다크, 17페이지) 모두 200, 콘솔 에러, 실패 요청, 깨진 이미지, 가로 스크롤 0건. 내부 링크 41개 정상.
- 인트로 순서(1440, WebGL 소프트웨어 렌더링): waiting → stacking → sentence → moving → done 순으로 진행했고, 끝나면 이름(h1 opacity 1), 3D 캔버스, 스크롤 잠금 해제를 확인했다. 390은 텍스트 모드로 두 줄이 차례로 나타난다.
- Skip 클릭과 Esc: 네 조합 모두 0.3~0.55초 안에 종료, 표시 중 스크롤 0 유지, 종료 후 잠금 해제.
- 같은 탭 새로고침 시 미표시, 모션 줄이기 시 미표시(제목도 숨김 없음), JS 꺼짐 시 이름과 섹션 제목 모두 보임.
- 섹션 제목 4개: 휠로 끝까지 내리면 모두 shown, opacity 1.
- 관찰(소프트웨어 렌더링 환경 한정, 실제 GPU에서 확인 필요):
  - 1440에서 캔버스 준비를 기다리는 빈 화면이 약 2초 있었고, 전체가 약 5.5~6.3초 걸렸다.
  - 1440에서 "better experiences"는 최대 opacity 약 0.68까지 오른 뒤 사라져, 녹화 프레임에서 거의 보이지 않았다.
- 관찰(환경 무관): 첫 방문 시 인트로가 붙기 전 약 0.2초 동안 히어로(이름, 판)가 먼저 보였다가 가려진다. 서버 HTML이 먼저 그려지기 때문이다.
- 스크린샷과 영상: `/workspace/portfolio-qa/r-ref-features/r6/`.

## 2026-12-29 4단계 재검증: 인트로 깜빡임, 문구 불투명도 수정 (`f943387` 기준)

- 빌드 통과. 68회 매트릭스(390/1440 × 라이트/다크, 17페이지) 모두 200, 콘솔 에러, 실패 요청, 깨진 이미지, 가로 스크롤 0건. 내부 링크 41개 정상. `data-intro` 스크립트가 상세 페이지에 영향을 주지 않았다.
- 첫 화면 깜빡임: 해결. 1440과 390 녹화 첫 1.2~1.6초에 이름, 소개, 판이 보이지 않고 배경, 메뉴, 로딩 막대만 보인다.
- "better experiences": 해결. 1440에서 불투명도 0.99까지 올라가고, 1440과 390 녹화 프레임 모두 두 줄이 함께 보인다.
- Skip과 Esc는 네 조합 모두 0.3~0.8초 안에 끝나고 잠금이 풀린다. 같은 탭 재방문, 모션 줄이기, JS 꺼짐 동작은 이전과 같다.
- 남은 관찰(소프트웨어 렌더링 환경): 1440에서 판이 쌓이기 전 약 2초 대기와 쌓임 초반 왼쪽 위의 흐린 판 조각이 보인다. 실제 GPU 브라우저에서 확인이 필요하다.
- 증거: `/workspace/portfolio-qa/r-ref-features/r7/`.
- 판정: 수정 요청 없음.

## 2026-12-29 4단계 확인: iOS 모바일 판 채움 수정 (`f28e74f` 기준)

- 변경은 `.lh-plates span` 그라데이션의 `color-mix` 2개를 같은 색의 rgba(#2f5bff 30%, #f6f5f1 78%)로 바꾼 것뿐이다. 토큰 값과 일치한다.
- 빌드 통과. Chrome 390 라이트/다크에서 계산된 배경이 의도한 그라데이션이고, 화면은 수정 전과 같다. 콘솔 에러 0, 가로 스크롤 없음.
- Safari 엔진이 없어 iOS 재현은 하지 못했다. 배포 후 iPhone에서 확인이 필요하다.

## 2027-01-01 4단계 확인: 기술 칩 커서 (`d1ab344` 기준)

- 변경은 `ToolkitBento.tsx` 필터 버튼 클래스에 `cursor-pointer`를 추가한 1줄이다.
- 빌드 통과. 1440 라이트/다크에서 기술 섹션 버튼 25개가 모두 `cursor: pointer`이고, 칩 선택 뒤 나타나는 "선택 해제" 버튼도 pointer다. 연결 프로젝트가 없는 점선 항목은 버튼이 아니라 기본 커서이며, 의도한 동작이다. 콘솔 에러 0.

## 2027-01-01 프로젝트 필터 재검증 (53f78dd)

- 대상: `pipeline/20270101-project-filter`. 처음에는 `53f78dd`를 검사했고, 검사 도중 개발 커밋 `073d9eb`(필터 가운데 정렬, 바운스 완화 back.out 1.85→1.257 등, 호버 광택 opacity 1→0.3)가 올라와 최종 판정은 `073d9eb` 빌드 기준이다. 아래 결과는 모두 `073d9eb`를 다시 빌드해 확인한 것이다.
- 빌드 통과, `tsc --noEmit` 오류 0, lint 오류 0(기존 경고 4).
- 홈은 `html:has(.theme-main)` 규칙으로 OS 다크 모드와 무관하게 밝은 팔레트로 고정되어 있다. 라이트/다크 컨텍스트를 모두 돌렸고, 프로젝트 섹션 화면은 두 경우가 같다. 상세 페이지는 다크로 표시된다.
- 증거: `/workspace/portfolio-qa/r10-filter/v73/` (53f78dd 검사 결과는 `/workspace/portfolio-qa/r10-filter/`에 있음).

### 결과

| 항목 | 결과 | 내용 |
|---|---|---|
| 1. 68회 매트릭스 | PASS | 17페이지 × 390/1440 × 라이트/다크 모두 200. 콘솔 에러 0, 가로 스크롤 0. 내부 링크 41개 정상. 390 홈의 "주요 프로젝트 바로가기" 03~05 넘침은 기존에 알려진 예외. 우리은행 상세 다크 1440에서 RSC prefetch `index.txt` 요청이 `ERR_ABORTED`로 1회 기록됐으나, 같은 페이지를 3회 다시 열었을 때는 재현되지 않았다. |
| 2-1. 탭 구성 | PASS | 기본 Work 7개. Side Projects 3개(포트폴리오 파이프라인, 실시간 경매 시스템, glimpse-of-epiphany), Training 6개(E4 실습 AOS/IOS/web, Game Matching Site, Ho Eat, Mr.강 & Ms.고), All 16개. projects.ts의 kind 값과 일치. 1440/390, 라이트/다크 모두 같다. |
| 2-2. 주소 쿼리 | PASS | `?projects=work/side/training/all`은 해당 탭을 연다. `foo`, `SIDE`, 빈 값은 Work로 돌아간다. 탭을 누르면 주소가 바뀌고, Work에서는 쿼리가 지워진다. |
| 2-3. 접근성·키보드 | PASS | 묶음은 `role="group"`, 버튼은 `aria-pressed`로 상태를 표시한다(탭 역할이 아니라 토글 버튼 방식). Tab/Shift+Tab으로 이동, 방향키·Home·End로 이동과 선택, Enter·Space로 선택된다. 포커스 테두리 표시, cursor: pointer. |
| 2-4. 빠른 연속 클릭 | FAIL | 1440 링(인트로) 화면에서 탭을 빠르게 누르면 카드가 투명하거나 반투명한 상태로 멈춘다. 6초가 지나도 그대로다. 라이트/다크 모두 재현. 390에서 카드 화면의 활성 카드도 불투명도 0.53~0.78로 멈춘다. 1440 확대 화면은 정상. |
| 2-5. 전환 시간 | FAIL | 한 번씩 누를 때 390은 0.46~0.73초. 1440은 0.75~1.16초이고, 링 화면에서 Side→Work 1.06초, Work→Training 1.13초, Training→Work 1.15~1.16초로 0.9초를 넘는다. 빠지거나 들어올 카드가 없는 단계는 건너뛴다(Training→All은 교체가 43~100ms에 일어남). |
| 2-6. 가운데 정렬 탭 겹침 | FAIL | 1440 링 화면에서 가운데로 옮긴 탭 묶음이 링 카드 위에 겹친다. Work에서는 비씨카드·Pay2.0 카드, All에서는 실시간 경매 시스템 카드 등이 탭에 가려진다. 확대 화면에서는 이전 프로젝트 카드가 위로 빠지면서 탭과 개수 문구 뒤로 지나간다. 390은 겹침 없음(모션 줄이기에서는 탭이 두 줄로 접히지만 겹치지 않음). |
| 3. 호버(1440) | PASS | 링 카드: 커서 쪽 모서리에서 rotate 약 6.3~6.8°, scale 1.08, z-index 20, 테두리 rgb(169,185,255), 그림자 생김, 위아래 약 4.5px 떠오름. 확대 카드: 약 5.2°, scale 1.025, z-index 22, 테두리·그림자 강조. 마우스가 떠나면 0.6초 안에 원래 상태로 돌아온다. 글자 잘림 없음. 광택 opacity는 0.3(이전 1). 390 터치(hasTouch, isMobile)에서는 탭 뒤에도 기울기·그림자·떠오름이 남지 않는다. |
| 4. 모션 줄이기 | PASS | 누른 뒤 60ms 시점에 이미 해당 탭의 카드가 불투명도 1로 표시된다. 실행 중인 애니메이션 0(All 전환 때 목록 버튼 transition 1건만 잠깐 기록). 호버해도 기울기·떠오름 없음. 1440/390, 라이트/다크 모두 같다. |

### 발견된 문제

1. **빠른 연속 클릭 후 카드가 멈춤 (코드, 디자인·개발)** — 53f78dd부터 있고 073d9eb에서도 같다.
   - 재현: 1440에서 `/portfolio/`를 열고 프로젝트 섹션 시작 위치(링 화면)로 스크롤한다. Side Projects → Training → All → Work → Side Projects를 약 50ms 간격으로 누른 뒤 1.5초 이상 기다린다.
   - 결과: Side Projects 3장이 불투명도 0.07/0/0(라이트), 0.43/0.2/0(다크)으로 남는다. 6초 뒤에도 같다. Work를 누르면 7장이 모두 1로 돌아온다.
   - Side Projects → All을 약 150ms 간격으로 누르면(다크) All 16장 중 앞쪽 카드가 0.40, 0.65, 0.83…으로 멈춘다. 이후 Work를 눌러도 남은 카드가 0.40, 0.65…로 흐린 채 이어진다.
   - 390 카드 화면: All → Work → Training → Side Projects → All을 빠르게 누르면 활성 카드(롯데호텔)가 불투명도 0.53(라이트), 0.74(다크)로 멈춘다.
   - 원인 추정: 전환 도중 이전 타임라인을 kill하면 등장 애니메이션의 시작 상태(opacity 0)가 인라인 스타일로 남는다.
2. **1440 전환 시간이 0.9초 초과 (코드, 디자인·개발)** — 위 표 2-5 참고.
3. **가운데 정렬한 탭이 링 카드와 겹침 (레이아웃, 디자인·개발)** — 073d9eb에서 생김.
   - 재현: 1440에서 프로젝트 섹션 시작 위치로 스크롤한다. 탭 묶음(x 507~933, y 504~550)이 "프로젝트" 제목 아래에 놓이면서 링 아래쪽 카드 위를 덮는다.
   - 스크린샷: `v73/filter-light1440-default-ring.png`, `v73/overlap-light1440-All-off0.png`, `v73/overlap-dark1440-Work-off0.png`, `v73/late-light1440-off2400.png`.

### 스크린샷·영상

- 호버 1440 라이트(링 카드): `/workspace/portfolio-qa/r10-filter/v73/hover-ring-light-1440.png`
- 호버 1440 다크(확대 카드): `/workspace/portfolio-qa/r10-filter/v73/hover-dark-expanded.png`
- Side Projects 390 다크: `/workspace/portfolio-qa/r10-filter/v73/filter-dark390-Side_Projects-expanded.png`
- 빠른 클릭 후 멈춤: `/workspace/portfolio-qa/r10-filter/v73/rapid2-stuck-light1440-ring-gap50-5.png`
- 영상: `/workspace/portfolio-qa/r10-filter/v73/vid/filter-{light,dark}{1440-ring,1440-expanded,390-expanded}.webm`
- 프레임 시트: `/workspace/portfolio-qa/r10-filter/v73/sheets/sheet-*-projects.png`

- 판정: 수정 필요(문제 1~3).

## 2027-01-01 프로젝트 필터 재검증 (cdd4956)

- 대상: `pipeline/20270101-project-filter`의 `cdd4956` (763140c 이후 adcdedb, cdd4956). 개발 주장: 연속 클릭 뒤 남은 등장 상태를 지워 보이는 카드가 불투명도 1로 끝남, 1440 링 전환 0.61~0.795초, 탭은 제목 아래 가운데 유지, 링을 넓히고 아래로 이동, 높이 900px 미만에서 카드 축소, 카드를 탭 영역 밖으로 밀어냄, 확대 화면 탭 뒤 배경 판. 1280×720, 1280×800, 1366×768, 1440×720, 1440×900, 1920×1080에서 겹침 없음.
- 빌드 통과, `tsc --noEmit` 오류 0, lint 오류 0(기존 경고 4).
- 홈은 OS 다크 모드와 무관하게 밝은 팔레트로 고정되어 있다. 라이트/다크 컨텍스트를 모두 돌렸다.
- 증거: `/workspace/portfolio-qa/r10-filter/cdd/`.

### 결과

| 항목 | 결과 | 내용 |
|---|---|---|
| 1. 68회 매트릭스 | PASS | 17페이지 × 390/1440 × 라이트/다크 모두 200. 콘솔 에러 0, 깨진 이미지 0, 가로 스크롤 0. 내부 링크 41개 정상(나머지 12개는 외부 링크). 390 홈 "주요 프로젝트 바로가기" 03~05 넘침은 기존 예외. 다크 1440 홈 기술 스택 넘침 표시는 인트로를 건너뛴 재확인에서 재현되지 않음. |
| 2-1. 탭 구성 | PASS | 기본 Work 7. Side Projects 3, Training 6, All 16. 1440/390, 라이트/다크 동일. |
| 2-2. 주소 쿼리 | PASS | `?projects=work/side/training/all`은 해당 탭. `foo`, `SIDE`, 빈 값은 Work. |
| 2-3. 키보드 | PASS | Tab/Shift+Tab, 방향키, Home/End, Enter, Space 동작. 포커스 테두리, cursor: pointer. |
| 2-4. 빠른 연속 클릭 | PASS | 1440 링·확대, 50ms·150ms 간격, 라이트/다크, 390 링·확대. 1.5초와 6초 뒤 보이는 카드 불투명도 모두 1. 이전의 0 또는 반투명 멈춤은 재현되지 않음. |
| 2-5. 전환 시간 | PASS | 1440 링 415~711ms, 1440 확대 425~796ms, 390 462~795ms. 모두 0.9초 이하. 끝난 뒤 낮은 불투명도 없음. |
| 2-6. 탭·카드 겹침 | PASS (알려진 비차단 사항) | 정지 상태의 링·확대 화면은 요청한 7개 크기, 4개 탭, 라이트/다크에서 경계 상자 교차 0. 탭 중심은 화면 가운데와 2px 이내. 다만 링 화면 탭 전환 도중 교차가 기록됨. 다크 1440×720 Work→Side Projects 216ms: 들어오는 portfolio-pipeline 상자와 탭 묶음 교차 2508px², 개수 문구와 293px². 다크 1440×900 같은 전환 219ms: 3244px², 개수 문구 1014px². 같은 조건을 다시 돌린 1440×720 다크 3회 중 1회에서 Work→Side Projects 210ms, Side Projects→Training 205ms에 교차. 교차 지점의 맨 위 요소는 탭이라 카드는 탭 뒤에 있고, 탭 글자는 가려지지 않음. 1440×900 재실행 6회에서는 교차 없음. 1280×720, 1280×800, 1366×768, 1920×1080, 390×844의 전환 표본은 교차 0. 390은 링이 표시되지 않아 카드 화면과 섹션 시작 위치를 확인. |
| 3. 호버 | PASS | 링 카드 모서리 약 6.3~6.8°, scale 1.08, z-index 20. 확대 카드 약 5.2°, scale 1.025, z-index 22. 떠나면 0.6초 안에 복귀. 390 터치 뒤 기울기 남지 않음. |
| 4. 모션 줄이기 | PASS | 전환 60ms 시점에 해당 탭 카드가 불투명도 1. 호버 기울기·떠오름 없음. 1440/390, 라이트/다크 동일. |

### 알려진 비차단 사항

1. **링 화면 탭 전환 도중 일시적인 경계 상자 교차 (알려진 비차단 사항)** — 사용자 결정에 따라 눈에 보이는 결함으로 보지 않는다. 간헐적으로 전환 중간(약 200ms)에만 나타나고, 카드 불투명도는 약 0.32이며 카드는 탭 아래에 있다. 탭이 위에 유지되고 탭 글자는 가려지지 않는다.
   - 재현: 1440×720 또는 1440×900에서 `/portfolio/`를 열고 프로젝트 섹션 시작 위치(링 화면)로 스크롤한다. Work에서 Side Projects를 누른 뒤 약 200~220ms 시점의 화면을 확인한다. 탭 묶음과 개수 문구의 경계 상자가 들어오는 링 카드(portfolio-pipeline)의 경계 상자와 교차하는지 본다.
   - 결과: 다크 1440×720에서 탭 묶음과 2508px², 다크 1440×900에서 3244px² 교차. 카드 불투명도는 약 0.32. 교차 중심의 맨 위 요소는 필터 탭이어서 카드는 탭 뒤에 깔린다.
   - 스크린샷: `/workspace/portfolio-qa/r10-filter/cdd/trans/dark-r2-Work-to-Side_Projects-210ms.png`, `/workspace/portfolio-qa/r10-filter/cdd/trans/dark-r2-Side_Projects-to-Training-205ms.png`.

### 스크린샷

- 1440 링 기본(Work): `/workspace/portfolio-qa/r10-filter/cdd/filter-light1440-default-ring.png`
- 1440×720 확대 All: `/workspace/portfolio-qa/r10-filter/cdd/ov-dark1440x720-expanded-All.png`
- 1280×720 링 All: `/workspace/portfolio-qa/r10-filter/cdd/ov-light1280x720-ring-All.png`

- 판정: PASS. 전환 중 일시적인 교차는 알려진 비차단 사항으로 기록하고 통합을 진행했다.

## 2027-01-01 히어로 재직 정보 재검증 (4e76de1) 및 4개 브랜치 통합 점검

기준: 히어로 브랜치 `pipeline/20270101-hero-meta` 최종 `e6bef24`(최초 점검 대상 `4e76de1` 위에 이모지를 선 아이콘으로 바꾼 커밋). 통합 브랜치 `qa/20270101-integration`은 main `2dcbfe4`에서 만들어 `pipeline/20270101-chip-cursor` `9fcc179`, `pipeline/20270101-ai-collab` `c3c3876`, `pipeline/20270101-project-filter` `073d9eb`, `pipeline/20270101-hero-meta` `e6bef24` 순서로 합쳤다. 통합 결과 커밋은 `c9fad28`이다. push는 하지 않았다.

### 히어로 재직 정보 (`e6bef24`)

- 빌드, `tsc --noEmit`, 린트(에러 0, 기존 img 경고 4) 통과.
- 문구: 첫 줄 "2022.10부터 이포넷(E4NET) 재직 · 4년 3개월", 둘째 줄 "주요 프로젝트 롯데호텔 · 케이뱅크 · 우리은행 · 비씨카드". 빌드 HTML에도 같은 값이 있고, 로드부터 인트로 종료까지 기간 문구가 다른 값으로 바뀌지 않았다. 콘솔 에러 0, 하이드레이션 경고 0.
- 아이콘: 첫 줄 앞 💼 이모지는 인라인 SVG 서류가방 선 아이콘으로 바뀌었고, 빌드 결과에 💼는 없다. 1440과 390에서 아이콘이 그려지고(17px, 14px), 아이콘 중심과 글자 영역 중심의 차이는 0.9px, 0.3px이다. `aria-hidden="true"`, `focusable="false"`로 장식 처리되어 있다. 모션 줄이기와 JS 꺼짐에서도 보인다.
- 인트로: 진행 중에는 재직 정보 줄과 이름의 `.lh-reveal-inner` 불투명도와 transform이 모든 표본에서 같았고, 끝나는 시점에 함께 나타났다. Esc로 건너뛴 뒤에도 보인다. 같은 탭 새로고침에서는 인트로가 다시 나오지 않고 두 줄이 보인다.
- 스크롤: 1440에서 스크롤 150, 300, 450일 때 이름 덩어리가 -10, -20, -30px 이동하고, 재직 정보 줄과 이름의 간격은 67.8px로 유지된다. 390에서는 페이지와 함께 스크롤된다.
- 배치: 1440×900, 390×844에서 두 줄 모두 스크롤 없이 보이고 각각 한 줄이다. 오른쪽 소개, 3D 판과 겹치지 않는다. 가로 스크롤 없음(scrollWidth = clientWidth).
- 모션 줄이기와 JS 꺼짐: 1440에서도 정적 배치(왼쪽 위)로 두 줄이 보인다.
- 다크: 메인(`.theme-main`)은 OS 다크 모드와 무관하게 밝은 팔레트로 고정되어 있어, 다크 설정에서도 메인 배경은 rgb(236, 235, 230)이다. 상세 페이지는 다크에서 rgb(20, 22, 26)이다.
- 68회 매트릭스(17페이지 × 390/1440 × 라이트/다크): 모두 200, 콘솔 에러, 실패 요청, 깨진 이미지, 가로 스크롤 0건. 내부 링크 이상 0건. 매트릭스의 넘침 검사는 홈에서 요소 상자가 화면 밖으로 나간 항목을 잡았지만, 1440 히어로 글자 상자는 왼쪽 여백만큼 오른쪽으로 넓고 무대(`overflow: clip`)에서 잘리며 실제 글자는 화면 안에 있다. 390의 프로젝트 탭 버튼은 자체 가로 스크롤 목록(`pt-tablist`) 안의 항목이다.
- 참고: `.lh-identity`의 데스크톱 `position: absolute` 규칙 뒤에 같은 명시도의 `position: relative` 규칙이 있어 계산값은 relative다. 무대가 `align-content: end`이고 `bottom: 5svh`가 남아 있어 화면상 위치는 왼쪽 아래로 유지된다.

### 4개 브랜치 통합 (`c9fad28`)

- 병합 충돌: 4번 모두 없음. `globals.css`는 hero-meta를 합칠 때 자동 병합되었고 충돌 표시는 없다. `docs/qa-report.md`도 충돌 없음.
- 빌드, `tsc --noEmit`, 린트(에러 0, 경고 4) 통과.
- 68회 매트릭스: 모두 200, 콘솔 에러, 실패 요청, 깨진 이미지, 가로 스크롤 0건. 내부 링크 이상 0건. 넘침 검사 표시는 위와 같은 잘린 상자, 자체 스크롤 목록이고, 1440에서는 화면 밖에 놓인 히어로 판 라벨도 무대에서 잘린 상태로 잡혔다.
- 함께 동작 확인(1440/390 × 라이트/다크): 히어로 재직 정보 두 줄과 선 아이콘 표시. 프로젝트 필터는 Work, Side Projects, Training, All이고 기본값은 Work, 카드 7개다. 탭을 누르면 3, 6, 16, 7개이고 `?projects=side|training|all`도 해당 탭이 열린다. 기술 스택 칩 25개는 모두 cursor pointer다. 화면과 src에 "바이브"는 없고, 상세 페이지에 "AI 기반 협업"이 있다.
- FCP 79% 카드 주석: "※ 측정 도구: Lighthouse, 대상 로그인 화면/메인 대시보드, 데스크톱, 개선 전후 비교". 1440은 한 줄, 390은 두 줄이고 카드 밖으로 넘치지 않는다.
- 롯데호텔 상세: "FCP 수치는 측정 조건 확인 전까지 표기를 보류합니다"는 없고, "메인 화면의 FCP는 2.7초입니다(Lighthouse, 데스크톱)."가 있다.
- 증거: `/workspace/portfolio-qa/r11-hero/e6/`, `/workspace/portfolio-qa/r11-hero/int2/`.
- 판정: 수정 요청 없음.

## 2027-01-01 필터 재검증(cdd4956) 및 통합 점검

- 기준: origin/main `2dcbfe4`. 통합 브랜치 `pipeline/20270101-home-update`에 chip-cursor `9fcc179`, ai-collab `c3c3876`, project-filter `cbc8a90`, hero-meta `7dd5235` 순서로 병합했다. 충돌은 `docs/qa-report.md`에만 있었고 양쪽 기록을 모두 보존했다.

| 항목 | 결과 | 내용 |
|---|---|---|
| cdd4956 빌드·tsc·lint | PASS | 빌드 통과, tsc 오류 0, lint 오류 0(경고 4) |
| cdd4956 68회 매트릭스 | PASS | 68/68 HTTP 200, 콘솔 에러 0, 깨진 이미지 0, 가로 스크롤 0 |
| 빠른 연속 클릭 | PASS | 1440 링·확대, 50/150ms, 라이트/다크 및 390에서 1.5초·6초 후 불투명도 1 |
| 전환 시간 | PASS | 1440 링 415~711ms, 1440 확대 425~796ms, 390 462~795ms |
| 탭·카드 겹침 | PASS (알려진 비차단 사항) | 1280×720, 1280×800, 1366×768, 1440×720, 1440×900, 1920×1080, 390×844의 4개 탭, 링·확대 정지 화면 교차 0. 전환 중간 약 200ms에 간헐적으로 반투명 카드가 탭 아래에서 교차하나 탭 글자는 가려지지 않음 |

### 통합 결과 (`e5c45df`)

| 항목 | 결과 | 내용 |
|---|---|---|
| 빌드·tsc·lint | PASS | 빌드 통과, tsc 오류 0, lint 오류 0(기존 경고 4) |
| 68회 매트릭스 | PASS | 17페이지 × 390/1440 × 라이트/다크 68/68 HTTP 200. 콘솔 에러 0, 실패 요청 0, 깨진 이미지 0, 가로 스크롤 0, 내부 링크 41개 정상. 표시된 넘침은 기존 예외(390 홈 자체 스크롤 목록 03~05, 1440 히어로 글자 상자)뿐 |
| 주요 항목(1440/390 × 라이트/다크) | PASS | 히어로 두 줄 표시, 기본 필터 Work 7, 기술 칩 25개 cursor pointer, "AI 기반 협업" 표시 및 `src`의 "바이브" 0건, FCP 79% 주석 표시, 롯데호텔 "메인 화면의 FCP는 2.7초입니다(Lighthouse, 데스크톱)." 표시 |

- 증거: `/workspace/portfolio-qa/r10-filter/home/`
- 판정: PASS.
