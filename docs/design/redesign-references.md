# 포트폴리오 전면 리디자인: 레퍼런스 조사와 디자인 방향

작성: 2026-11-30, 브랜치 `pipeline/20261130-redesign`. 조사 문서이며 코드는 건드리지 않았다.
이전 문서 `main-onepage-references.md`는 텍스트 위주 1페이지 개편용이었다. 이번 문서는 3D, shader gradient, GSAP ScrollTrigger를 쓰는 전면 개편용이다. 이전 레퍼런스는 다시 쓰지 않았다(겹치는 항목 없음).

---

## 1. 조사 개요와 사용자 요구

### 1.1 사용자 요구 (원문 요지)
- reelfolio를 참고한다. 프로젝트 부분은 "viacose" 형식으로 만든다.
- 3D를 넣고, GSAP ScrollTrigger를 쓰고, 배경은 shader gradient로 한다.
- **페이지는 제대로 된 히어로로 시작한다.** 히어로는 이름/직함, 3D, shader gradient 배경으로 구성한다. 썸네일 링에서 관통 줌으로 넘어가는 Viscose 인트로로 사이트를 시작하지 않는다.
- Viscose 패턴은 **프로젝트 섹션에만** 쓴다. 히어로, 소개/성과, 스킬, 타임라인, 연락 섹션의 레이아웃은 아래에서 조사한 다른 포트폴리오 사이트에서 가져온다.
- 프로젝트 섹션
  - 섹션에 들어가면 맨 오른쪽에 프로젝트 목록이 있다.
  - 사진 오른쪽에 기간, 프로젝트명, 역할을 둔다.
  - 왼쪽 빈 공간에 역할과 주요 성과를 최대 3개 나열한다.
  - 스크롤하면 프로젝트가 바뀌고, 목록을 클릭하면 해당 프로젝트로 스크롤한다.
  - 모바일에서는 기간, 프로젝트명, 역할만 보여 준다.

### 1.2 근거 자료
- 사용자 레이아웃 이미지 `portfolio-shots/redesign-refs/user-reference-layout.png`: 어두운 배경, 거대 제목 'Piscina', 둥근 모서리 이미지 카드, 카드 오른쪽의 `11 / 18`, `Motion`, `2026`, 맨 오른쪽 세로 목록(Rosso…Spiral, 활성 항목 'Piscina'가 흰색), 이리데센트 3D 오브젝트.
- 영상 분석 `design-study/ref-videos/video-analysis.md`: Viscose 템플릿 미리보기를 데스크톱과 모바일에서 녹화한 영상을 분석한 문서. 6장 프로젝트 스펙의 기준으로 쓴다.
- 콘텐츠 데이터: `src/widgets/home/model/project-highlights.ts`, `src/features/project-card/data/projects.ts`. `docs/experience-master.md`는 이번 스냅샷 기준으로 경험 리스트 행(19~23행)이 비어 있어 추가 근거가 없었다.

### 1.3 섹션 순서 (확정안)

```
① 히어로        이름·직함·한 줄 소개 + 3D 오브젝트 + shader gradient 배경 (Viscose 아님)
② 소개/핵심 성과 역할 3가지와 확인된 성과
③ 프로젝트      Viscose 적응: 섹션 진입 링 인트로 → Z 깊이 카드 스택 + 우측 목록
④ 스킬          프로젝트 근거와 묶은 기술 그룹
⑤ 타임라인      경력 순서
⑥ 연락          이메일·GitHub·이력서
```

### 1.4 프로젝트 섹션 레이아웃 스케치

