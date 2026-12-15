# Portfolio Rules

포트폴리오 디자인 톤앤매너, 금지 사항, 콘텐츠 작성 규칙

## Design Guideline

이 문서는 포트폴리오 프로젝트의 디자인 가이드라인을 정리합니다.
전체 톤앤매너는 **미니멀하고 차분한(calm & peaceful)** 느낌을 추구합니다.

---

### 1. 컬러 시스템

Tailwind CSS 4의 `@theme` 디렉티브로 CSS 변수를 선언합니다. 페이지 유형별 테마 정책은 다음과 같습니다.

- **메인 페이지(`/`)**: OS 다크모드(`prefers-color-scheme: dark`) 여부와 무관하게 밝은 팔레트(`.theme-main`, 캔버스 `#ecebe6` · 슬레이트 `#2a2d34`)로 라이트·다크 동일하게 고정합니다.
- **상세 페이지(`/projects/[slug]` 등)**: `prefers-color-scheme: dark`에서 `:root` 오버라이드로 슬레이트 다크 팔레트로 전환하여 라이트·다크를 구분합니다.

#### 포인트 컬러 (상세 페이지 기준)

| 이름 | Light | Dark | 용도 |
|------|-------|------|------|
| **Primary** (Blue) | `#2563eb` | `#82aaff` | CTA, 링크, 포커스 링, 선택 영역, 배지 |
| **Secondary** (Green) | `#10b981` | `#34d399` | 성공 상태, 보조 강조 |
| **Warning** (Orange) | `#f97316` | `#fb923c` | 주의, 경고 강조 |

각 포인트 컬러는 `light`, `dark` 변형을 가집니다 (예: `primary-light`, `primary-dark`).
다크모드에서는 어두운 배경 위 AA 이상 대비를 확보하도록 밝은 값으로 시프트합니다.

#### 배경 & 표면 (상세 페이지 기준)

| 토큰 | Light | Dark | 용도 |
|------|-------|------|------|
| `background` | `#ffffff` | `#14161a` | 페이지 배경 |
| `surface` | `#ffffff` | `#1c1f26` | 카드, 사이드바 배경 |
| `surface-elevated` | `#fafafa` | `#242830` | 섹션 배경 (짝수 섹션 교차용) |

#### 텍스트 계층 (상세 페이지 기준)

| 토큰 | Light | Dark | 용도 |
|------|-------|------|------|
| `foreground` | `#0f0f0f` | `#f1f2f5` | 제목, 강조 텍스트 |
| `subtle` | `#64748b` (slate-500) | `#a8b0be` | 본문, 부가 설명 |
| `tertiary` | `#94a3b8` (slate-400) | `#7c8596` | 플레이스홀더, 카피라이트, 비활성 아이콘 |
| `muted` | `#cbd5e1` (slate-300) | `#4d5565` | disabled 상태 |

텍스트 계층은 쿨톤(slate) 계열로 통일하여 차분한 느낌을 유지합니다.

#### 보더 (상세 페이지 기준)

| 토큰 | Light | Dark | 용도 |
|------|-------|------|------|
| `border` | `#e5e5e5` | `#2e333e` | 기본 경계선 |
| `border-light` | `#f5f5f5` | `#222630` | 보조 경계선 |

---

### 2. 타이포그래피

#### 폰트 스택

```
Inter (영문) → Pretendard (한글) → system-ui → sans-serif
```

- **Inter**: Google Fonts CDN, `--font-inter` CSS 변수
- **Pretendard**: 로컬 woff2 (400, 500, 600, 700), `--font-pretendard` CSS 변수, `display: swap`

#### 기본 설정

| 속성 | 값 |
|------|-----|
| 기본 font-weight | 400 |
| line-height | 1.6 |
| letter-spacing | -0.01em |
| antialiasing | `antialiased` (Tailwind) |

#### 텍스트 크기 용도

