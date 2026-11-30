// 섹션 배경 글자(KEY PERFORMANCES, TECH STACK)의 등장 안무.
// q는 타이포 구간의 진행도(0~1)다. 처음에는 화면 한가운데에서 진하게 서 있다가(center stage),
// 제자리(CSS가 정한 아래쪽 자리)로 내려오며 작아지고 옅어진다.
import { clamp01, easeInOut, lerp, range } from "@/shared/lib/motion";

/** 한가운데에 머무는 구간의 끝 (q 기준) */
const HOLD_END = 0.38;
/** 제자리에 닿는 시점 */
const SETTLE_END = 0.86;
/** 제자리에서의 글자 농도 (배경 글자) */
const REST_INK = 0.09;
/** 한가운데에서의 크기 배율 (제자리 = 1) */
const STAGE_SCALE = 1;
const REST_SCALE = 0.84;

/** 타이포가 제자리로 다 내려왔는지 (0~1). 콘텐츠가 떠오르는 정도에 쓴다 */
export const backdropSettled = (q: number) => range(q, SETTLE_END - 0.12, 1);

export function paintBackdrop(el: HTMLElement, stage: HTMLElement, q: number) {
  const move = easeInOut(range(q, HOLD_END, SETTLE_END));
  // 제자리(아래쪽)에서 화면 가운데까지 끌어올릴 거리
  const restCenter = el.offsetTop + el.offsetHeight / 2;
  const lift = restCenter - stage.clientHeight / 2;
  const arrive = range(q, 0, 0.12);
  el.style.transform = `translate3d(0, ${(-lift * (1 - move)).toFixed(1)}px, 0) scale(${lerp(lerp(0.94, STAGE_SCALE, arrive), REST_SCALE, move).toFixed(4)})`;
  el.style.setProperty("--ink", lerp(1, REST_INK, clamp01(move * 1.15)).toFixed(3));
}

export function clearBackdrop(el: HTMLElement) {
  el.style.transform = "";
  el.style.removeProperty("--ink");
}
