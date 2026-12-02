import {
  ANALYTICS_FORCE_STORAGE_KEY,
  analyticsConfig,
  createAnalyticsAdapter,
} from "./config";
import type {
  AnalyticsAdapter,
  AnalyticsEventName,
  AnalyticsEventProps,
  AnalyticsProps,
} from "./types";

/** 초기화 전에 쌓아 두는 이벤트 수의 상한 */
const MAX_QUEUE = 50;
/** 메인 스레드가 계속 바쁠 때 초기화를 더 미루지 않는 한도(ms) */
const IDLE_TIMEOUT = 5000;
/** requestIdleCallback이 없는 브라우저(Safari)에서 load 뒤에 기다리는 시간(ms) */
const IDLE_FALLBACK_DELAY = 1000;

type Call = (adapter: AnalyticsAdapter) => void;

let adapter: AnalyticsAdapter | null = null;
let status: "idle" | "scheduled" | "failed" = "idle";
const queue: Call[] = [];

let active: boolean | null = null;

function readForceFlag(): string | null {
  try {
    return window.localStorage.getItem(ANALYTICS_FORCE_STORAGE_KEY);
  } catch {
    // 저장소 접근이 막힌 브라우저: 우회 없음
    return null;
  }
}

/**
 * 이 방문에서 분석을 켤지. 호스트 조건과 우회 키를 보는 유일한 곳이다.
 * 처음 물을 때 한 번 정하고 페이지를 떠날 때까지 바꾸지 않는다(우회 키를 바꾸면 새로고침).
 * false면 SDK를 불러오지 않고 리스너도 붙이지 않으며 이벤트는 버려진다.
 */
export function isAnalyticsActive(): boolean {
  if (typeof window === "undefined") return false;
  if (active !== null) return active;
  if (!analyticsConfig.enabled) return (active = false);

  const force = readForceFlag();
  if (force === "1") return (active = true);
  if (force === "0") return (active = false);

  const hostname = window.location.hostname.toLowerCase();
  return (active = analyticsConfig.allowedHosts.includes(hostname));
}

/** 분석 호출이 화면 동작을 깨뜨리지 않게 한다 */
function run(call: Call, target: AnalyticsAdapter) {
  try {
    call(target);
  } catch {
    // 통계 유실은 감수한다
  }
}

function dispatch(call: Call) {
  if (!isAnalyticsActive() || status === "failed") return;
  if (adapter) run(call, adapter);
  else if (queue.length < MAX_QUEUE) queue.push(call);
}

/** 이벤트를 보낸다. 초기화 전이면 큐에 쌓였다가 초기화 뒤에 순서대로 나간다 */
export function trackEvent<E extends AnalyticsEventName>(
  name: E,
  props: AnalyticsEventProps<E>,
) {
  dispatch((target) => target.track(name, props));
}

/** 페이지뷰를 보낸다. url을 생략하면 호출 시점의 주소를 쓴다 */
export function trackPageview(url?: string, props?: AnalyticsProps) {
  if (typeof window === "undefined") return;
  const href = url ?? window.location.href;
  dispatch((target) => target.pageview(href, props));
}

async function boot() {
  try {
    const next = createAnalyticsAdapter();
    await next.init();
    adapter = next;
    queue.splice(0).forEach((call) => run(call, next));
  } catch {
    // SDK 청크를 받지 못한 경우 등: 큐를 비우고 이후 호출은 버린다
    status = "failed";
    queue.length = 0;
  }
}

/**
 * 어댑터 초기화를 예약한다(여러 번 불러도 한 번만).
 * window load가 끝나고 브라우저가 한가해진 뒤에만 SDK를 불러오므로 FCP·LCP·TBT에 끼어들지 않는다.
 * 허용 호스트가 아니면(우회 키 없이) 아무 것도 하지 않는다.
 */
export function startAnalytics() {
  if (!isAnalyticsActive() || status !== "idle") return;
  status = "scheduled";

  const whenIdle = () => {
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(() => void boot(), { timeout: IDLE_TIMEOUT });
    } else {
      window.setTimeout(() => void boot(), IDLE_FALLBACK_DELAY);
    }
  };

  if (document.readyState === "complete") whenIdle();
  else window.addEventListener("load", whenIdle, { once: true });
}
