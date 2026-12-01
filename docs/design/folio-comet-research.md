# reelfolio Folio·Comet 템플릿 조사 메모

작성: 2026-11-30. 기술 섹션(Folio)과 핵심 성과 섹션(Comet)을 만들기 전에 확인한 내용이다.

## 확인한 URL

| 대상 | URL | 확인 방법 |
|---|---|---|
| 템플릿 목록 | https://reelfolio.io/templates | curl 200. 카드 12개(Folio, Hover, Comet, Loupe, Viscose, Slide, Snap, Reveal, Riffle, Rolodex, Stack Carousel, Orbit) |
| Folio 설명 | 같은 페이지 | "A folder spills your work into a grid, then fans it across a marquee." |
| Folio 미리보기 영상 | https://cdn.reelfolio.io/reelfolio-template-previews/folio-showreel-v2-720.mp4 | 내려받아(17.8초) ffmpeg로 16프레임을 뽑아 봄 |
| Comet 설명 | 같은 페이지 | "Each item arcs in, holds sharp at center, then flies up and off." |
| Comet 미리보기 영상 | https://cdn.reelfolio.io/reelfolio-template-previews/video_16_aq3jyw.mp4 | 내려받아(9.6초) 16프레임을 뽑아 봄 |

`https://reelfolio.io/dashboard`(에디터)는 열어 보지 않았다. 템플릿의 설정값(속도, 이징, 옵션)은 확인하지 못했다.

## 영상에서 본 것

Folio (정지 프레임 16장 기준):
- 밝은 바탕 가운데에 폴더 하나. 뒤판, 앞판, 이름표가 있고 종이 몇 장이 위로 삐져나와 있다.
- 폴더가 열리며 종이가 위로 올라오고, 내용물이 3×3 격자로 쏟아져 자리를 잡는다. 처음에는 조금씩 기울어 있다가 반듯해진다.
- 그중 하나가 화면을 채웠다가 다시 격자로 돌아가고, 마지막에는 가로 띠(마키) 두 줄로 흐른다.

Comet:
- 검은 바탕. 가운데 뒤에 큰 회색 글자(브랜드 이름)가 고정되어 있다.
- 카드가 아래에서 기울고 흐린 채(모션 블러) 올라와 가운데에서 반듯하고 또렷해진다. 그 뒤 위로 기울어지며 흐려져 빠져나간다. 화면에 또렷한 카드는 한 번에 한 장이다.

## 확인하지 못한 것

- 프레임 사이의 실제 움직임(이징, 속도 곡선, 정확한 궤적). 정지 프레임으로만 봤다.
- Folio에 폴더가 여러 개 쌓이는 장면은 영상에 없다. 영상의 폴더는 하나다.
- 둘 다 영상 템플릿이라 스크롤 동작의 원본은 없다.

## 해석해서 만든 부분

| 섹션 | 영상에서 가져온 것 | 해석·추가한 것 |
|---|---|---|
| 기술 `#skills` (Folio) | 폴더 조형(뒤판, 탭, 삐져나온 종이, 앞판), 열릴 때 종이가 올라오고 내용물이 폴더 쪽에서 기울어진 채 쏟아져 격자로 자리 잡는 것 | 폴더 4개를 서류철처럼 쌓고 스크롤로 하나씩 여는 것(사용자 요청). 열린 폴더의 앞판이 액센트 색이 되고 아래 폴더들이 밀려 내려가는 것. 내용물을 이니셜 원으로 둔 것. 전체 화면 확대와 마키는 쓰지 않았다 |
| 핵심 성과 `#summary` (Comet) | 뒤의 큰 고정 글자, 카드가 아래에서 기울고 흐린 채 들어와 가운데에서 또렷해졌다가 위로 빠지는 것, 한 번에 한 장 | 검은 바탕 대신 밝은 바탕 + 어두운 카드(바로 다음 프로젝트 섹션이 어두운 면이라 구분). 가운데 멈춤 구간의 길이, 휘는 정도, 마지막 카드는 날아가지 않고 남는 것 |

## 구현 값

