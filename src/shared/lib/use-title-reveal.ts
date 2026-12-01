"use client";

import { useEffect, type RefObject } from "react";
import { MOTION_QUERY } from "./motion";
import { useMotion } from "./motion-runtime";

interface TitleRevealOptions {
  /** 이 요소가 화면에 들어올 때 글자가 올라온다. 없으면 제목 자신 */
  trigger?: RefObject<HTMLElement | null>;
  /** 장식 제목(이미 aria-hidden)이면 true. SplitText가 aria 속성을 건드리지 않는다 */
  decorative?: boolean;
  start?: string;
}

/**
 * 섹션 제목의 글자가 마스크 안에서 아래 → 위로 하나씩 올라온다 (GSAP SplitText).
 * - 한글은 음절(완성형 한 글자) 단위로 나뉜다. 자모로 쪼개지지 않는다.
 * - 원문은 SplitText가 제목 요소의 aria-label로 남기고, 나뉜 글자는 aria-hidden이 된다.
 * - reduced-motion에서는 나누지 않고 제목이 그대로 보인다.
 */
export function useTitleReveal(
  ref: RefObject<HTMLElement | null>,
  { trigger, decorative = false, start = "top 72%" }: TitleRevealOptions = {},
) {
  const motion = useMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !motion) return;
    const { gsap, SplitText } = motion;

    const mm = gsap.matchMedia();
    mm.add(MOTION_QUERY, () => {
      el.classList.add("title-reveal");
      const split = SplitText.create(el, {
        type: "chars",
        mask: "chars",
        charsClass: "char",
        aria: decorative ? "none" : "auto",
        // 글꼴이 늦게 들어오거나 폭이 바뀌면 다시 나누고, 그때마다 아래 애니메이션을 새로 만든다
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.chars, {
            yPercent: 100,
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.035,
            scrollTrigger: {
              trigger: trigger?.current ?? el,
              start,
              toggleActions: "play none none reverse",
            },
          }),
      });
      return () => {
        split.revert();
        el.classList.remove("title-reveal");
      };
    });
    return () => mm.revert();
  }, [motion, ref, trigger, decorative, start]);
}