데스크톱(1440, 섹션 고정 상태):

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                     롯데호텔 채널시스템 리뉴얼  ← 거대 제목(카드 뒤)            │  케이뱅크
│                                                                              │  우리은행
│  역할                    ┌───────────────┐   03 / 07                         │ ▶롯데호텔 (활성)
│  프론트엔드 공통 담당     │               │   2024.04 – 2025.05               │  이포넷
│                          │  프로젝트 이미지 │   롯데호텔 채널시스템 리뉴얼        │  Pay2.0
│  주요 성과               │   (둥근 카드)   │   프론트엔드 공통 담당             │  실시간 경매
│  1. Puppeteer 프리렌더링… │               │                                   │  glimpse…
│  2. 링크 호버 청크 프리…  └───────────────┘                                   │
│  3. 쿼리 키·갱신 주기…                                                         │
│         왼쪽: 역할+성과 최대 3     카드 오른쪽: 인덱스·기간·프로젝트명·역할     맨 오른쪽: 목록 │
└──────────────────────────────────────────────────────────────────────────────┘
배경: 검정 바탕 + 프로젝트별 shader gradient 글로우(3D 블롭은 선택)
```

모바일(390):

```
┌────────────────────────┐
│ 롯데호텔                 │ ← 제목(상단, 카드 위 가장자리와 살짝 겹침, 2줄 허용)
│ ┌────────────────────┐ │
│ │   프로젝트 이미지    │ │
│ └────────────────────┘ │
│ 2024.04 – 2025.05      │
│ 롯데호텔 채널시스템 리뉴얼│
│ 프론트엔드 공통 담당     │
│ [사례 보기]             │
└────────────────────────┘
우측 목록, 인덱스, 왼쪽 성과는 숨긴다. 성과는 상세 페이지에서 본다.
```

---

## 2. reelfolio / Viscose 확정

| 항목 | 확정 URL | 확인 방법 |
|---|---|---|
| reelfolio | https://reelfolio.io | curl 200. 제목 "Reelfolio: Portfolio Reel and Showreel Maker". Playwright fold 캡처 성공 |
| Viscose 템플릿 목록 | https://reelfolio.io/templates | curl 200. 카드 제목 `Viscose`, 설명 "Your work rides a liquid ring that melts apart card by card." |
| Viscose 에디터 진입 | https://reelfolio.io/dashboard?template=ViscoseTemplate | curl 200(HTML 응답). 실제 편집은 로그인이 필요할 수 있다(미확인) |
| Viscose 미리보기 영상 | https://cdn.reelfolio.io/reelfolio-template-previews/viscose-showreel-720.mp4 | 200, video/mp4, 약 2.2MB |
| Viscose 미리보기 포스터 | https://cdn.reelfolio.io/reelfolio-template-previews/viscose-showreel-800.webp | 200, image/webp. fold 캡처 저장 |

- 사용자가 말한 "viacose"는 **Viscose**(reelfolio 템플릿 이름)를 잘못 적은 것이다. 처음에 "viacose studio website"로 검색했을 때 관련 결과가 없었다. 이후 reelfolio.io/templates 소스에서 `ViscoseTemplate`을 찾아 확정했다.
- 처음 확인한 도메인: `reelfolio.com`은 응답 114바이트짜리 빈 껍데기라 제외했다. `reelfolio.app`은 접속되지 않았다. 일반 검색("reelfolio portfolio website")에서는 myReel, reFolio 같은 다른 서비스만 나와서 버렸다.
- **주의:** reelfolio는 웹사이트 빌더가 아니라 **포트폴리오 릴(MP4) 제작 도구**다. Viscose는 스크롤 웹페이지가 아니라 **영상 템플릿**이다. 그래서 스크롤 scrub, 목록 클릭 스크롤, 접근성은 Viscose에 없고, 우리가 웹으로 옮기면서 새로 설계하는 부분이다. 영상의 연출(링, 관통 줌, Z 깊이 카드)은 시간축 애니메이션이므로 ScrollTrigger scrub으로 스크롤 위치에 묶어 재현한다.

---

## 3. 레퍼런스 목록

모든 URL은 2026-11-30에 curl(HTTP 200, `<title>` 확인)로 직접 확인했다. "기법"은 공개 페이지를 보고 추정한 것이며 소스로 확인하지는 않았다.
적합성은 채용 담당자가 역할과 성과를 빠르게 파악할 수 있는지, WCAG 2.2 AA, `prefers-reduced-motion`, 390px 기준으로 본다.

### R0. reelfolio Viscose (프로젝트 섹션 코어)
- URL: 2장 표 참고
- 빌려올 점: 카드 뒤 거대 제목, 둥근 카드, 카드 오른쪽 메타 세로 정렬, 맨 오른쪽 목록(비활성 회색, 활성 흰색), 링 인트로에서 관통 줌, Z 깊이 카드 스택 전환, 프로젝트별 글로우.
- 기법(웹 적응): 섹션 pin + ScrollTrigger scrub(≈1), Lenis 스무스 스크롤, ScrollToPlugin으로 목록 클릭 시 이동, 카드는 DOM `transform`(translateY/scale) 또는 R3F 평면.
- 적합성: 원본에는 역할과 성과 정보가 없다(카테고리와 연도뿐). 왼쪽 성과 열을 채워야 채용용이 된다. 영상이라 접근성 고려가 없으니 6장 스펙을 따른다.

### R1. Shader Gradient (배경 엔진)
- URL: https://shadergradient.co (라이브러리: https://github.com/ruucm/shadergradient)
- 빌려올 점: 이미 설치한 `@shadergradient/react`(2.4.20)의 공식 플레이그라운드. 프리셋 URL로 색과 카메라를 맞춘 뒤 props로 옮기는 작업 흐름.
- 기법: R3F 위의 노이즈 변위 평면/구. `uSpeed`, `uStrength`, `uDensity`, `uFrequency`, `color1~3`, `grain`, `cAzimuthAngle`/`cPolarAngle`/`cDistance`, `pixelDensity`, `range`/`rangeStart`/`rangeEnd`를 제어한다.
- 적합성: 장식이므로 콘텐츠 판단과는 관계없다. 텍스트 대비를 해치지 않도록 어두운 정지 색과 명도 범위를 제한해야 한다(5장).

### R2. Lusion (히어로 3D 기준)
- URL: https://lusion.co
- 빌려올 점: 첫 화면에서 3D 오브젝트가 주인공이고 카피는 한 문장. 스크롤하면 3D가 다음 섹션으로 이어져 히어로가 갑자기 끊기지 않는다. 고품질 재질(유리, 금속, 반사)을 쓴다.
- 기법: Three.js/WebGL 커스텀 씬, 포스트 프로세싱, 스크롤에 연동한 카메라.
- 적합성: 스튜디오 사이트라 개인의 역할이나 성과 위계는 없다. 히어로 무드만 빌린다. 무게가 커서 그대로 따라 하면 모바일 성능이 위험하다.

### R3. Igloo Inc. (3D + 스크롤 서사)
- URL: https://igloo.inc
- 빌려올 점: 첫 화면 전체가 실사풍 3D 씬(설원 위 얼음 블록 이글루)이고, 네 모서리의 작은 텍스트 블록은 글자가 뒤섞였다가 풀리는 디코드 효과로 등장한다(fold 캡처 확인). 블록 단위 3D 오브젝트를 스크롤로 해체하는 아이디어는 A안 "레이어 유리판"의 근거가 된다.
- 기법: WebGL 씬에 스크롤 진행도를 매핑한다(GSAP 계열 추정). 초기 HTML이 1.4KB뿐이라 클라이언트 렌더링에 의존한다.
- 적합성: JS 없이는 내용이 없고(정적 export 원칙과 반대), 정보 밀도가 낮다. 3D가 스크롤에 따라 바뀌는 방식만 참고하고, HTML 우선 구조는 따르지 않는다.

### R4. Robin Noguier (히어로 타이포 + 프로젝트 전환)
- URL: https://robin-noguier.com
- 빌려올 점: 이름을 화면 폭 가득 거대 타이포로 놓는다. 작업 목록은 큰 이미지와 제목이 교차하며 넘어간다. 이미지와 제목이 따로 움직이는 시차가 Viscose의 제목/카드 분리와 같은 계열이다.
- 기법: WebGL 이미지 평면 + 스크롤/드래그 관성(추정).
- 적합성: 이름과 직함("Interactive Designer")이 즉시 보인다. 작업별 역할 표기는 약하다.

### R5. Dennis Snellenberg (연락 섹션, 내비, 작업 목록)
- URL: https://dennissnellenberg.com
- 빌려올 점: 히어로는 인물 사진 + 화면 하단을 가로지르는 거대 이름 마키("Snellenberg — Dennis…") + 오른쪽 직함 "Freelance Designer & Developer"(fold 캡처 확인). 이후 구조는 프리랜서 개발자 포트폴리오의 정석이다. 소개 한 문단, 작업 목록(행마다 이름과 역할/서비스, 호버 시 미리보기 이미지), 큰 연락 마무리 섹션(거대 "Let's work together" + 이메일/전화 버튼 + 소셜). 소개 문장이 짧고 강하다.
- 기법: Locomotive Scroll 계열 스무스 스크롤, 마그네틱 버튼, 행 호버 시 이미지 추적(추정).
- 적합성: 행 구조라 역할이 잘 보인다. 진입 시 다국어 인사 프리로더가 있는데, 채용 담당자의 첫 7초를 잡아먹으므로 **프리로더는 빌리지 않는다**.

### R6. Antoine Wodniack (개발자 정체성 히어로, 대비 토글)
- URL: https://wodniack.dev
- 빌려올 점: 크리에이티브 **개발자** 개인 사이트로 직함, 경력, 연락 행동이 첫 화면에 다 있다. "Change contrast" 토글로 대비 모드를 제공해 접근성을 의식한 연출을 보여 준다. 0/1 패턴 같은 코드 질감을 장식이 아니라 정체성으로 쓴다.
- 기법: 캔버스/DOM 애니메이션, GSAP(추정).
- 적합성: 개발자 포트폴리오 중 채용 관점에 가장 가깝다. 다만 "15+ years / 140+ projects" 같은 숫자 배지는 우리 데이터에 없으므로 형식만 참고하고 숫자는 만들지 않는다.

### R7. Aristide Benoist (독립 개발자 프로젝트 인덱스)
- URL: https://aristidebenoist.com
- 빌려올 점: 독립 개발자 사이트. 프로젝트 인덱스를 타이포 목록으로 압축하고 이미지는 보조로 둔다. 타임라인과 스킬 섹션의 "텍스트 행 + 얇은 구분선" 밀도를 가져온다.
- 기법: WebGL 이미지 전환 + 커스텀 스크롤(추정). 초기 HTML 4.4KB로 JS 의존도가 높다.
- 적합성: 정보가 간결하다. JS 의존은 따라 하지 않는다.

### R8. 14islands (소개/성과 섹션 레이아웃)
- URL: https://14islands.com
- 빌려올 점: "무엇을 하는가" 한 문장 다음에 서비스를 짧은 단락으로 나누고, 클라이언트-분야 쌍을 행 목록으로 보여 준다(예: Cartier / Luxury). 우리 소개 섹션의 "회사 / 내가 맡은 일" 행 목록으로 옮긴다.
- 기법: R3F 기반 스튜디오로 알려져 있다(추정). 글자 단위 리빌 애니메이션.
- 적합성: 행 목록이 스캔하기 쉽다. 글자를 한 자씩 쪼개는 리빌은 스크린리더에서 글자가 흩어지므로 `aria-label` 처리가 필요하고, 우리는 쓰지 않는다.

### R9. Codrops: Reactive Depth, R3F 스크롤 3D 이미지 튜브 (Viscose 링 구현 참고)
- URL: https://tympanus.net/codrops/2026/02/17/reactive-depth-building-a-scroll-driven-3d-image-tube-with-react-three-fiber/
- 빌려올 점: R3F에서 이미지 평면을 원통/링으로 배치하고 스크롤 관성으로 회전·전진시키는 구조. Viscose 링 인트로와 관통 줌을 R3F로 짤 때 직접 참고한다.
- 기법: R3F, 커스텀 셰이더, 관성, 통합 모션 시스템(글 요약 기준).
- 적합성: 튜토리얼이므로 해당 없음. 기법 출처로만 쓴다.

### R10. Codrops: Scroll-Based Layout Animations (pin + Flip)
- URL: https://tympanus.net/codrops/2023/07/20/scroll-based-layout-animations/
- 빌려올 점: 섹션을 pin한 채 레이아웃 상태를 스크롤로 바꾸는 ScrollTrigger + Flip 패턴. 링에서 단일 카드로, 카드에서 다음 카드로 넘어가는 레이아웃 전환을 DOM만으로 처리할 때 쓴다(3D 없이 갈 때의 폴백 경로).
- 기법: GSAP ScrollTrigger pin, Flip.
- 적합성: DOM 기반이라 텍스트가 실제 HTML로 남아 접근성과 SEO에 유리하다.

### R11. Codrops: Blender 카메라 경로 스크롤 갤러리
- URL: https://tympanus.net/codrops/2026/07/07/building-a-scroll-driven-3d-gallery-using-a-blender-camera-path-with-three-js-and-gsap/
- 빌려올 점: 카메라 경로를 GSAP 진행도에 묶는 방식. 링 관통 줌을 "카메라가 z축을 따라 링 중심을 통과"하는 경로 하나로 정의할 때 참고한다.
- 기법: Three.js + GSAP, 카메라 커브.
- 적합성: 기법 출처.

### R12. Lenis (스무스 스크롤)
- URL: https://lenis.darkroom.engineering
- 빌려올 점: Viscose 영상의 "무게감 있는 관성"은 Lenis와 ScrollTrigger 조합으로 낸다. 공식 사이트 자체가 이 조합의 데모다.
- 기법: Lenis `raf`를 `gsap.ticker`에 연결하고, `lenis.on('scroll', ScrollTrigger.update)`.
- 적합성: `prefers-reduced-motion: reduce`에서는 Lenis를 켜지 않고 네이티브 스크롤을 쓴다. Lenis는 **현재 미설치**이므로 도입하려면 `pnpm add lenis` 승인이 필요하다. 미도입 시 GSAP ScrollSmoother(현재 GSAP 무료 플러그인)가 대안인데, 설치된 GSAP 버전에 포함되어 있는지 확인해야 한다.

참고용(검증했지만 상위 목록에서 제외): https://bruno-simon.com (3D 게임형 개발자 포트폴리오. 인상은 강하지만 역할과 성과를 찾으려면 차를 운전해야 해서 채용용으로는 반면교사), https://activetheory.net, https://unseen.co (입장 게이트 "Enter"가 있음. 채용 포트폴리오에서는 피할 패턴), https://www.awwwards.com/websites/three-js/ (Three.js 수상작 모음, 추가 탐색용). `godly.website`는 조사 시점에 500 오류라 제외했다.

---

## 4. 섹션별 차용 레퍼런스

Viscose는 ③ 프로젝트에만 쓴다. 나머지 섹션은 아래 레퍼런스에서 가져온다.

| 섹션 | 본뜨는 레퍼런스 | 빌리는 것 | 빌리지 않는 것 |
|---|---|---|---|
| ① 히어로 | R2 Lusion, R4 Robin Noguier, R6 Wodniack | Lusion에서 3D 주인공과 짧은 카피, 스크롤하면 3D가 다음 섹션으로 이어지는 연결. Robin Noguier와 Dennis Snellenberg에서 이름을 화면 폭 가득 쓴 거대 타이포(Dennis는 하단 가로 마키, 정지 상태에서도 읽혀야 함). Wodniack에서 직함과 행동을 첫 화면에 두는 방식 | 프리로더, Enter 게이트, 커서 추적 장식 |
| ② 소개/핵심 성과 | R8 14islands, R5 Dennis Snellenberg | 14islands의 "한 문장 + 회사/분야 행 목록"을 "회사 / 내가 맡은 일" 행으로. Dennis의 짧은 소개 단락 톤 | 숫자 배지 띠(가짜 통계 스트립처럼 보임) |
| ③ 프로젝트 | R0 Viscose + 사용자 레이아웃, 기법 R9·R10·R11·R12 | 6장 스펙 전부 | 원본의 카테고리/연도만 보여 주는 정보 부족 |
| ④ 스킬 | R7 Aristide Benoist | 텍스트 행 + 얇은 구분선 인덱스. 그룹 제목, 근거(어느 프로젝트에서 썼는지), 기술명 행 | 로고 그리드, 숙련도 퍼센트 바 |
| ⑤ 타임라인 | R7 Aristide Benoist, R5 Dennis(작업 목록 행) | 기간 / 프로젝트 / 역할 3열 행, 호버 시 프로젝트 썸네일 미리보기(데스크톱만) | 세로선에 점을 찍는 템플릿형 타임라인 |
| ⑥ 연락 | R5 Dennis Snellenberg | 화면을 꽉 채우는 거대 마무리 문장 + 이메일 버튼 + GitHub/이력서 링크. 히어로 shader gradient가 다시 나타나 페이지를 닫는다 | "Roughly designed in…" 류 크레딧, 마그네틱 버튼 과용 |

---

## 5. 디자인 방향 3안

공통 원칙(hallmark / design-taste-frontend 반영)
- 첫 화면(1280×800)에 이름, 직함, 한 문장, 행동(이력서 또는 연락)이 모두 보여야 한다. 프리로더나 입장 게이트는 쓰지 않는다.
- 색과 폰트는 전부 토큰으로 관리한다. 애니메이션은 `transform`/`opacity`만 쓰고 `transition: all`은 금지한다.
- 아이브로우 라벨, 대문자 자간 라벨, 가운뎃점 메타 문자열, 장식 화살표, 상태 점, 보라→파랑/보라→핑크 그라디언트를 쓰지 않는다.
- 제목은 한 가지 굵기와 한 가지 색으로 쓰고, 제목 안에 이탤릭 단어 하나를 섞지 않는다.
- 숫자는 `project-highlights.ts`에 있는 것만 쓴다. 보류 수치는 쓰지 않는다(7장).
- 3D는 경험과 연결된 것만 쓴다. 경험과 무관한 장식 3D는 약점이다(각 안에 명시).

### A안: 레이어드 (추천)

**히어로 3D 콘셉트:** FSD 레이어(app, views, widgets, features, entities, shared)를 반투명 유리판 6장으로 쌓은 오브젝트. 실제 이 사이트와 롯데호텔에서 적용한 구조(FSD, 롯데호텔 "업무·공통 코드 분리" 회고)를 형상화한 것이다. 처음에는 한 덩어리로 겹쳐 있다가 히어로에서 스크롤하면 판이 위아래로 벌어지며 레이어 이름이 드러나고, ②로 넘어가면 판들이 카메라 밖으로 빠진다.
- 장점: "공통 담당과 구조 설계"라는 핵심 역할과 바로 연결된다.
- 약점: 레이어 이름을 3D 안 텍스트로만 두면 스크린리더가 읽지 못한다. 같은 내용을 HTML 목록으로도 둔다(시각적으로 숨김).

**shader gradient (`ShaderGradientCanvas` + `ShaderGradient`):**
```tsx
<ShaderGradient
  type="waterPlane" animate="on" uSpeed={0.12} uStrength={1.4} uDensity={1.1}
  uFrequency={3.5} uAmplitude={0}
  color1="#0B0F14" color2="#123C4A" color3="#C9A36B"   // 먹색, 심청록, 탁한 황동
  brightness={0.9} reflection={0.1} grain="on"
  lightType="3d" envPreset="city"
  cAzimuthAngle={180} cPolarAngle={80} cDistance={3.6} cameraZoom={1}
  positionX={0} positionY={-1.2} positionZ={0} rotationX={0} rotationY={0} rotationZ={-45}
