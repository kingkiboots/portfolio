"use client";

import { useEffect, useState, type ReactNode } from "react";
import { startBoot, useBoot } from "@/shared/lib/motion-runtime";

interface BootShellProps {
  className?: string;
  children: ReactNode;
}

/**
 * 메인 페이지의 껍데기. 첫 화면은 멈춘 히어로이고 그 위에 반투명 로딩 오버레이가 뜬다.
 * 무거운 JS를 다 불러오면(또는 실패·시간 초과) 오버레이를 걷고 애니메이션이 시작된다.
 * 오버레이와 스크롤 잠금은 CSS의 (scripting: enabled) 안에서만 걸리고, CSS만으로도 12초 뒤에는 풀린다.
 */
export function BootShell({ className, children }: BootShellProps) {
  const { ready } = useBoot();
  const [overlayMounted, setOverlayMounted] = useState(true);

  useEffect(() => {
    startBoot();
  }, []);

  // 걷히는 전환(0.35초)이 끝나면 DOM에서 뺀다
  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => setOverlayMounted(false), 500);
    return () => window.clearTimeout(timer);
  }, [ready]);

  return (
    <div className={className} data-boot={ready ? "ready" : "loading"}>
      {overlayMounted ? (
        <div
          className="boot-overlay"
          data-testid="boot-overlay"
          data-state={ready ? "leaving" : "loading"}
          role="status"
        >
          <span className="boot-overlay-bar" aria-hidden="true" />
          <span className="sr-only">화면을 불러오는 중입니다</span>
        </div>
      ) : null}
      {children}
    </div>
  );
}