| 크기 | 용도 |
|------|------|
| `text-xs` (12px) | 태그, +more 카운트, 캡션 |
| `text-sm` (14px) | 부가 정보, 링크, 메타데이터 |
| `text-base` (16px) | 본문, 카드 제목 (sm) |
| `text-lg` (18px) | 카드 제목 (featured) |
| `text-xl` ~ `text-2xl` | 섹션 부제목, MDX h3 |
| `text-3xl` ~ `text-5xl` | 페이지 제목 (반응형) |

---

### 3. 간격 & 레이아웃

#### 간격 토큰

| 토큰 | 값 | 용도 |
|------|-----|------|
| `--spacing-section` | `6rem` (96px) | 섹션 간 상하 패딩 |
| `--spacing-container` | `1.5rem` (24px) | 컨테이너 좌우 패딩 |

#### 컨테이너

```
max-width: 1200px, 좌우 auto margin, padding: 1.5rem
```

#### 그리드 시스템 (프로젝트 섹션)

```
grid-cols-1 → md:grid-cols-3, gap-6, auto-rows-fr
```

- `size: "sm"` → `col-span-1` (1x1)
- `size: "md"` → `md:col-span-2 md:row-span-2` (2x2, featured)

---

### 4. 모서리 둥글기 (Border Radius)

| 토큰 | 값 | 용도 |
|------|-----|------|
| `radius-xs` | 4px | 인라인 코드 |
| `radius-sm` | 6px | 태그 |
| `radius-md` | 8px | 입력 필드 |
| `radius-lg` | 10px | 작은 카드 |
| `radius-xl` | 12px | 프로젝트 카드, 이미지 컨테이너 |
| `radius-2xl` | 16px | 모달, 큰 카드 |

---

### 5. 그림자 (Shadows)

라이트 모드는 낮은 불투명도(3~15%), 다크모드는 높은 불투명도(10~40%)로 설정합니다.

| 토큰 | 용도 |
|------|------|
| `shadow-xs` | 미세한 분리감 |
| `shadow-sm` | 기본 카드 |
| `shadow-md` | 호버 전 중간 강조 |
| `shadow-lg` | 헤더, 호버된 카드 |
| `shadow-xl` | 프로젝트 카드 호버 |
| `shadow-2xl` | 모달, 오버레이 |

---

### 6. 전환 효과 (Transitions)

| 토큰 | 값 | 용도 |
|------|-----|------|
| `duration-fast` | 150ms ease | 아이콘 색상, 링크 hover |
| `duration-normal` | 250ms ease | 카드 hover, 배경 전환 |
| `duration-slow` | 350ms ease | 이미지 확대, GIF 크로스페이드 |

**Easing**: 기본 `ease`, 스크롤 애니메이션은 `cubic-bezier(0.16, 1, 0.3, 1)` (Apple 스타일 decelerate)

---

### 7. 인터랙션 패턴

#### 프로젝트 카드 호버

```
hover:scale-[1.02]           /* 살짝 확대 */
hover:shadow-xl              /* 그림자 강조 */
hover:border-primary/30      /* 보더에 primary 틴트 */
hover:shadow-primary/10      /* primary 컬러 글로우 */
```

- **GIF 없을 때**: 썸네일 이미지 `scale-105` 확대 (transition-transform)
- **GIF 있을 때**: 정적 이미지 → GIF 크로스페이드 (transition-opacity)
- **모바일**: GIF 직접 재생 (호버 불가 환경)
- "View Project" 텍스트: `text-primary` 전환 + 화살표 `translate-x-1`

#### 기술 스택 아이콘

- **기본 상태**: `text-tertiary` 색상으로 통일 (톤앤매너 일관성)
  - devicon (img): CSS `mask-image`로 `bg-tertiary` 단색 적용
  - react-icons (svg): `text-tertiary` 클래스
- **호버 상태**: 원본 브랜드 컬러로 전환
  - devicon: 숨겨둔 원본 이미지 `opacity-100`으로 노출
  - react-icons: CSS 변수 `--brand-color`로 색상 전환

#### 헤더

