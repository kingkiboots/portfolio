"use client";

import { useEffect } from "react";

/** 이 시간 동안 배치 변화가 없으면 이미지·다이어그램이 자리를 잡았다고 본다 */
const QUIET_MS = 400;
/** 안전장치는 로드 후 이 시간까지만 동작한다 */
const MAX_WATCH_MS = 8000;
/** 목표 위치와 이만큼(px) 넘게 어긋났을 때만 다시 맞춘다 */
const TOLERANCE_PX = 4;

const decodeHash = () => {
  const raw = window.location.hash.slice(1);
  if (!raw) return "";
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
};

/** 브라우저가 해시 대상으로 스크롤할 때와 같은 위치(scroll-padding·scroll-margin 반영) */
function targetScrollY(el: HTMLElement) {
  const rootStyle = getComputedStyle(document.documentElement);
  const padding = parseFloat(rootStyle.scrollPaddingTop) || 0;
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const top = el.getBoundingClientRect().top + window.scrollY - padding - margin;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return Math.max(0, Math.min(top, max));
}

/**
 * 해시가 붙은 상세 페이지 주소로 바로 들어왔을 때의 안전장치.
 * 브라우저가 해시로 이동하는 동안 위쪽 콘텐츠(이미지 등)가 늦게 자리를 잡아 대상이 밀리면,
 * 사용자가 스크롤하거나 조작하기 전까지 배치가 멈춘 뒤 한 번 다시 맞춘다.
 */
export function HashAnchorRealign() {
  useEffect(() => {
    let stop: (() => void) | null = null;

    const start = () => {
      stop?.();
      stop = null;
      const id = decodeHash();
      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      let interacted = false;
      let aligned = false;
      let quietTimer: number | undefined;
      const observer = new ResizeObserver(() => schedule());

      const cleanup = () => {
        observer.disconnect();
        window.clearTimeout(quietTimer);
        window.clearTimeout(limitTimer);
        for (const type of ["wheel", "touchstart", "pointerdown", "keydown"]) {
          window.removeEventListener(type, onInteract);
        }
      };
      const onInteract = () => {
        interacted = true;
        cleanup();
      };
      const limitTimer = window.setTimeout(() => cleanup(), MAX_WATCH_MS);

      const check = () => {
        if (interacted || aligned) return;
        const pending = Array.from(document.images).some(
          (img) => !img.complete && img.getBoundingClientRect().top < target.getBoundingClientRect().bottom,
        );
        if (pending) {
          schedule();
          return;
        }
        const desired = targetScrollY(target);
        if (Math.abs(window.scrollY - desired) > TOLERANCE_PX) {
          aligned = true;
          const root = document.documentElement;
          const previous = root.style.scrollBehavior;
          root.style.scrollBehavior = "auto";
          window.scrollTo(0, desired);
          root.style.scrollBehavior = previous;
        }
        cleanup();
      };
      function schedule() {
        window.clearTimeout(quietTimer);
        quietTimer = window.setTimeout(check, QUIET_MS);
      }

      for (const type of ["wheel", "touchstart", "pointerdown", "keydown"]) {
        window.addEventListener(type, onInteract, { passive: true });
      }
      observer.observe(document.body);
      schedule();
      stop = cleanup;
    };

    start();
    window.addEventListener("hashchange", start);
    return () => {
      window.removeEventListener("hashchange", start);
      stop?.();
    };
  }, []);

  return null;
}
