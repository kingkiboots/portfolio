# 기술 아이콘 출처와 라이선스

작성: 2026-12-01. 기술 섹션(`#skills`)의 아이콘에 관한 기록이다. 매핑은 `src/widgets/home/model/tech-icons.ts`에 있다.

## 출처

- 브랜드 로고: npm 패키지 `simple-icons` 16.39.0 (https://simpleicons.org, https://github.com/simple-icons/simple-icons).
- 패키지 라이선스: CC0-1.0.
- 쓰는 방식: 서버(빌드 시점)에서 필요한 로고의 path와 브랜드 색만 골라 props로 넘긴다. 패키지 전체가 클라이언트 번들에 들어가지 않는다.

## 상표 주의

- CC0는 simple-icons 프로젝트(아이콘 모음과 데이터)에 대한 것이다. 각 로고의 상표권은 해당 회사·프로젝트에 있고, 로고마다 별도의 사용 지침이 있을 수 있다(simple-icons의 DISCLAIMER 참고).
- 이 사이트는 "이 기술을 썼다"는 사실을 가리키는 용도로만 로고를 쓴다. 제휴·후원·인증을 뜻하지 않는다.
- 로고 모양은 바꾸지 않는다(색은 simple-icons가 적어 둔 브랜드 색, 흰 타일 위).
- 상표권자가 요청하면 해당 로고를 대체 선 아이콘으로 바꾼다.
- 로고별 지침이 바뀔 수 있으므로 패키지를 올릴 때 다시 확인한다.

## 항목별 매핑

| 묶음 | 항목 | 아이콘 |
|---|---|---|
| Frontend | React, TypeScript, Next.js, Vite, MUI | simple-icons 로고 |
| Frontend | TanStack Query | simple-icons 로고(`siReactquery`. 예전 이름 React Query로 등록된 같은 로고) |
| Frontend | Zustand | 대체 선 아이콘(슬라이더). simple-icons에 없다 |
| 구조·빌드 | Turborepo, pnpm, Maven(Apache Maven), GitLab CI/CD(GitLab), Docker | simple-icons 로고 |
| 구조·빌드 | Module Federation | 대체 선 아이콘(이어진 두 모듈). 자체 로고가 없고, 특정 번들러 로고를 쓰면 사실과 달라질 수 있다 |
| 구조·빌드 | FSD | 대체 선 아이콘(레이어). 방법론이라 로고가 없다 |
| 품질·문서 | Storybook, Vitest, Confluence | simple-icons 로고 |
| 품질·문서 | Axios-Mock-Adapter | 대체 선 아이콘(주고받는 화살표). Axios와 다른 프로젝트라 Axios 로고를 쓰지 않는다 |
| 그 외 | Puppeteer, Google Analytics, Supabase, Spring Boot, C | simple-icons 로고 |
| 그 외 | i18n | 대체 선 아이콘(지구본). 특정 라이브러리가 아닌 일반 개념이다 |
| 그 외 | SQL | 대체 선 아이콘(데이터베이스). 언어라 로고가 없다 |

대체 선 아이콘 6개는 직접 그린 24 격자의 선 그림이다(굵기 1.6, 둥근 끝). 글자 배지는 쓰지 않는다.
묶음 이름과 항목은 `skillGroups` 그대로이고, 새 항목이 생겨 매핑이 없으면 중립 격자 아이콘이 나온다.

## 함께 추가한 패키지

- `lenis` 1.3.29 (MIT): 스무스 스크롤.