/>
// ShaderGradientCanvas: pixelDensity={1} fov={45} pointerEvents="none"
```
- 보라-핑크 기본값을 피하려고 청록과 황동을 쓴다. 이리데센트 3D(유리판 `MeshPhysicalMaterial`의 `iridescence`)가 무지갯빛을 담당하므로 배경은 차분하게 둔다.
- 프로젝트 섹션에서는 `color2`/`color3`만 프로젝트별로 바꾼다(우리은행: 청록 계열, 케이뱅크: 남색 계열, 롯데호텔: 황동 계열. 각 브랜드색을 그대로 쓰지 않고 어둡게 낮춰 쓴다). 색은 GSAP으로 보간하는 대신, `uniform`을 직접 바꿀 수 없다면 그라디언트 두 장을 크로스페이드한다(구현 시 확인).

**타이포그래피:** 제목은 **Pretendard Variable**(SIL OFL, 셀프호스트 가능, 이미 woff2 4종 보유) 굵기 600, 자간 -0.03em. 거대 프로젝트 제목도 같은 서체로 쓴다. 영문 숫자와 기간은 **JetBrains Mono**(OFL)를 쓰지 않고 Pretendard의 `font-variant-numeric: tabular-nums`로 처리해 서체를 2종 이내로 유지한다. 본문은 Pretendard 400, 16px 이상, 행간 1.6 유지. Inter는 제거를 제안한다(한글 Pretendard에 라틴 글리프가 이미 있고, Inter + 블러 조합은 AI 티 목록에 해당한다).

**스크롤 안무:**
| 구간 | ScrollTrigger | 동작 |
|---|---|---|
| ① 히어로 | `pin: true, end: "+=60%", scrub: 1` | 유리판 간격 0에서 1로 벌어짐, 카메라 약간 하강. 텍스트는 고정 |
| ①→② | `scrub` | 판이 화면 밖으로 빠지고 shader gradient `brightness`가 낮아짐 |
| ② 소개/성과 | 일반 `toggleActions` 1회 리빌 | 행 목록이 한 번만 페이드업. 내용은 기본으로 보이는 상태(JS 꺼짐 대응) |
| ③ 프로젝트 | 6장 스펙 | 링 인트로 + 카드 스택 |
| ④ 스킬 | 없음(정적) | 모션 쉬는 구간. 행 호버만 |
| ⑤ 타임라인 | 없음 또는 리빌 1회 | 호버 썸네일(데스크톱) |
| ⑥ 연락 | `scrub` | 거대 문장이 아래에서 올라오고 히어로 gradient 재등장 |

### B안: 렌즈

**히어로 3D 콘셉트:** 실제 작업 화면(롯데호텔 `pc1.gif` 정지 프레임, 실시간 경매 `onboarding-1.webp` 등 저장소에 있는 이미지) 위로 굴절 렌즈(`MeshTransmissionMaterial`, drei)가 천천히 떠다니며 화면 일부를 확대·왜곡한다. "실제로 만든 화면을 보여 준다"는 점에서 경험과 연결된다.
- 약점: 업무 프로젝트(우리은행, 케이뱅크)는 저장소에 실제 화면이 없고 외부 OG 이미지 URL뿐이다. 히어로에서 쓸 수 있는 실물 화면이 롯데호텔과 개인 프로젝트로 한정된다. 히어로 이미지 권리와 보안(금융 관리자 화면 노출)은 사용자 확인이 필요하다.
- `MeshTransmissionMaterial`은 추가 렌더 패스를 써서 모바일에서 비싸다. 모바일에서는 렌즈를 끈다.

**shader gradient:** 밝은 바탕.
```tsx
<ShaderGradient type="plane" animate="on" uSpeed={0.08} uStrength={2.2} uDensity={1.6}
  color1="#E9E4DA" color2="#B9C8C2" color3="#F2B880"  // 종이색, 회녹, 살구
  brightness={1.2} grain="on" lightType="env" envPreset="dawn"
  cAzimuthAngle={180} cPolarAngle={90} cDistance={3.2} />
