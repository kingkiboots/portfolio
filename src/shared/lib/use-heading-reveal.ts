"use client";

import { useEffect, type RefObject } from "react";
import { MOTION_QUERY } from "./motion";

/**
 * 섹션 제목(오버라인 + h2 블록)이 화면에 처음 들어올 때 아래에서 위로 부드럽게 떠오른다.
 * - reduced-motion 또는 JS 꺼짐 환경에서는 숨기지 않고 그대로 보여 준다.
 * - 한 번 나타난 뒤에는 다시 숨기지 않는다.
 */
export function useHeadingReveal(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia(MOTION_QUERY).matches) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      el.dataset.headingReveal = "shown";
      return;
    }

    el.dataset.headingReveal = "pending";
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          el.dataset.headingReveal = "shown";
          observer.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.headingReveal;
    };
  }, [ref]);
}
