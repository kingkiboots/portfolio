# 강조용 디스플레이 폰트

작성: 2026-11-30. 본문과 UI는 기존 Inter + Pretendard를 그대로 쓰고, 아래 두 곳에만 다른 글꼴을 쓴다.

| 글꼴 | 맡는 글자 | 적용 위치 | 라이선스 | 출처 |
|---|---|---|---|---|
| Bricolage Grotesque (가변, 굵기 200~800) | 숫자, 라틴, 기호(`→`, `~`) | 핵심 성과 카드의 큰 수치(`.kp-value`), 차트 아래 수치(`.kp-chart-legend dd`, `.kp-chart-scale`) | SIL Open Font License 1.1 | https://github.com/google/fonts/tree/main/ofl/bricolagegrotesque (원 저장소 https://github.com/ateliertriay/bricolage) |
| Black Han Sans (굵기 하나) | 한글(라틴·숫자도 포함) | 프로젝트 섹션의 거대 제목(`.pj-title`), 카드 오른쪽 프로젝트 이름(`.pj-name`), 이미지 없는 카드의 이름(`.pj-card-name`). 수치 안의 한글("약", "명")도 이 글꼴로 받는다 | SIL Open Font License 1.1 | https://github.com/google/fonts/tree/main/ofl/blackhansans (원 저장소 https://github.com/zesstype/Black-Han-Sans) |

두 라이선스 모두 상업적 사용, 수정, 재배포를 허용한다(글꼴 파일만 따로 판매하는 것은 금지).

## 파일

`public/resources/fonts/display/`
- `BricolageGrotesque-Variable.woff`, `BricolageGrotesque-OFL.txt`
- `BlackHanSans-Regular.woff`, `BlackHanSans-OFL.txt`

Google Fonts 저장소의 TTF를 내려받아 fontTools로 WOFF로만 바꿨다. 글리프를 덜어 내거나(서브셋) 고치지 않았다. 라이선스 파일은 같은 저장소의 `OFL.txt` 원문이다.

## 불러오는 방식

`app/layout.tsx`에서 `next/font/local`로 불러와 CSS 변수 `--font-bricolage`, `--font-black-han`으로 내보낸다. 빌드 때 파일이 결과물에 포함되므로 실행 중에 Google 등 외부로 가는 요청이 없다. Black Han Sans는 미리 불러오지 않는다(`preload: false`). 프로젝트 섹션에서 처음 쓰일 때 받는다.

`app/globals.css`의 글꼴 묶음:
- `--font-metric`: Bricolage Grotesque → Black Han Sans → Pretendard. 숫자·라틴은 앞 글꼴, 한글은 둘째 글꼴이 맡는다.
- `--font-project`: Black Han Sans → Pretendard.

## 한글 지원 확인

`projects.ts`와 `project-highlights.ts`의 제목·짧은 이름·수치 문자열 27개에 쓰인 글자를 글꼴의 문자표와 대조했다.
- Black Han Sans: 한글과 라틴·숫자 모두 있다. 없는 글자는 `·`와 `→` 둘뿐인데, 프로젝트 이름에는 쓰이지 않고 수치의 `→`는 Bricolage Grotesque가 맡는다.
- Bricolage Grotesque: 한글 외 글자는 모두 있다.

Black Han Sans는 KS X 1001 범위의 한글 2,350자만 담고 있다. 이 범위 밖의 글자가 프로젝트 이름에 들어오면 그 글자만 Pretendard로 보인다.

## 주의

- Black Han Sans는 굵기가 하나라 적용한 곳의 `font-weight`를 400으로 두고, 수치 쪽에는 `font-synthesis: none`을 줘서 브라우저가 가짜 굵기를 만들지 않게 했다(가짜 굵기에서 글자 안쪽 윤곽이 드러나는 것을 확인했다).
- 우측 프로젝트 목록과 타임라인의 프로젝트 이름은 작은 글자라 본문 글꼴 그대로 뒀다.
