import { useEffect, type RefObject } from "react";
import { isAnalyticsActive, trackEvent } from "./client";

/**
 * 섹션이 화면 가운데 띠에 들어오면 section_view를 한 번 보낸다(마운트당 1회).
 * 화면보다 훨씬 긴 고정(pin) 섹션도 있어서 보이는 비율이 아니라 가운데 띠와 겹치는지로 판단한다.
 */
export function useSectionView(
  ref: RefObject<Element | null>,
  sectionName: string,
) {
  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      !isAnalyticsActive() ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        trackEvent("section_view", { section: sectionName });
      },
      // 화면 가운데 10% 높이의 띠
      { rootMargin: "-45% 0px -45% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, sectionName]);
}
