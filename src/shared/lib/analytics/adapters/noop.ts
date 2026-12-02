import type { AnalyticsAdapter } from "../types";

/** 키가 없을 때(provider가 none) 쓰는 어댑터. 아무 것도 불러오지 않고 보내지 않는다 */
export function createNoopAdapter(): AnalyticsAdapter {
  return {
    init: async () => {},
    track: () => {},
    pageview: () => {},
    identify: () => {},
  };
}
