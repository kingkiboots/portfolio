"use client";

import { useEffect, type RefObject } from "react";
import { MOTION_QUERY } from "./motion";
import { useMotion } from "./motion-runtime";

/**
 * 목록의 각 행이 화면에 들어올 때, 그 행 안의 글 덩어리([data-reveal])가 줄 단위로 마스크 안에서 올라온다.
 * 섹션 제목(use-title-reveal: 글자 단위, 0.75초, 글자마다 0.035초)과 일부러 다르게 했다:
 * 줄 단위, 0.5초, 칸마다 0.07초. 행마다 따로 트리거되어 스크롤을 따라 차례로 나타난다. 블러는 없다.
 * 읽는 순서와 글자는 그대로이므로 aria는 건드리지 않는다. reduced-motion에서는 나누지 않는다.
 */
export function useRowsReveal(
  listRef: RefObject<HTMLElement | null>,
  /** 행으로 볼 요소의 선택자. 없으면 목록의 바로 아래 자식이 행이다 */
  rowSelector?: string,
) {
  const motion = useMotion();

  useEffect(() => {
    const list = listRef.current;
    if (!list || !motion) return;
    const { gsap, SplitText } = motion;

    const mm = gsap.matchMedia();
    mm.add(MOTION_QUERY, () => {
      const splits: Array<InstanceType<typeof SplitText>> = [];
      const rows = rowSelector
        ? Array.from(list.querySelectorAll(rowSelector))
        : Array.from(list.children);
      rows.forEach((row) => {
        const cells = Array.from(row.querySelectorAll<HTMLElement>("[data-reveal]"));
        if (cells.length === 0) return;
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: row, start: "top 90%", once: true },
        });
        cells.forEach((cell, index) => {
          const split = SplitText.create(cell, {
            type: "lines",
            mask: "lines",
            linesClass: "line",
            aria: "none",
          });
          splits.push(split);
          timeline.from(
            split.lines,
            { yPercent: 105, duration: 0.5, ease: "power3.out", stagger: 0.05 },
            index * 0.07,
          );
        });
      });
      return () => splits.forEach((split) => split.revert());
    });
    return () => mm.revert();
  }, [motion, listRef, rowSelector]);
}