```
- 밝은 바탕 위 본문 대비(4.5:1)를 지키기 쉽다. 프로젝트 섹션만 검정으로 바꿔 Viscose 무드를 살린다(섹션 진입 시 배경색을 scrub으로 전환).

**타이포그래피:** 제목은 **Pretendard** 굵기 700, 영문 이름은 **Instrument Serif**(OFL, 셀프호스트 가능)로 이름 한 줄에만 쓴다. 이 경우 서체는 2종이며, 세리프는 제목 전체에 쓰지 않고 이름에만 쓴다.

**스크롤 안무:** A안과 같은 지점을 쓰되 ①에서는 렌즈가 스크롤에 따라 대상 이미지를 바꾼다(최대 3장). ③ 진입 시 렌즈가 링의 첫 썸네일로 들어가며 프로젝트 인트로로 이어진다.

### C안: 시그널 (가벼운 안)

**히어로 3D 콘셉트:** 3D 오브젝트 없이 shader gradient 자체를 `type="sphere"`로 써서 하나의 유동 구체를 3D 요소로 삼는다. 이름과 직함을 크게 놓는다.
- 약점: 구체는 경험과 무관한 **장식 3D**다. 대신 가장 가볍고 모바일 품질이 균일하다. 사용자의 "3D를 넣자"는 요구를 약하게 충족하므로 A, B가 성능 문제로 막힐 때 쓰는 대안이다.

**shader gradient:**
```tsx
<ShaderGradient type="sphere" animate="on" uSpeed={0.15} uStrength={0.3} uDensity={0.8}
  uFrequency={5.5} color1="#0E1116" color2="#2E6F73" color3="#D6D2C4"
  brightness={1} reflection={0.4} grain="off" lightType="3d" envPreset="lobby"
  cAzimuthAngle={270} cPolarAngle={180} cDistance={0.5} cameraZoom={15} />
