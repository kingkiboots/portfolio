// 메인 페이지의 모션 엔진: GSAP(ScrollTrigger, SplitText)과 Lenis.
// 이 파일은 첫 화면 JS에 넣지 않는다. motion-runtime.ts가 로딩 오버레이 동안 dynamic import로 불러온다.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { MOTION_QUERY } from "./motion";

export { gsap, ScrollTrigger, SplitText };

let initialized = false;
let lenis: Lenis | null = null;

const raf = (time: number) => {
  lenis?.raf(time * 1000);
};

/** 플러그인 등록과 Lenis 연결. reduced-motion에서는 Lenis를 켜지 않는다(설정이 바뀌면 따라 켜고 끈다) */
export function initMotion() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const mql = window.matchMedia(MOTION_QUERY);
  const sync = () => {
    if (mql.matches && !lenis) {
      lenis = new Lenis({ autoRaf: false });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    } else if (!mql.matches && lenis) {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenis = null;
      gsap.ticker.lagSmoothing(500, 33);
    }
  };
  sync();
  mql.addEventListener("change", sync);
}

const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/**
 * 세로 위치로 이동한다. Lenis가 켜져 있으면 lenis.scrollTo로 부드럽게(사용자가 스크롤하면 멈춘다),
 * 꺼져 있으면(reduced-motion) 즉시 이동한다.
 */
export function scrollToY(y: number, duration = 1) {
  if (lenis) {
    lenis.scrollTo(y, { duration, easing: easeInOut });
    return;
  }
  window.scrollTo({ top: y, behavior: "instant" });
}

/** Lenis로 부드럽게 스크롤하는 중인지 (reduced-motion이면 항상 false) */
export function isSmoothScrolling() {
  return Boolean(lenis?.isScrolling);
}
