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