```

**타이포그래피:** 기존 사이트의 Pretendard를 유지하고 Inter만 제거한다(라이선스와 셀프호스트 변화 없음).

**스크롤 안무:** ①은 pin 없이 일반 스크롤로 내려가며 구체가 `positionY`로 내려가 ③ 배경 글로우가 된다. ③은 6장 스펙을 그대로 쓰되 링 인트로는 R3F 대신 DOM(R10 Flip 방식)으로 만든다.

---

## 6. 프로젝트 섹션 코어 스펙 (Viscose 적응)

### 6.1 데이터
노출 순서는 `timelineItems`와 `FEATURED_WORK_SLUGS`를 따르는 것으로 제안한다(최종 순서는 사용자 확인).

| # | slug | 기간 (projects.ts) | 프로젝트명 | 역할 | 왼쪽 성과 (project-highlights.ts `bullets`) |
|---|---|---|---|---|---|
| 1 | woori-samsung-wallet-money | 2026.06 – 2026.12.04 (예정, 진행 중) | 우리은행 삼성월렛머니 고도화 | 계정계 연동 개발, 모바일 웹뷰 기능 개발 | 3개 |
| 2 | kbank-admin-portal | 2025.12 – 2026.05 | 케이뱅크 서비스 관리자 포털 구축 | 프론트엔드 공통 담당 | 3개 |
| 3 | lotte-hotel-renewal | 2024.04 – 2025.05 | 롯데호텔 채널시스템 리뉴얼 | 프론트엔드 공통 담당 | 3개 (2번째에 "측정 환경 [ ]" 유지) |
| 4 | e4net-homepage-renewal | 2023.10 – 2023.11 | 이포넷 홈페이지 리뉴얼 | 프론트엔드 구조·개발 환경 담당 | 3개 |
| 5 | sectanine-pay2 | 기간 [ ] | Pay2.0 | 관리자 페이지, 웹뷰, MDI | 2개 |
| 6 | worth-it-auction | 기간 [ ] | 실시간 경매 시스템 | 기획·설계(AI와 공동 결정), 바이브 코딩 | 3개 ("약 150~200명(사용자 진술)" 표기 유지) |
| 7 | glimpse-of-epiphany | 기간 [ ] | glimpse-of-epiphany | 기획·설계(AI와 논의), CSS 작업, 검증 | 3개 (동일) |

- 역할은 데이터의 `" · "` 구분을 화면에서 줄바꿈 목록으로 바꾼다(가운뎃점 메타 금지, 기존 `splitMeta` 재사용).
- 업무 프로젝트 이미지는 대부분 외부 OG 이미지 URL이다(kbanknow.com, lottehotel.com 등). 정적 export에서 외부 핫링크는 깨질 수 있고 권리도 불명확하다. 카드 이미지 소스는 사용자 확인이 필요하다([ ]).

### 6.2 데스크톱 (≥1024px)
- **구조:** `<section aria-labelledby>` 안에 프로젝트마다 `<article id="project-{slug}">`를 둔다. 시각적으로는 pin된 무대 하나에 겹쳐 보이게 하되, DOM은 순서대로 둬서 JS나 모션이 꺼져도 세로 목록으로 읽히게 한다.
- **그리드(12열 기준):** 왼쪽 1~3열은 역할과 성과 최대 3개, 4~8열은 카드(세로형, 둥근 모서리 24px, 폭 약 28vw, 최대 440px), 9~10열은 메타(인덱스 `03 / 07`, 기간, 프로젝트명, 역할을 세로로), 12열은 목록. 거대 제목은 카드 뒤 z-index에 두고 화면 폭에 맞춰 `clamp(64px, 9vw, 160px)` 크기로 쓴다. 긴 한글 제목은 짧은 이름을 쓴다(`shortName`: 우리은행, 케이뱅크, 롯데호텔…).
- **섹션 진입 링 인트로(Viscose):** ③ 섹션 상단에서 7개 썸네일을 섹션 제목("작업" 또는 "Works '26" 류. 문구는 사용자 확정 필요) 주위에 원형으로 배치한다. pin 상태에서 scrub하면 ① 링 반경이 확장되고 ② 카메라(또는 `scale`)가 링 중심을 관통하며 썸네일이 바깥으로 날아가고 ③ 첫 카드가 중앙에서 0.6에서 1로 스케일업된다. 이 구간 길이는 약 `+=120%`.
- **카드 전환(scrub ≈ 1):** 프로젝트 하나당 스크롤 `100vh`. 현재 카드는 `y: -18vh, scale: 0.86, opacity: 0.35`로 뒤로 물러나 쌓인다(Z 깊이 스택, 최대 2장까지 보이고 그 뒤는 `opacity 0`). 다음 카드는 `y: 40vh, scale: 0.8`에서 올라와 `1`이 된다. 프로젝트 사이 구간에 `snap: { snapTo: 1/(n-1), duration: 0.5, ease: "power2.inOut" }`.
- **제목 전환:** 기존 제목은 `y: -30%, opacity: 0`, 새 제목은 카드 뒤에서 `y: 30% → 0`(`overflow: clip` 마스크 안).
- **왼쪽 성과와 오른쪽 메타:** 카드 전환 진행도 0.5 지점에서 내용을 교체하고 짧게 크로스페이드한다. 텍스트는 이동하지 않고 투명도만 바꿔 가독성을 지킨다.
- **우측 목록 동기화:** 목록은 `<nav aria-label="프로젝트 목록"><ol>`이고 각 항목은 `<a href="#project-{slug}">`다. 활성 항목은 흰색과 굵기(색만으로 구분하지 않음), `aria-current="true"`. 비활성 항목은 회색이지만 대비 4.5:1 이상(검정 바탕에서 `#8A8F98` 이상). 활성이 바뀌면 목록 전체를 `y`로 이동시켜 활성 항목을 화면 세로 중앙 근처에 둔다.
- **목록 클릭:** 기본 앵커 동작을 막고 `gsap.to(window, { scrollTo: <해당 프로젝트의 ScrollTrigger 위치>, duration: 1, ease: "power2.inOut" })`(ScrollToPlugin). Lenis를 쓰면 `lenis.scrollTo(y)`. 이동 후 해당 `<article>` 제목에 `focus({ preventScroll: true })`로 포커스를 옮긴다. 위치는 `trigger.start + (index / (n-1)) * (trigger.end - trigger.start)`로 계산한다(pin 구간 내부 진행도).
- **키보드:** Tab 순서는 목록 다음 "사례 보기" 링크. 각 카드에 상세 페이지 링크 `getProjectDetailHref(slug)`를 둔다. `:focus-visible` 링은 즉시 표시한다.
- **배경:** shader gradient 캔버스 하나를 섹션 뒤에 고정하고, 프로젝트별로 색을 바꾼다. 3D 블롭(이리데센트)은 A안일 때 히어로 유리판 재질을 재사용한 단일 메시 하나만 둔다.

