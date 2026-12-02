import { trackEvent } from "./client";
import { isAnalyticsEventName, SCROLL_DEPTH_STEPS } from "./events";
import type { AnalyticsEventName, AnalyticsEventProps } from "./types";

const PREFIX = "analytics";

/** data-analytics-foo-bar(dataset: analyticsFooBar) → { foo_bar: 값 } */
function readProps(dataset: DOMStringMap) {
  const props: Record<string, string> = {};
  for (const [key, value] of Object.entries(dataset)) {
    if (!key.startsWith(PREFIX) || key === PREFIX || value === undefined) continue;
    const name = key
      .slice(PREFIX.length)
      .replace(/[A-Z]/g, (char, index: number) =>
        index === 0 ? char.toLowerCase() : `_${char.toLowerCase()}`,
      );
    props[name] = value;
  }
  return props;
}

/** data 속성에서 읽은 값을 보낸다. 값의 모양은 analyticsAttrs()가 컴파일 시점에 보장한다 */
function trackFromDataset(name: AnalyticsEventName, props: Record<string, string>) {
  trackEvent(name, props as unknown as AnalyticsEventProps<typeof name>);
}

function handleClick(event: MouseEvent) {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const anchor = target.closest("a[href]");
  const link = anchor instanceof HTMLAnchorElement ? anchor : null;
  // 가운데 버튼(새 탭으로 열기)은 링크일 때만 센다
  if (event.type === "auxclick" && (event.button !== 1 || !link)) return;

  const tagged = target.closest<HTMLElement>("[data-analytics]");
  const props = tagged ? readProps(tagged.dataset) : {};
  const name = tagged?.dataset.analytics;
  if (isAnalyticsEventName(name)) trackFromDataset(name, props);

  // 외부 링크: 새 창으로 열리거나 origin이 다른 http(s) 링크
  if (
    link &&
    /^https?:$/.test(link.protocol) &&
    (link.target === "_blank" || link.origin !== window.location.origin)
  ) {
    trackEvent("outbound_click", {
      href: `${link.origin}${link.pathname}`,
      domain: link.hostname,
      label: props.label ?? props.method ?? props.kind ?? name,
    });
  }
}

/**
 * document 하나에 거는 클릭 위임 리스너(capture, passive).
 * 컴포넌트는 data-analytics 속성만 붙이면 되고, 핸들러의 preventDefault·stopPropagation과도 무관하다.
 */
export function installClickTracking() {
  const options = { capture: true, passive: true } as const;
  document.addEventListener("click", handleClick, options);
  document.addEventListener("auxclick", handleClick, options);
  return () => {
    document.removeEventListener("click", handleClick, options);
    document.removeEventListener("auxclick", handleClick, options);
  };
}

/**
 * 스크롤 깊이 25/50/75/100%를 단계마다 한 번씩 보낸다. 페이지(경로)마다 새로 건다.
 * 스크롤 리스너는 passive이고 계산은 rAF로 프레임당 한 번만 한다.
 * 문서 높이는 크기가 바뀔 때만 다시 읽어, 스크롤 중에 레이아웃을 강제로 계산하지 않는다.
 */
export function installScrollDepthTracking() {
  const pending: number[] = [...SCROLL_DEPTH_STEPS];
  let frame = 0;
  let maxScroll = -1; // -1: 다시 재야 함

  const invalidate = () => {
    maxScroll = -1;
  };

  const stop = () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", invalidate);
    resizeObserver?.disconnect();
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  };

  const measure = () => {
    frame = 0;
    if (maxScroll < 0) {
      maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
    }
    // 스크롤할 것이 거의 없는 페이지는 세지 않는다
    if (maxScroll < 1) return;
    const percent = (window.scrollY / maxScroll) * 100;
    // 끝까지 내려도 소수점 차이로 100에 못 미치는 경우를 위해 1% 여유를 둔다
    while (pending.length > 0 && percent >= pending[0] - 1) {
      const depth = pending.shift() as (typeof SCROLL_DEPTH_STEPS)[number];
      trackEvent("scroll_depth", { depth });
    }
    if (pending.length === 0) stop();
  };

  function onScroll() {
    if (!frame) frame = requestAnimationFrame(measure);
  }

  const resizeObserver =
    typeof ResizeObserver === "undefined" ? null : new ResizeObserver(invalidate);
  resizeObserver?.observe(document.documentElement);
  resizeObserver?.observe(document.body);
  window.addEventListener("resize", invalidate, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });

  return stop;
}
