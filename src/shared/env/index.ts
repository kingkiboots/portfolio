export const ENV = {
  EMAIL: process.env.EMAIL ?? "",
  URL_GITHUB: process.env.URL_GITHUB ?? "",
  URL_LINKEDIN: process.env.URL_LINKEDIN ?? "",
  URL_BLOG: process.env.URL_BLOG ?? "",
  RESUME_URL: process.env.RESUME_URL ?? "",
  // 방문 분석 (src/shared/lib/analytics/config.ts에서만 읽는다). 값이 없으면 분석은 꺼진다
  NEXT_PUBLIC_ANALYTICS_PROVIDER: process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER ?? "",
  NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN:
    process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN ?? "",
  NEXT_PUBLIC_POSTHOG_HOST: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "",
  NEXT_PUBLIC_ANALYTICS_REPLAY: process.env.NEXT_PUBLIC_ANALYTICS_REPLAY ?? "",
  // 전송을 허용하는 접속 호스트(쉼표 구분). 비어 있으면 config.ts의 기본값을 쓴다
  NEXT_PUBLIC_ANALYTICS_ALLOWED_HOSTS:
    process.env.NEXT_PUBLIC_ANALYTICS_ALLOWED_HOSTS ?? "",
};
