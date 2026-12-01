// 히어로 "화면 한 장을 레이어로 뜯어 보기"의 레이어 문구.
// 한 일만 적는다. 수치는 넣지 않는다. 출처는 docs/design/redesign-storyboard.md 참고.
import { easeInOut, range } from "@/shared/lib/motion";

export interface HeroLayer {
  key: "components" | "data" | "routing" | "shell";
  title: string;
  work: string;
}

/** 위(화면에 가장 가까운 판)에서 아래 순서 */
export const heroLayers: HeroLayer[] = [
  {
    key: "components",
    title: "공유 컴포넌트",
    work: "공통 UI 컴포넌트와 Storybook 가이드",
  },
  {
    key: "data",
    title: "데이터",
    work: "TanStack Query 데이터 캐싱, Axios 인터셉터의 마스킹 해제 흐름",
  },
  {
    key: "routing",
    title: "라우팅과 탭",
    // IsolatedRouter: 사용자가 직접 붙인 설계 이름
    work: "MDI 탭, IsolatedRouter로 탭별 라우팅 격리",
  },
  {
    key: "shell",
    title: "앱 셸",
    work: "Module Federation 관리자 포털, Turborepo와 pnpm 모노레포",
  },
];

// 히어로 스크롤 진행도(0~1) → 각 연출 값. DOM 라벨과 3D 판이 같은 식을 쓴다.

/** 정면에서 비스듬한 시점으로 눕는 정도 */
export const heroTilt = (p: number) => easeInOut(range(p, 0.08, 0.38));

/** index번째 판이 벌어진 정도 (위 판부터 차례로) */
export const heroSpread = (p: number, index: number) =>
  easeInOut(range(p, 0.3 + 0.09 * index, 0.58 + 0.09 * index));

/** index번째 레이어 라벨의 불투명도 */
export const heroLabelOpacity = (p: number, index: number) =>
  range(p, 0.42 + 0.09 * index, 0.56 + 0.09 * index);

/** 가운데 문단과 버튼: 판이 눕기 시작하면 위로 빠르게 빠지며 사라진다 */
export const heroCopyFade = (p: number) => 1 - range(p, 0.04, 0.22);