- 스크롤 감지 기반 show/hide (히어로 영역 50% 이후부터)
- 배경 불투명도: 스크롤 위치에 비례하여 0→1 (liquid-glass 효과)
- 모바일: Radix Dialog 기반 풀스크린 메뉴

#### 스크롤 등장 애니메이션

Intersection Observer 기반 `scroll-fade-in` 클래스:

| 클래스 | 이동 거리 | 지속 시간 | 용도 |
|--------|-----------|-----------|------|
| `scroll-fade-in-fast` | 40px | 0.8s | 작은 요소 |
| `scroll-fade-in` | 50px | 1.2s | 기본 섹션 |
| `scroll-fade-in-slow` | 70px | 1.5s | 큰 블록 |

---

### 8. 글래스모피즘 (Liquid Glass)

iOS 위젯 스타일의 유리 효과:

```css
backdrop-filter: blur(50px) saturate(200%);
border: 1px solid rgba(255, 255, 255, 0.5);     /* Light */
border: 1px solid rgba(255, 255, 255, 0.2);     /* Dark */
box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1),
            inset 0 1px 0 rgba(255, 255, 255, 0.4);
```

- `.liquid-glass`: 기본 유리 효과 (헤더 등)
- `.liquid-glass-primary`: Primary 컬러 틴트 유리 효과

---

### 9. 그라데이션 텍스트

| 클래스 | 방향 | 컬러 | 용도 |
|--------|------|------|------|
| `text-gradient` | 135deg | primary → secondary | 범용 강조 |
| `text-gradient-primary` | 90deg | foreground → primary-dark → primary → primary-light | 히어로 타이틀 |

다크모드에서 `text-gradient-primary`는 밝은 → 어두운 순서를 반전하여 가독성을 유지합니다.

---

### 10. MDX 콘텐츠 타이포그래피

`.mdx-content` 래퍼 안에서의 스타일:

| 요소 | 스타일 |
|------|--------|
| `h2` | `text-2xl font-bold`, 하단 `border-border`, `mt-12 mb-4` |
| `h3` | `text-xl font-semibold`, `mt-8 mb-3` |
| `p` | `text-subtle`, `leading-relaxed`, `my-4` |
| `ul/ol` | `list-disc/decimal`, `pl-6`, `space-y-2` |
| `a` | `text-primary`, `underline decoration-primary/30`, 외부 링크 `target="_blank"` |
| `blockquote` | `border-l-4 border-primary/30`, `italic text-subtle` |
| `code` (인라인) | `bg-foreground/5`, `rounded`, `font-mono text-sm` |
| `pre` | `border border-border`, `bg-surface-elevated`, `rounded-lg` |
| `table` | `border-collapse`, `text-sm`, thead `font-semibold text-foreground` |

#### 커스텀 MDX 컴포넌트

| 컴포넌트 | 용도 | 변형 |
|----------|------|------|
| `HighlightBox` | 강조 박스 | `info` (primary), `warning` (warning), `success` (secondary) |
| `ArchitectureImage` | 다이어그램 이미지 + 캡션 | — |
| `ResultCard` | 성과 수치 강조 카드 | — |
| `MermaidDiagram` | Mermaid 다이어그램 → SVG | — |

---

### 11. 반응형 브레이크포인트

Tailwind CSS 기본 브레이크포인트를 사용하며, JS에서는 `useBreakpoint` 훅으로 접근합니다.

| 브레이크포인트 | 값 | 주요 변화 |
|----------------|------|-----------|
| `sm` | 640px | — |
| `md` | 768px | 그리드 3열, GIF 호버 활성화, 기술 아이콘 6개 |
| `lg` | 1024px | 상세 페이지 3열 그리드 (본문 2:사이드바 1) |
| `xl` | 1280px | — |

#### 기술 스택 아이콘 표시 개수

| 화면 | sm 카드 | md (featured) 카드 |
|------|---------|---------------------|
| < md | 3개 | 3개 |
| >= md | 3개 | 6개 |

---

### 12. 접근성

