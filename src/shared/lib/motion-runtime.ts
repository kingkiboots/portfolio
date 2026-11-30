"use client";

// 메인 페이지의 로딩(부트) 상태와 모션 엔진의 지연 로딩.
// 텍스트 콘텐츠는 정적 HTML에 있고, 여기서 미루는 것은 무거운 JS뿐이다:
// GSAP 플러그인·Lenis(motion-engine), 그리고 각 섹션이 registerPreload로 맡긴 three/R3F 캔버스, shader gradient, 차트, 리퀴드 글래스.
import { useSyncExternalStore } from "react";

export type MotionRuntime = typeof import("./motion-engine");

interface BootState {
  /** 로딩 오버레이를 걷어도 되는지 (다 불러왔거나, 실패했거나, 시간이 다 됐다) */
  ready: boolean;
  /** 모션 엔진. 불러오기 전이나 실패했을 때는 null (그동안 페이지는 정적으로 읽힌다) */
  runtime: MotionRuntime | null;
}

/** 이 시간이 지나면 불러오기가 끝나지 않았어도 오버레이를 걷는다 */
const BOOT_TIMEOUT_MS = 8000;

const SERVER_STATE: BootState = { ready: false, runtime: null };
let state: BootState = SERVER_STATE;
let started = false;
const listeners = new Set<() => void>();
const preloads: Array<() => Promise<unknown>> = [];

function setState(next: BootState) {
  state = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** 로딩 오버레이 동안 함께 불러올 무거운 모듈을 맡긴다. 모듈 최상위에서 부른다 */
export function registerPreload(load: () => Promise<unknown>) {
  if (typeof window === "undefined") return;
  preloads.push(load);
}

/** 부트를 시작한다(한 번만). 성공·실패·시간 초과 어느 경우에도 ready는 반드시 true가 된다 */
export function startBoot() {
  if (started || typeof window === "undefined") return;
  started = true;

  const engine = import("./motion-engine").then((module) => {
    module.initMotion();
    return module;
  });
  let runtime: MotionRuntime | null = null;
  engine.then(
    (module) => {
      runtime = module;
      // 시간 초과로 먼저 걷힌 뒤에 도착했으면 그때부터 모션을 켠다
      if (state.ready) setState({ ready: true, runtime });
    },
    () => undefined,
  );

  const everything = Promise.allSettled([
    engine,
    ...preloads.map((load) => {
      try {
        return load();
      } catch (error) {
        return Promise.reject(error);
      }
    }),
  ]);
  const timeout = new Promise<void>((resolve) => {
    window.setTimeout(resolve, BOOT_TIMEOUT_MS);
  });

  Promise.race([everything, timeout])
    .catch(() => undefined)
    .then(() => setState({ ready: true, runtime }));
}

export function useBoot(): BootState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => SERVER_STATE,
  );
}

/** 모션 엔진. 부트가 끝난 뒤에만 값이 있다 */
export function useMotion(): MotionRuntime | null {
  const boot = useBoot();
  return boot.ready ? boot.runtime : null;
}