- 기술: 섹션 높이 `(1 + 0.3 + 3 + 0.5) × 100svh`, 무대 고정, scrub 0.9, 폴더 위치로 스냅. 폴더 사이 가운데에서는 둘 다 닫힌다. 1024px 미만과 reduced-motion에서는 폴더 4개가 모두 열린 채 세로로 놓인다.
- 핵심 성과: 섹션 높이 `(1 + 0.4 + 3 + 0.5) × 100svh`, 무대 고정, scrub 0.9. 카드 간격의 22% 구간은 가운데에 멈춰 있다. 768px 미만과 reduced-motion에서는 카드 4장이 세로로 쌓인다.
- 배경 글자는 `KEY PERFORMANCES`, `TECH STACK`이고 `aria-hidden`이다. 섹션 제목은 "핵심 성과", "기술" 그대로다.
- 폴더 이름과 항목은 `skillGroups`의 `Frontend`, `구조·빌드`, `품질·문서`, `그 외` 그대로이고 재분류하지 않았다. 카드는 `keyResults` 4개 그대로다.
- 원 안의 글자는 로고가 아니라 이름에서 기계적으로 뽑은 이니셜이다(여러 낱말이면 첫 글자들, 한 낱말이면 앞 두 글자). 기존 `tech-icons.ts`의 아이콘은 외부 CDN 이미지라 쓰지 않았다.

## 성과 카드 차트 (Bklit UI)

조사:
- Bklit UI(https://ui.bklit.com)는 npm 패키지가 아니라 shadcn 레지스트리다(`https://ui.bklit.com/r/{name}.json`, 네임스페이스 `@bklit`). 소스 파일을 프로젝트로 복사해 넣는 방식이라 패키지 버전이 없다. 받은 날짜는 2026-11-30이다.
- 호환: 차트는 클라이언트 전용 SVG 컴포넌트이고, 의존 패키지 `motion` 14.14.0과 `@number-flow/react` 0.6.2의 peer가 React 18/19다. 서버 기능을 쓰지 않아 정적 export와 맞는다. 설치 후 `pnpm build`가 통과했다.
- 설치: `pnpm dlx shadcn@latest add @bklit/bar-chart`. 파일 71개(약 12,700줄)가 들어왔고 `src/shared/ui/bklit-charts/`로 옮겼다. 추가된 패키지는 `motion`, `@number-flow/react`, `d3-array`, `d3-scale`, `d3-shape`, `clsx`, `tailwind-merge`와 타입 패키지 `@types/d3-array`, `@types/d3-scale`, `@types/d3-shape`다.
- 설치 도구가 `app/globals.css`에 `--chart-*` 변수를 추가했다. 함께 넣은 `@custom-variant dark` 줄은 상세 페이지의 다크 모드 방식을 바꾸므로 지웠다.
- 외부 소스라 ESLint 검사에서 제외했다(`eslint.config.mjs`의 ignores).

쓰는 방식:
- Bklit의 `BarChart`와 `Bar`로 그림만 그리고 Bklit 자체 애니메이션은 끈다(`animate={false}`, `animationDuration={0}`).
- 막대가 자라는 것과 숫자가 올라가는 것은 GSAP 타임라인이 하고, 카드가 가운데로 오는 정도에 진행도를 맞춘다. reduced-motion과 768px 미만에서는 최종 값이 그대로 보인다.
- 숫자와 이름은 DOM 텍스트이고 SVG는 `aria-hidden`이다.

카드별 차트 (사양은 `src/widgets/home/model/result-charts.ts`):

| 카드 | 차트 | 쓰는 숫자 |
|---|---|---|
| 250 → 2,000 | 세로 막대 2개(이전, 이후), 단위 "페이지/시간" | 250, 2,000 |
| 2s → 200ms | 세로 막대 2개(이전, 이후). 2s를 2,000ms로 환산해 같은 축에 놓음. 차트 바로 아래에 "※ 측정 환경 [ ]" | 2s, 200ms |
| 2026.10.26 | 차트 없음(날짜 하나) | |
| 약 150~200명 | 가로 범위 막대(150까지 진하게, 200까지 옅게). 아래에 "※ 사용자 진술" | 150, 200 |

중간 값이나 추이선은 만들지 않았다. `keyResults`에 없는 수치는 쓰지 않았다.