### 6.3 모바일 (<768px, 기준 390px)
- 기간, 프로젝트명, 역할, "사례 보기" 링크만 보여 준다. **왼쪽 성과, 우측 목록, 인덱스는 숨긴다**(`display: none`이라 보조기술에서도 제외. 성과는 상세 페이지로).
- 거대 제목은 상단에 두고 카드 위쪽 가장자리와 살짝 겹치게 한다. 크기는 `clamp(40px, 12vw, 56px)`이며, 두 줄까지 허용하고 `overflow-wrap: break-word`.
- 카드 폭은 `calc(100vw - 48px)`, 비율 4:5.
- 링 인트로는 **축소판**으로 쓴다. 썸네일 7개 링 확장과 페이드만 하고 관통 줌은 생략한다(단순 scale). 카드 전환의 Z 깊이 스택은 유지하되 뒤에 1장만 보이게 하고 scrub 대신 `snap`을 짧게 준다.
- pin 중 주소창 높이 변화로 화면이 튀지 않게 `100svh`를 쓰고 `ScrollTrigger.config({ ignoreMobileResize: true })`를 켠다.

### 6.4 `prefers-reduced-motion: reduce`
- pin, scrub, 링 인트로, 스무스 스크롤을 모두 끈다. 프로젝트는 일반 세로 목록(카드 + 메타 + 성과)으로 쌓인다.
- 우측 목록은 `position: sticky` 목차로 남기고, 클릭 시 `scroll-behavior: auto`로 즉시 이동한다.
- shader gradient는 `animate="off"`로 두거나 동일 팔레트의 CSS `radial-gradient` 정적 배경으로 바꾼다. 3D는 미리 렌더한 정적 이미지(webp)로 바꾸거나 표시하지 않는다.
- 구현: `gsap.matchMedia()`에 `"(prefers-reduced-motion: no-preference) and (min-width: 1024px)"`, `"(prefers-reduced-motion: no-preference) and (max-width: 767px)"`, `"(prefers-reduced-motion: reduce)"` 세 분기를 둔다.