- `::selection`: primary 컬러 배경 + 흰색 텍스트
- `:focus-visible`: 2px solid primary, offset 2px
- `SkipLink`: 키보드 네비게이션용 콘텐츠 건너뛰기 링크
- `aria-label`, `aria-hidden`: 장식 요소와 인터랙티브 요소 구분
- `role="region"`, `role="list"`: 시맨틱 역할 명시
- 이미지: `alt` 텍스트, `loading="lazy"`

---

### 13. 디자인 리뷰 기준 (외부 스킬 정리)

2026-11-30(Asia/Seoul)에 아래 4개 공개 스킬을 읽고, 이 사이트(Next.js 15 정적 export, Tailwind, GSAP, Radix)에 바로 쓸 규칙만 정리했다. 원문·라이선스는 `docs/design/references/`를 본다. **1–12절에 이미 있는 토큰과 패턴이 우선**이며, 충돌하면 기존 값을 유지한다.

**출처**

- Apple Look — [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) (MIT)
- Better Interface — [jakubkrehel/skills/better-interface](https://github.com/jakubkrehel/skills/tree/main/skills/better-interface) (MIT). 도메인 규칙은 같은 저장소의 `better-accessibility`, `better-layout`, `better-typography`, `better-colors`, `better-ui`, `better-motion`, `better-writing`을 함께 읽었다.
- Apple Design by Emil Kowalski — [emilkowalski/skills/apple-design](https://github.com/emilkowalski/skills/tree/main/skills/apple-design) (MIT). 성능 관련은 같은 저장소의 `animation-performance`를 참고했다.
- Superfuture Design Review — [Superfuture/design-review](https://github.com/Superfuture/design-review). GitHub에 SPDX 라이선스가 없고 LICENSE 파일도 없다. README 하단에 "MIT © Joey Primiani"만 있어 원문은 저장하지 않고 요약만 두었다.

웹 포트폴리오에는 Apple 네이티브 관례(탭 바, 메뉴 바, 시스템 폰트를 기본으로 쓰기 등)는 적용하지 않는다. 접근성, 타이포, 컬러, 레이아웃, 모션, 글래스 같은 기반 원칙만 가져온다.

#### 기존 규칙과 다른 점 (기존 값 유지)

- **자간.** 이 사이트 기본은 `letter-spacing: -0.01em`이다. 스킬들은 크기별로 다르게 주라고 한다(큰 제목 `-0.01em`~`-0.02em`, 본문 `0`, 작은 대문자 라벨 `+0.05em`). 전역 토큰은 바꾸지 않는다. 새로 짜는 대형 타이틀만 `-0.02em`까지 조이는 것은 허용한다.
- **행간.** 기본 `line-height: 1.6`을 유지한다. 스킬 권고는 디스플레이 1.1(또는 1.0–1.2), 제목 1.2–1.3, 본문 1.5–1.6이다. 짧은 페이지 타이틀에만 더 타이트한 행간을 쓸 수 있다. 세 줄 이상 본문은 1.4 미만으로 줄이지 않는다.
- **스크롤 등장 시간.** 기존 `scroll-fade-in` 0.8s / 1.2s / 1.5s를 유지한다. Superfuture는 입장 모션을 300–500ms로 보지만, 이미 정한 사이트 언어가 우선이다.
- **이징 토큰.** `duration-fast|normal|slow`의 `ease`와 스크롤용 `cubic-bezier(0.16, 1, 0.3, 1)`를 유지한다. 새로 만드는 입장/퇴장만 ease-out과, 입장보다 짧은 퇴장을 쓴다.
- **폰트.** Inter + Pretendard를 유지한다. Emil 스킬의 "시스템 폰트를 기본으로"는 적용하지 않는다.
- **글래스.** 기존 `.liquid-glass`의 `blur(50px) saturate(200%)`를 유지한다. 블러 *값 자체*를 애니메이션할 때만 20px 미만으로 둔다(Emil `animation-performance`).
- **대비 임계값.** 웹이므로 WCAG 2.2 AA를 쓴다(본문 4.5:1, 큰 텍스트 24px 또는 약 19px bold 이상은 3:1, UI·아이콘 3:1). Apple HIG의 "17pt 이하는 4.5:1, 18pt 또는 bold는 3:1"은 네이티브 기준이라 여기서는 쓰지 않는다.

#### 타이포그래피

- 위계는 크기와 무게로 만든다. 18px 미만에서 weight 100–300(thin/light)은 쓰지 않는다. 캡션은 가급적 12px 미만으로 내리지 않는다.
- 긴 MDX 본문은 한 줄 약 45–75ch(목표는 60–75자 분량)를 넘기지 않게 줄 길이를 제한한다.
- 제목은 `text-wrap: balance`, 본문 단락은 `pretty`. UI 텍스트에 `justify`를 쓰지 않는다.
- 타이머, 성과 수치(`ResultCard`), 표의 숫자 열은 `tabular-nums`.
- `font-size`는 `rem`, `line-height`는 단위 없는 값. 모바일 입력 필드 글자 크기는 16px 이상(iOS 자동 줌 방지).
- `truncate`나 `line-clamp`로 자른 값에는 전체를 볼 방법(상세 페이지, 키보드로 열리는 툴팁)이 있어야 한다.

#### 간격·레이아웃

- 그룹 안 간격의 최소 2배를 그룹 사이에 둔다. 구분선보다 여백으로 먼저 묶는다.
- 같은 열·행은 공유 가장자리에 맞춘다. 1–2px 어긋난 정렬은 결함이다.
- 한 뷰의 강조 CTA는 하나다. Primary 색 채우기는 그 하나에만 쓴다.
- 본문과 컨트롤은 컨테이너 여백과 safe area 안에 두고, 이미지나 배경만 가장자리까지 밀어낸다. 고정 헤더·하단 바가 있으면 `scroll-padding`을 그 높이만큼 넣어 앵커와 포커스가 가리지 않게 한다.
- 320px 너비와 200% 줌에서 가로 스크롤, 겹침, 잘림이 없어야 한다. `width: 100vw` 대신 `100%`, 모바일 전체 높이는 `100dvh`.
- 화면 밖·접힌 콘텐츠에는 "더 있다"는 시각 단서가 필요하다.

#### 컬러

- 의미는 색만으로 전달하지 않는다. 아이콘, 라벨, 밑줄 중 하나를 함께 쓴다.
- 컴포넌트는 시맨틱 토큰만 쓰고 hex를 직접 넣지 않는다. 보더 토큰을 텍스트에, 텍스트 토큰을 배경에 빌리지 않는다.
- Primary는 CTA, 링크, 포커스에만 쓴다. 한 화면에서 채워진 Primary 버튼은 하나다.
- 라이트/다크 모두에서, 텍스트가 실제로 얹힌 배경을 기준으로 대비를 잰다. `bg-primary/30`처럼 알파가 있으면 합성된 색으로 계산한다.
- 외형 전환은 `prefers-color-scheme`만 따른다. 앱 전용 다크모드 토글은 추가하지 않는다(현재 구현과 같음).
- `prefers-contrast: more`에서는 배경을 더 불투명하게, 보더를 더 분명하게 둔다.

#### 모션·애니메이션

이 사이트의 모션 스택은 CSS 트랜지션, GSAP, 기존 `scroll-fade-in`이다. Motion/Framer 스프링 라이브러리를 새로 넣지 않는다.

- 자주 일어나는 상호작용(호버, 링크 색, 아이콘)은 150ms 이하이고 `opacity` / `color` / `transform`만 바꾼다. 기존 `duration-fast`와 맞다.
- 모달·패널처럼 큰 면은 350–450ms, 퇴장은 입장보다 짧게.
- 제스처로 잡는 UI가 생기면 고정 `@keyframes` 대신 현재 화면 값에서 이어지는 GSAP 트윈을 쓰고, 애니메이션 중에 입력을 잠그지 않는다. 기본은 바운스 없음. 튕김은 플릭·드래그 해제에만.
- 버튼 누름 피드백은 pointer-down에서 즉시. 스케일은 약 `0.96`–`0.97`, 100–150ms ease-out. disabled는 스케일하지 않는다.
- 입장과 퇴장은 같은 경로를 쓴다. 팝오버·메뉴의 `transform-origin`은 트리거에 둔다(Radix가 주는 origin 변수).
- `transition: all`은 쓰지 않는다. 기본은 `transform`과 `opacity`. `will-change`는 첫 프레임이 끊기거나 1px 점프가 실제로 보일 때만 넣는다.
- **`prefers-reduced-motion: reduce`.** 슬라이드, 스케일, 패럴랙스, GSAP/`scroll-fade-in`의 이동은 약 200ms opacity 크로스페이드로 바꾸고 오버슈트는 제거한다. 의미는 모션만으로 전달하지 않는다. `ImageSlider`는 이미 이 쿼리를 쓰므로, 같은 패턴을 전역으로 넓힌다.
- **`prefers-reduced-transparency: reduce`.** `.liquid-glass`는 블러를 끄고 불투명 배경으로 대체한다.

#### 인터랙션 상태

- 모든 인터랙티브 요소에 hover(`@media (hover: hover)` 또는 Tailwind 4 `hover:`), `:focus-visible`, `:active`, disabled가 있어야 한다. `outline: none`만 두고 대체 링이 없으면 결함이다. 기존 포커스 링(2px solid primary, offset 2px)을 유지하되, 인접 배경 대비 3:1을 확인한다.
- 로딩, 빈 상태, 에러를 해피패스와 같이 설계한다. 에러는 원인과 다음 행동을 말하고, "Oops"나 느낌표만 두지 않는다. CTA 문구는 동작을 동사로 적는다.
- 터치 타깃은 44×44px을 목표로 하고, WCAG 2.5.8 하한은 24×24px이다. 타깃이 겹치면 안 된다.
- 아이콘만 있는 컨트롤에는 동작 이름 `aria-label`(예: "메뉴 닫기"). 장식 이미지는 `alt=""`.
- 모바일 메뉴 등 오버레이는 Radix Dialog가 포커스 트랩, Escape, 트리거 복귀를 처리하게 둔다. 스크롤 가능한 오버레이에는 `overscroll-behavior: contain`.

#### 글래스 (8절 보강)

- 글래스는 떠 있는 기능 층(헤더, 하단 바, 모달)에만 쓴다. 카드, 본문, 섹션 배경에 `.liquid-glass`를 깔지 않는다.
- 글래스 위에 글래스를 쌓지 않는다.
- 글래스 위 텍스트는 대비를 높이고, 색은 솔리드 층에 둔다.

#### 2단계·4단계 체크리스트

구현이 끝난 2단계와 QA 4단계에서 아래를 확인한다. 숫자는 추정하지 말고 측정한다. 둥근 모서리, 그림자, 톤처럼 취향에 가까운 값은 1–12절을 따르고, 아래 실패만 이슈로 올린다.

리뷰는 짧게, 중요한 것부터 적는다. 각 항목은 What / Why / Fix(구체적 값). 심각도는 Blocking(사용 불가 또는 WCAG AA 실패) → Important → Polish. 잘된 점 2–4개와, 가장 먼저 고칠 한 가지를 남긴다. 고칠 때는 삭제 → 네이티브/Radix → 기존 토큰 → 값 수정 → 새 토큰 추가 순으로 가장 싼 수리를 고른다.

**Blocking으로 볼 것**

- 접근 가능한 이름이 없는 컨트롤
- 포커스 링이 없거나, 포인터로만 되고 키보드로 갈 수 없는 경로
- `prefers-reduced-motion`을 무시하는 이동·자동 재생
- 320px 또는 200% 줌에서 잘리거나 겹치거나 가로 스크롤
- 본문·컨트롤 텍스트 대비 미달
- 색만으로 상태를 전달
- 파괴적 동작에 확인이나 실행 취소가 없음
- 고정 헤더·하단 바가 본문이나 포커스를 가림
- SkipLink 대상 `id`가 없는 페이지

**이어서 확인할 것**

- [ ] 첫 시선과 Primary CTA가 분명한가
- [ ] 타입 크기가 2절 용도표를 벗어난 임의 값이 아닌가
- [ ] MDX 본문 줄 길이, 제목 wrapping, 수치 `tabular-nums`
- [ ] 간격이 `--spacing-section` / `--spacing-container`와 4/8 계열을 따르는가
- [ ] 메인은 라이트·다크 동일하게 유지되고, 상세는 라이트·다크 모두에서 대비와 가독성이 되는가
- [ ] 모션에 목적이 있는가, `transition: all`이 없는가, 입력을 막지 않는가
- [ ] hover / focus-visible / active / disabled / loading / empty / error가 있는가
- [ ] 터치 타깃 44px, 시맨틱 헤딩·랜드마크, 이미지 alt
- [ ] 390px·1440px(및 320px)에서 겹침과 가로 스크롤이 없는가
- [ ] CTA 문구가 동작을 설명하는가
- [ ] 색·타입·간격·radius·shadow 토큰을 재사용하는가

## 분석(Analytics) 규칙

- **성능**: FCP·LCP·TBT를 떨어뜨리면 안 된다. SDK는 window `load` + idle 이후 동적 import로만 불러오고, 첫 로드 번들에 SDK를 포함하지 않는다.
- **구조**: 컴포넌트는 `@/shared/lib/analytics`의 `trackEvent`/훅/`analyticsAttrs`만 사용한다. SDK import는 `adapters/<도구>.ts` 한 파일에서만 한다.
- **교체**: 도구 교체는 어댑터 파일 추가 + `config.ts` PROVIDERS 한 줄 + `NEXT_PUBLIC_ANALYTICS_PROVIDER` 변경으로 끝나야 한다.
- **전송 조건**: 허용 호스트(`kingkiboots.github.io`)에서만 전송한다. QA는 `localStorage["analytics:force"]="1"`로 우회한다.
- **개인정보**: identify 금지(익명). 세션 녹화는 기본 꺼짐이며, 켜면 입력을 마스킹한다.

## SEO와 GEO 기준

2026-12-15(Asia/Seoul)에 사용자가 승인한 기본값과 이후 확인된 사실을 기준으로 정리했다. 대상은 Next.js 15 정적 export(`output: 'export'`)로 GitHub Pages의 `/portfolio` 하위 경로에 배포되는 이 사이트다.

### 주소와 메타데이터

- 기준 주소는 `https://kingkiboots.github.io/portfolio/`다. 커스텀 도메인은 쓰지 않는다.
- 모든 페이지에 canonical을 절대 주소로 두고 끝에 `/`를 붙인다(`trailingSlash: true`와 맞춘다). 예: `https://kingkiboots.github.io/portfolio/projects/kbank-admin-portal/`.
- 루트 레이아웃에 `metadataBase`를 `https://kingkiboots.github.io/portfolio/`로 둔다.
- 페이지마다 고유한 title과 description을 둔다. 값은 구현 시점 콘텐츠 최종본(`src/features/project-card/data/project-seo.ts`와 app 메타데이터에 반영됨)을 따른다.
- 홈 description에는 롯데호텔 프리렌더링 처리량 "250에서 2,000" 수치를 넣지 않는다. 본문에는 단서("상세 자료 기재 기준")와 함께 그대로 둔다.
- 2022년에서 2023년 학습 프로젝트 6개(E4 실습 3개, Game Matching Site, Ho Eat, Mr.강 & Ms.고)는 색인에 남긴다. noindex를 넣지 않고 sitemap에 포함한다.
- 기존 `pofol-verify` 메타는 유지한다.

### 공유 이미지

- 공유 이미지는 메인 화면 캡처 1200×630 PNG를 `public/og/og-default.png`에, 상세는 `public/og/projects/<slug>.png`(각 프로젝트 기존 썸네일을 1200×630으로 맞춘 파일)에 두고 `openGraph.images`로 지정한다. 프로필 사진은 쓰지 않는다.
- `opengraph-image.tsx`, `opengraph-image.png` 같은 파일 규약은 쓰지 않는다. basePath `/portfolio`가 두 번 붙어 주소가 깨진다.
- 상세 페이지의 `generateMetadata`에서 `openGraph`를 따로 정의하면 레이아웃의 공유 이미지를 물려받지 않는다. 상세에서도 `images`를 다시 적는다.

### GitHub Pages 제약

- `sitemap.ts`, `robots.ts`는 `export const dynamic = "force-static"`을 넣어야 정적 빌드가 된다.
- 크롤러는 `robots.txt`를 도메인 루트(`https://kingkiboots.github.io/robots.txt`)에서만 읽는다. `/portfolio/robots.txt`는 읽히지 않는다. 지금은 루트가 없어 모든 크롤러에 열려 있고, 노출이 목적이므로 그대로 둔다.
- `/portfolio/sitemap.xml`은 `/portfolio/` 아래 주소에 유효하다. Search Console과 네이버 서치어드바이저 등록은 사용자가 나중에 진행한다.

### 구조화 데이터 (JSON-LD)

- 홈에는 Person과 WebSite를 둔다. 상세에는 CreativeWork와 BreadcrumbList(홈 > 프로젝트명)를 둔다. 화면의 '홈으로' 이동과 대응한다.
- JSON-LD 값은 구현 시점 콘텐츠 최종본(`app/(main)/page.tsx`, `app/projects/[slug]/page.tsx`, `src/features/project-card/data/project-seo.ts`에 반영됨)을 따른다. 출력할 때 `JSON.stringify` 결과의 `<`를 `\u003c`로 바꾼다.
- Person의 `alternateName`은 "Kihyeon Kim"이다. 사용자가 확인한 영문 이름은 대문자 "KIHYEON KIM"이다.
- Person의 `worksFor`는 사용자가 2026-12-15에 현재 재직을 확인해 `{"@type": "Organization", "name": "이포넷", "alternateName": "E4NET"}`로 넣는다.
- 영문 회사명이 필요하면 이포넷은 "E4NET"으로 쓴다.
- 이메일과 프로필 사진은 JSON-LD에 넣지 않는다.
- `sameAs`에는 사이트에 실제로 걸린 링크(GitHub, LinkedIn, 블로그)만 넣는다.
- `temporalCoverage`는 사이트에 표시된 기간만 ISO 8601로 옮긴다. 종료가 열려 있거나 설명이 붙은 기간은 넣지 않는다.

### 사실 기준

- 메타데이터, JSON-LD, `llms.txt`에는 사이트 본문과 `docs/experience-master.md`에 있는 사실만 쓴다. 경험, 수치, 회사명, 기간을 지어내지 않는다.
- 확인할 수 없는 값은 메타데이터와 JSON-LD에 `[ ]`로 넣지 않고 그 속성을 뺀다.

### GEO 콘텐츠 기준

- 수치는 측정 방법이나 단서와 함께 쓴다. 예: "브라우저 개발자 도구의 네트워크 탭에서 측정", "사용자 진술", "상세 자료 기재 기준". 방법이 없는 수치는 넣지 않는다.
- 각 상세 페이지의 첫 문단(프로젝트 개요)은 한두 문장만 떼어 읽어도 사실이 맞게 쓴다. 누가, 어디서, 언제, 무엇을 했는지가 그 안에 있어야 한다.
- 같은 기술과 회사는 같은 철자로 쓴다. 태그 철자는 화면 표기까지 TypeScript, Next.js, Module Federation, GitLab으로 통일한다.
- `llms.txt`는 선택 사항(P2)이다. 넣더라도 위 사실 기준을 따른다.
