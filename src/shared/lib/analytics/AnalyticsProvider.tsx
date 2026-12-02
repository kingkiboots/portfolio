"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { isAnalyticsActive, startAnalytics, trackPageview } from "./client";
import { installClickTracking, installScrollDepthTracking } from "./dom-listeners";

/**
 * 분석의 유일한 진입점. app/layout.tsx에서 한 번 감싼다.
 * - 초기화 예약(window load → idle), 클릭 위임 리스너, 경로별 페이지뷰와 스크롤 깊이를 맡는다.
 * - 키가 없거나(provider가 none) 허용 호스트가 아니면 리스너도 SDK도 올리지 않는다(isAnalyticsActive).
 */
export function AnalyticsProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!isAnalyticsActive()) return;
    startAnalytics();
    return installClickTracking();
  }, []);

  // 경로가 바뀔 때마다 페이지뷰를 보내고 스크롤 깊이를 새로 센다(해시 이동은 세지 않는다)
  useEffect(() => {
    if (!isAnalyticsActive()) return;
    trackPageview();
    return installScrollDepthTracking();
  }, [pathname]);

  return children;
}