---

## 7. 성능 계획 (정적 export, GitHub Pages)

- **동적 로드:** 3D와 그라디언트 컴포넌트는 `next/dynamic(() => import(...), { ssr: false })`로 클라이언트에서만 렌더한다. 정적 export라 서버 렌더링이 없으므로 HTML에는 대체 배경(CSS 그라디언트)과 텍스트가 먼저 들어간다.
- **캔버스 지연:** 히어로 캔버스는 첫 페인트 뒤 `requestIdleCallback`으로 마운트하고, 프로젝트 섹션 캔버스는 `IntersectionObserver`로 섹션 200vh 전에 마운트한다. 화면 밖에서는 `frameloop="demand"` 또는 `<Canvas>` 언마운트로 렌더를 멈춘다. WebGL 컨텍스트는 동시에 2개 이하로 둔다. 가능하면 drei `<View>`로 하나의 캔버스를 여러 섹션이 공유한다.
- **해상도:** `dpr={[1, 1.5]}`, shader gradient `pixelDensity={1}`(모바일 0.8). drei `PerformanceMonitor`로 FPS가 떨어지면 `dpr`을 낮추고 grain을 끈다.
- **모바일 배터리와 GPU:** 768px 미만에서는 A안 유리판의 `transmission`/`iridescence`를 `MeshStandardMaterial`로 낮추고, B안 렌즈는 끈다. 탭이 숨겨지면 렌더를 멈춘다(R3F 기본).
- **번들:** `three`는 크다. `@react-three/drei`에서 개별 경로 import, `three-stdlib` 중복 확인. 3D 청크가 첫 화면 JS에 들어가지 않게 동적 import 경계를 확인한다(`pnpm build` 후 청크 크기 점검).
- **에셋:** 3D 모델을 쓴다면 glTF + Draco/meshopt, 텍스처는 KTX2 또는 webp. A안 유리판은 프리미티브(`RoundedBox`)라 모델 파일이 필요 없다.
- **basePath:** GitHub Pages 경로가 `/portfolio/`이므로 텍스처와 env HDR 경로에 basePath를 붙인다. `envPreset`은 drei가 외부 CDN에서 HDR을 받아오므로, 오프라인이나 CDN 차단에 대비해 HDR을 `public/`에 셀프호스트하는 것을 권장한다(구현 시 shadergradient 내부 동작 확인).
- **폴백:** WebGL을 지원하지 않거나 컨텍스트를 잃으면 CSS 배경과 정적 이미지로 대체한다. JS가 꺼져 있어도 모든 텍스트와 링크가 보여야 한다.

