import { ENV } from "@/shared/env";
import { createNoopAdapter } from "./adapters/noop";
import { createPosthogAdapter } from "./adapters/posthog";
import type { AnalyticsAdapter, AnalyticsSettings } from "./types";

const settings: AnalyticsSettings = {
  replay: ENV.NEXT_PUBLIC_ANALYTICS_REPLAY === "true",
  posthog: {
    token: ENV.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN,
    host: ENV.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
  },
};

/** 전송을 허용하는 접속 호스트의 기본값 (NEXT_PUBLIC_ANALYTICS_ALLOWED_HOSTS가 비어 있을 때) */
const DEFAULT_ALLOWED_HOSTS = ["kingkiboots.github.io"];

/**
 * 호스트 조건을 덮어쓰는 localStorage 키. 판단은 client.ts의 isAnalyticsActive() 한 곳에서 한다.
 * - "1": 허용 호스트가 아니어도 켠다. QA용
 *   (Playwright: page.addInitScript(() => localStorage.setItem("analytics:force", "1"))).
 * - "0": 허용 호스트여도 끈다. 본인 방문을 통계에서 빼는 용도
 *   (배포 사이트 콘솔에서 localStorage.setItem("analytics:force", "0")).
 * - 그 밖의 값·없음: 호스트 조건을 따른다.
 * provider가 none(키 없음)이면 "1"이어도 켜지지 않는다.
 */
export const ANALYTICS_FORCE_STORAGE_KEY = "analytics:force";

const parseHosts = (value: string) =>
  value
    .split(",")
    .map((host) => host.trim().toLowerCase())
    .filter(Boolean);

const configuredHosts = parseHosts(ENV.NEXT_PUBLIC_ANALYTICS_ALLOWED_HOSTS);

interface ProviderDefinition {
  /** 푸터의 개인정보 안내에 쓰는 도구 이름 */
  label: string;
  /** 푸터의 개인정보 안내에 쓰는 데이터 보관 지역 (수집 서버를 옮기면 같이 고친다) */
  region: string;
  /** 필요한 키가 다 있는지 */
  isConfigured: (settings: AnalyticsSettings) => boolean;
  create: (settings: AnalyticsSettings) => AnalyticsAdapter;
}

/**
 * provider 매핑. 도구를 추가하려면 adapters/에 파일 하나를 만들고 여기에 한 줄을 더한다.
 * (어댑터 파일은 SDK를 동적 import로만 불러오므로 여기서 정적으로 가져와도 번들이 늘지 않는다)
 */
const PROVIDERS = {
  posthog: {
    label: "PostHog",
    region: "미국",
    isConfigured: (s) => Boolean(s.posthog.token),
    create: createPosthogAdapter,
  },
  none: {
    label: "",
    region: "",
    isConfigured: () => true,
    create: createNoopAdapter,
  },
} satisfies Record<string, ProviderDefinition>;

export type AnalyticsProviderName = keyof typeof PROVIDERS;

const isProviderName = (value: string): value is AnalyticsProviderName =>
  Object.prototype.hasOwnProperty.call(PROVIDERS, value);

/**
 * NEXT_PUBLIC_ANALYTICS_PROVIDER로 정한다.
 * - 값이 있으면 그 도구(키가 없으면 none).
 * - 값이 없으면: PostHog 키가 있을 때 posthog, 없으면 none.
 * 개발·QA 환경을 막는 것은 빌드 모드(NODE_ENV)가 아니라 접속 호스트다(allowedHosts, client.ts).
 */
function resolveProvider(): AnalyticsProviderName {
  const requested = ENV.NEXT_PUBLIC_ANALYTICS_PROVIDER.trim().toLowerCase();
  const name = requested || "posthog";
  if (!isProviderName(name) || !PROVIDERS[name].isConfigured(settings)) {
    return "none";
  }
  return name;
}

const provider = resolveProvider();

export const analyticsConfig = {
  provider,
  /**
   * 빌드 시점 판단(도구와 키가 있는지). 푸터 안내처럼 정적 HTML에 쓰는 값이다.
   * 실제로 켤지는 런타임에 client.ts의 isAnalyticsActive()가 접속 호스트까지 보고 정한다.
   */
  enabled: provider !== "none",
  /** 화면에 적는 도구 이름 (도구를 바꾸면 같이 바뀐다) */
  providerLabel: PROVIDERS[provider].label,
  /** 화면에 적는 데이터 보관 지역 */
  providerRegion: PROVIDERS[provider].region,
  /** 이 호스트로 접속했을 때만 전송한다 (소문자) */
  allowedHosts: configuredHosts.length ? configuredHosts : DEFAULT_ALLOWED_HOSTS,
  replay: settings.replay,
} as const;

export function createAnalyticsAdapter(): AnalyticsAdapter {
  return PROVIDERS[provider].create(settings);
}
