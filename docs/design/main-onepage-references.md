# 원페이지 메인 레퍼런스 조사

2026-11-30(Asia/Seoul) 조사. 목표는 채용 담당자가 메인 한 페이지만 보고 **프로젝트별 맡은 역할과 성과**를 빠르게 파악하게 하는 것이다. 아래 링크는 모두 조사 시점에 실제로 열린 페이지다(404·폐쇄 사이트는 제외: cassie.codes는 운영 종료 안내만 남아 제외, sj.land는 개발 포트폴리오가 아닌 근황 페이지로 바뀌어 제외).

## 1. 채용 담당자는 어떻게 훑어보는가 (근거 자료)

| 자료 | 핵심 내용 | 메인에 적용할 점 |
|---|---|---|
| [Ladders Eye-Tracking Study 2018 (Ladders 기사)](https://www.theladders.com/career-advice/why-do-recruiters-spend-only-7-4-seconds-on-resumes) · [보도자료](https://www.prnewswire.com/news-releases/ladders-updates-popular-recruiter-eye-tracking-study-with-new-key-insights-on-how-job-seekers-can-improve-their-resumes-300744217.html) | 초기 스크리닝 평균 **7.4초**. 리크루터는 **직함(job title)** 에 가장 오래 머물고, 왼쪽 열을 고르게 훑는다. 좋은 이력서는 상단 요약, 굵은 직함 + 불릿 성과(F/E 패턴), 단순한 레이아웃. 나쁜 이력서는 긴 문장·다단·여백 부족·키워드 나열. | 첫 화면에 이름·역할·한 줄 요약. 카드마다 **역할을 굵게, 왼쪽 정렬**. 성과는 짧은 단정문 불릿. 기술 태그는 나열하지 말고 프로젝트 문맥 안에. |
| [NN/g — F-Shaped Pattern of Reading](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/) | 서식 없는 글이면 사람은 F자로 훑어 오른쪽·아래 내용을 놓친다. 해법: 핵심을 앞 두 단락에, 정보량 큰 단어로 시작하는 제목, 작은 묶음을 테두리/배경으로 그룹화, 핵심 단어 굵게, 불릿, 정보가 담긴 링크 문구, 불필요한 내용 삭제. 다른 패턴으로 layer-cake(제목만 훑기), spotted(숫자·링크만 찾기)도 있다. | 카드 제목은 "회사 · 프로젝트"처럼 정보어로 시작. 수치는 배지로 분리(spotted 스캔 대응). 링크는 "자세히" 대신 "롯데호텔 사례 보기". |
| [NN/g — Scrolling and Attention (2018)](https://www.nngroup.com/articles/scrolling-and-attention/) | 시청 시간의 **57%가 첫 화면**, 74%가 처음 두 화면, 81%가 세 화면 안. 페이지 상위 20%에 42% 이상. 미니멀 디자인의 "가짜 바닥(false floor)"은 스크롤을 막는다. 주요 CTA는 첫 화면에. | 히어로를 `min-h-screen`으로 비우지 말고, 첫 화면 안에 핵심 성과 요약이 보이거나 걸쳐 보이게. 이력서·연락 CTA를 첫 화면에. |
| [NN/g — 5 Steps to Creating a UX-Design Portfolio](https://www.nngroup.com/articles/ux-design-portfolios/) | 채용 담당자 204명 설문. "문제, **내 역할**, 제약, 일정, 반복"을 보고 싶어 함. 포트폴리오를 끝까지 읽는 경우는 드물어 **스캔 가능해야** 한다. 독자가 가져갈 핵심 3가지를 먼저 정하라. | 메인에서 기억할 3가지를 정하고(공통 담당·구조 설계 / 성능·프리렌더링 / 교육·가이드) 그 순서로 섹션 배치. |
| [Slategit — Portfolio Website Examples by Tech Role (2026)](https://slategit.com/blog/portfolio-website-examples-by-tech-role-2026) | 첫 화면에 "무엇을 만드는지" 한 문장. 프로젝트는 3–5개(최대 7). 카드마다 문제·만든 것·결과. 형용사 대신 숫자. 연락은 한 번의 클릭. 프론트엔드는 라이브 링크·모바일 화면을 먼저 본다. | 공개 7개 중 업무 3–4개를 대표로 크게, 나머지는 작은 카드. 라이브 링크가 있는 카드는 링크를 먼저 노출. |

## 2. 사이트 레퍼런스

### A. 역할·성과 표기가 강한 사례 (메인 구조의 직접 참고)

1. **Brittany Chiang** — <https://brittanychiang.com>
   - 왜: 프론트엔드 원페이지의 사실상 표준. 왼쪽 고정 열(이름·직함·한 줄 소개·앵커 내비·소셜), 오른쪽에 About → Experience → Projects가 한 페이지로 이어진다.
   - 가져올 패턴: **히어로 요약**(이름 / Frontend Engineer / 한 줄), **경력 타임라인**(기간 · 직함 · 조직 → 2–3줄 설명 → 기술 태그 칩), 스크롤 위치에 따라 활성화되는 **앵커 내비게이션**, 하단 "전체 이력 보기" 링크.
2. **Shashi Lo** — <https://shashilo.dev/>
   - 왜: 프로젝트 카드마다 회사·연도 → Overview → **지표 배지 줄**(+20% Conversion 등) → **My Role** → Tech Stack 순서가 고정돼 있어 비교가 쉽다.
   - 가져올 패턴: **지표 배지**(숫자 + 짧은 라벨), "My Role" 소제목을 카드 안에 따로 둠, 카드 내부 정보 순서 고정.
   - 주의: 히어로의 카운트업 숫자(애니메이션 전 0 표시)는 스캔·접근성에 불리하므로 가져오지 않는다.
3. **Mukesh Patil — Projects** — <https://mukesh.work/projects>
   - 왜: "Professional Work / Shipped at day jobs"로 업무 프로젝트를 묶고, 카드마다 한 줄 문제 → **My Role** → 성과 불릿 3개 → 기술 태그.
   - 가져올 패턴: **업무/개인 구분 헤더**, 카드당 성과 불릿 최대 3개, 역할 문장을 동사로 시작.
4. **Mitesh Banka — Selected Product Work** — <https://www.miteshbanka.com/work/>
   - 왜: 번호 목록 형태로 "회사 · 제품 · 기간" → 결과 중심 제목 → **My role** → 큰 숫자 1개 + 설명.
   - 가져올 패턴: 카드당 **대표 수치 1개만 크게**, 제목을 결과 문장으로 씀.
5. **David A. George — Case study** — <https://davidageorge.me/work/real-estate-property-search/>
   - 왜: 상세 상단에 Company / My role / Results 3칸 메타를 먼저 보여주고 본문은 뒤로 미룬다.
   - 가져올 패턴: 카드 상단 **메타 3칸(회사 · 기간 · 역할)**, 상세 링크로 깊이 분리.
6. **Ankit Singh — Micro-Frontend Platform** — <https://ankitsinghmyself.vercel.app/case-study/micro-frontend-platform>
   - 왜: Module Federation 아키텍처 사례(케이뱅크와 유사 주제). Role / Company / Period 메타 → 문제 → 내 역할 → 제약 → 결정 → 트레이드오프 → 결과.
   - 가져올 패턴: 상세 페이지 구조, **트레이드오프** 절(케이뱅크의 "앱별 독립 배포는 실현하지 못함" 같은 솔직한 한계 기록과 잘 맞음).

### B. 톤·타이포·여백 참고 (미니멀·텍스트 우선)

7. **Paco Coursey** — <https://paco.me>
   - 왜: 텍스트만으로 구성된 빠른 원페이지. 이름 → 한 문장 소개 → Building / Projects / Writing / Now / Connect 섹션 라벨 + 한 줄 설명.
   - 가져올 패턴: 작은 회색 **섹션 라벨** + 한 줄 설명의 반복, 장식 없는 **Connect CTA**(이메일 한 줄).
8. **Emil Kowalski** — <https://emilkowal.ski>
   - 왜: 이름 · 직함 → Today(현재 상태) → Projects(이름 + 한 줄) → Writing. 정보 밀도가 높지만 여백 위계로 정리돼 있다.
   - 가져올 패턴: "Today"처럼 **현재 진행 프로젝트**를 맨 위에 짧게(우리은행 진행 중 표기에 적용), 프로젝트 이름 + 한 줄 설명 목록.
9. **Anthony Fu** — <https://antfu.me>
   - 왜: 소개 문단 안에서 직함·소속·대표 프로젝트를 인라인 링크로 바로 연결. 전체 목록은 별도 페이지.
   - 가져올 패턴: 히어로 한 줄 요약 안에 **대표 프로젝트명을 링크**로 넣어 바로 이동.
10. **Jahir Fiquitiva** — <https://jahir.dev>
    - 왜: 이름 · 국적 · **현재 직함과 소속**을 한 문장에, 아래에 번호 붙은 프로젝트 목록(이름 + 한 줄).
    - 가져올 패턴: 번호 목록으로 **프로젝트 개수를 한눈에** 보여줌.
11. **Lee Robinson** — <https://leerob.com>
    - 왜: 극단적으로 짧은 자기소개(직함·이전 소속·경력 축)와 글 목록만. "무엇을 하는 사람인가"를 2문장에 끝낸다.
    - 가져올 패턴: 히어로 한 줄 요약은 **2문장 이하**.
12. **Rauno Freiberg** — <https://rauno.me>
    - 왜: 한 문장 정체성 + 섹션 링크만으로 구성. 상호작용 디테일(호버·포커스)이 기술력 증거가 된다.
    - 가져올 패턴: 링크·칩의 **호버/포커스 상태 디테일**(13절 인터랙션 상태 기준과 연결). 화려한 히어로는 쓰지 않는다.

## 3. 패턴 정리 → 이 사이트에 적용

| 패턴 | 레퍼런스 | 적용 방식 (사실 근거: site-content-plan.md / projects.ts) |
|---|---|---|
| 히어로 요약 | Brittany Chiang, Lee Robinson, Jahir | 이름 · "Web Frontend Developer" · 2문장 이하 요약(롯데호텔·케이뱅크 프론트엔드 공통 담당). 연수(年數)는 근거가 없어 쓰지 않는다. |
| 첫 화면 CTA | NN/g Scrolling, Slategit | Primary 채움 버튼은 1개(이력서 또는 프로젝트 보기). 나머지는 보조 버튼·링크. |
| 핵심 성과 요약(지표 배지) | Shashi Lo, Mitesh Banka | 확정 수치만: 프리렌더링 처리량 250→2,000페이지/시간(약 8배, 상세 자료 기재 기준), 롯데호텔 링크 호버 프리로딩 화면 전환 2s→200ms(측정 환경: 브라우저 개발자 도구 네트워크 탭), 텐페이 연동 2026.10.26 오픈, 행사 이용자 약 150~200명(사용자 진술). 보류 수치는 넣지 않는다. |
| 프로젝트 카드: 회사·기간·역할·성과·기술 | Mukesh, David George, Shashi Lo | 카드 순서 고정: 회사·기간 → 프로젝트명 → **내 역할**(굵게) → 성과/행동 불릿 ≤3 → 기술 태그(≤6 + "+N") → "○○ 사례 보기". 기간 미확인은 표시하지 않음. |
| 업무 / 개인 구분 | Mukesh | "업무 프로젝트 5" / "개인 프로젝트 2(AI 공동 설계·바이브 코딩 명시)" |
| 경력 타임라인 | Brittany Chiang | 고용 회사가 시트에서 확인되지 않으므로 **회사 기준이 아니라 프로젝트 기간 기준** 타임라인으로 둔다. |
| 앵커 내비게이션 | Brittany Chiang | 헤더에 요약·프로젝트·기술·타임라인·연락 앵커. 고정 헤더 높이만큼 `scroll-padding-top`. |
| 연락 CTA | Paco, Emil | 페이지 끝에 이메일·GitHub·LinkedIn·이력서. |

## 4. 가져오지 않을 것

- 3D/게임형 히어로, 카운트업 애니메이션 숫자, 마키(무한 스크롤) 기술 로고 — 스캔 시간과 `prefers-reduced-motion`에 불리.
- "N years of experience", "Users impacted" 같은 근거 없는 총합 수치.
- 카드나 섹션 배경에 글래스 효과(13절: 글래스는 헤더·하단 바·모달만).

## 5. Canva 시안

- 데스크톱 시안(1366×768 내보내기, 레이아웃 기준): <https://canva.link/z44lau4ozhzoymd> · PNG `docs/design/canva-main-onepage-desktop.png`
- 모바일(390px) 시안은 만들지 못했다. Canva의 크기 조정은 데스크톱 레이아웃을 그대로 축소했고, 모바일용으로 새로 생성한 시안도 데스크톱 배치를 복사해 버려 쓸 수 없었다. 390px는 1열 스택(지표 2×2, 카드 1열)으로 코드에서 바로 구현했다.
- 시안 문구는 이 문서 3절과 site-content-plan.md의 확정 문구만 넣었다. 시안과 코드가 다르면 확정 문구, 1–12절 토큰, 13절 기준 순으로 우선한다.
