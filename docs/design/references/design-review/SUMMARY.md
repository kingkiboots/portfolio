# Superfuture Design Review — 요약만 보관

- 출처: https://github.com/Superfuture/design-review
- 스킬 위치: `design-review/skills/design-review/SKILL.md`, 루브릭은 `checklist.md`
- 저장소 커밋: `d4d2609` (2026-08-20 11:53 Asia/Seoul)
- 라이선스: GitHub API/저장소에 SPDX 라이선스가 없고 `LICENSE` 파일도 없다. README 마지막 줄에 "MIT © Joey Primiani"라고만 적혀 있다. 원문(`SKILL.md`, `checklist.md`)은 복사하지 않았다. 아래는 읽은 내용의 요약이다.

## 이 스킬이 하는 일

시니어 크래프트 리뷰를 터미널에서 돌리는 Claude Code 스킬이다. URL, 스크린샷, 또는 컴포넌트 코드를 받아 위계·타이포·간격·대비·모션·컴포넌트 상태·접근성·반응형·카피·브랜드 일관성을 본다.  sens이 아니라 측정값(대비비, 줄 길이, 타깃 px, 애니메이션 ms)을 쓰라고 한다.

리뷰는 중요한 소수만, 심각도 순이다. 각 항목은 What / Why / Fix(구체적 값) 형식이다.

- Blocking: 깨짐, 접근 불가, WCAG AA 실패, 대상 기기에서 사용 불가
- Important: 위계·가독성·사용성·일관성을 눈에 띄게 해침
- Polish: 다듬기

마지막에 Strengths 2–4개와, 가장 먼저 고칠 한 가지를 적는다. `--apply`가 있으면 대비, 간격, 포커스, reduced-motion, 시맨틱 태그, alt처럼 안전한 수정만 코드에 반영하고, 주관적·구조 변경은 추천으로 남긴다.

시각 판단은 스크린샷이 필요하고, URL만 가져오면 마크업만 보이므로 렌더를 추측하지 말라고 한다.

## 루브릭에서 가져온 수치·규칙 (checklist.md)

- 초점 하나, Primary 액션이 분명할 것. 근접·정렬·여백으로 구조.
- 타입 스케일은 대략 5–7단계, 단계 간 비율 약 1.2 이상. 디스플레이 행간 1.0–1.2, 본문 1.4–1.6. 본문 줄 길이 약 45–75자. 큰 글자는 자간을 조이고, 작은 라벨은 약간 느슨하게. 서체 2개 이하.
- 간격은 4/8px 같은 스케일. 임의 13px/27px 금지.
- WCAG AA: 본문 4.5:1, 큰 텍스트(24px 또는 19px bold)와 UI/아이콘 3:1. 색만으로 의미 전달 금지. 액센트는 CTA에만 아껴 쓴다.
- 모션은 목적이 있어야 함. UI 전환 약 150–250ms, 큰 입장 300–500ms. 입장은 ease-out, 퇴장은 ease-in. linear는 연속 루프만. `prefers-reduced-motion` 대응. 레이아웃 시프트나 입력 차단 금지.
- 모든 인터랙티브 요소에 hover, focus-visible, active, disabled. 포커스 링을 대체 없이 제거하지 않음. 로딩·빈·에러 상태를 설계. 터치 타깃 44×44px(iOS) / 48dp(Android).
- 시맨틱 HTML, 의미 있는 alt, 라벨 연결된 입력, 키보드 조작, 200% 줌.
- 가로 스크롤 없음. 흔한 폭(320–1440+)에서 잘리거나 겹치지 않음.
- CTA는 동작을 설명("Start free trial", "Submit" 금지). 오해 소지 있는 상태 문구 금지.
- 토큰(색, 타입, 간격, radius, shadow)을 재사용.

## 이 저장소에 가져오지 않은 것

- 원문 `SKILL.md` / `checklist.md` 전문
- 스킬에 들어 있는 익명 사용량 ping, Pro 라이선스 게이트, 유료 리포트 API
- 플러그인 설치·활성화 절차