---

## 8. 다음 구현 단계에서 하지 말 것

- 사이트를 Viscose 링 인트로로 시작하지 않는다. 첫 화면은 히어로다.
- 프리로더, "Enter" 입장 게이트, 사운드 토글을 넣지 않는다.
- 가짜 통계 스트립, 숫자 카운트업 배지, 아이브로우 라벨, 대문자 자간 라벨, 가운뎃점 메타 문자열, 장식 화살표, 상태 점을 넣지 않는다.
- "Roughly designed in…", "Scroll to explore" 같은 시스템 안내 문장을 넣지 않는다.
- 템플릿형 헤더(좌 로고, 중앙 내비, 우 버튼)를 쓰지 않는다. 우측 프로젝트 목록과 위치가 겹치지 않게 내비는 최소화한다.
- 보라-핑크/보라-파랑 그라디언트, Inter와 블러만으로 멋있어 보이게 꾸미지 않는다.
- 수치를 만들어 내지 않는다. 보류 수치(캐시 80%/약 6분의 1, 전환 9배/10배, 프리렌더링 9,000/10,000페이지, 온보딩 60%/75%, 롯데 FCP)는 쓰지 않는다. "2s→200ms"는 "측정 환경 [ ]" 표기와 함께만 쓴다. 롯데 역할은 "프론트엔드 공통 담당"이다.
- 3D 안에만 텍스트를 두지 않는다. 모든 정보는 HTML에도 있어야 한다.
- 색만으로 활성 상태를 표시하지 않는다. 포커스 링을 지우지 않는다. 터치 타깃은 24×24px 이상(WCAG 2.2 2.5.8)으로 한다.
- `transition: all`을 쓰지 않고, `width`/`height`/`top`/`left`를 애니메이션하지 않는다. `100vw`를 쓰지 않는다(`overflow-x: clip`).
- `pnpm add lenis` 같은 의존성 추가는 사용자 승인 후에만 한다. main에 직접 커밋하거나 push하지 않는다. push는 명시적 요청이 있을 때만 한다.
- `docs/experience-master.md`, `docs/qa-report.md`를 수정하지 않는다.

---

## 9. 스크린샷

저장 위치 `/workspace/portfolio-shots/redesign-refs/` (Playwright chromium, 1440×900, 첫 화면). 사용자 파일 `user-reference-layout.png`는 그대로 두었다.

| 파일 | 대상 | 상태 |
|---|---|---|
| `01-reelfolio-home-1440-fold.png` | https://reelfolio.io | 성공. 블랙프라이데이 배너 포함 |
| `02-reelfolio-viscose-preview-1440-fold.png` | Viscose 미리보기 포스터 webp(CDN) | 성공. "Works '26" 썸네일 링 + 우측 목록 정지 프레임. 이미지 원본을 브라우저에 띄운 것이라 회색 여백이 있음 |
| `03-shadergradient-1440-fold.png` | https://shadergradient.co | 성공(WebGL은 swiftshader로 렌더) |
| `04-lusion-1440-fold.png` | https://lusion.co | 성공(헤드리스 GPU라 실제보다 품질이 낮을 수 있음) |
| `05-robin-noguier-1440-fold.png` | https://robin-noguier.com | 성공(작업 슬라이더 상태로 캡처됨) |
| `06-dennissnellenberg-1440-fold.png` | https://dennissnellenberg.com | 성공(프리로더가 지난 뒤의 히어로) |
| `07-igloo-inc-1440-fold.png` | https://igloo.inc | 성공. 모서리 텍스트는 디코드 효과 도중이라 깨져 보임 |
| `user-reference-layout.png` | 사용자 제공 | 원본 유지(수정 안 함) |

봇 차단이나 빈 껍데기 페이지는 없었다. 스크롤 후 상태(프로젝트 카드 전환 등)는 캡처하지 않았다.

---

## 10. 불확실한 점

- Viscose는 영상 템플릿이라 "스크롤 동작"의 원본이 없다. 6장의 scrub, 클릭 스크롤, 모바일 동작은 영상을 웹으로 옮긴 해석이다.
- `reelfolio.io/dashboard?template=ViscoseTemplate`이 로그인 없이 편집되는지는 확인하지 않았다.
- 레퍼런스별 "기법"은 겉으로 보이는 모습과 공개 정보로 추정한 것이다.
- 업무 프로젝트 카드 이미지의 출처와 권리, 금융 화면 노출 가능 여부는 사용자 확인이 필요하다.
- 개인 프로젝트 2건(실시간 경매, glimpse-of-epiphany)과 Pay2.0의 기간은 데이터에 없어 `[ ]`로 둔다.
- Lenis 미설치. GSAP ScrollToPlugin과 ScrollSmoother가 설치된 GSAP 패키지에 포함되는지는 구현 시 확인한다.
- shadergradient에서 프로젝트별 색을 부드럽게 전환하는 방법(props 변경 시 transition 지원 여부, `enableTransition` 옵션)은 구현 시 확인한다.
