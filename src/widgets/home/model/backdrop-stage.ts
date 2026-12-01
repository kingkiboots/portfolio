// 섹션 배경 글자(KEY PERFORMANCES, TECH STACK)의 안무.
// 콘텐츠와는 별개의 스크롤 타임라인으로 움직인다: 더 느린 패럴랙스로 들어오고, 긴 scrub으로 질질 따라오며
// 화면 한가운데에서 제자리(CSS가 정한 배경 자리)로 옮겨 가면서 작아지고 옅어진다. 단계 경계나 스냅은 없다.
import type { MotionRuntime } from "@/shared/lib/motion-runtime";
import { lerp } from "@/shared/lib/motion";

/** 제자리에서의 글자 농도와 크기 (한가운데 = 1) */
const REST_INK = 0.09;
const REST_SCALE = 0.84;
/** 섹션이 고정된 뒤 글자가 제자리로 가는 데 쓰는 스크롤 길이 (화면 높이 단위) */
const SETTLE_SCREENS = 1.15;
/** 들어올 때 화면보다 덜 움직이는 정도 (화면 높이 대비) */
const PARALLAX = 0.25;

/** matchMedia 콜백 안에서 부른다(되돌리기는 matchMedia가 한다). 반환한 함수는 인라인 스타일을 지운다 */
export function animateBackdrop(
  gsap: MotionRuntime["gsap"],
  el: HTMLElement,
  stage: HTMLElement,
  section: HTMLElement,
) {
  const state = { enter: 0, settle: 0 };

  const paint = () => {
    const vh = window.innerHeight;
    // 제자리에서 화면 가운데까지의 거리 (아래에 있으면 양수, 위에 있으면 음수)
    const lift = el.offsetTop + el.offsetHeight / 2 - stage.clientHeight / 2;
    const y = -lift * (1 - state.settle) - (1 - state.enter) * vh * PARALLAX;
    const scale = lerp(lerp(0.92, 1, state.enter), REST_SCALE, state.settle);
    el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    el.style.setProperty("--ink", lerp(1, REST_INK, state.settle).toFixed(3));
  };

  gsap
    .timeline({
      onUpdate: paint,
      scrollTrigger: {
        trigger: section,
        // 섹션이 화면 아래에서 보이기 시작할 때부터, 고정된 뒤 SETTLE_SCREENS만큼 더 내려갈 때까지
        start: "top bottom",
        end: () => `+=${window.innerHeight * (1 + SETTLE_SCREENS)}`,
        scrub: 1.4,
        invalidateOnRefresh: true,
      },
    })
    .to(state, { enter: 1, duration: 1, ease: "none" })
    .to(state, { settle: 1, duration: SETTLE_SCREENS, ease: "sine.inOut" });
  paint();

  return () => {
    el.style.transform = "";
    el.style.removeProperty("--ink");
  };
}
