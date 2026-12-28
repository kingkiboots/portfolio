"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { heroCompetencies, heroStackPills } from "../model/intro-copy";
import { INTRO_DONE_EVENT, isIntroDone } from "../model/intro-state";

type Style = CSSProperties & Record<`--${string}`, string | number>;

/** 가운데에서 바깥쪽으로 퍼지는 순서: 가운데에서 떨어진 칸 수 */
function centerDistance(index: number, count: number): number {
  return Math.abs(index - (count - 1) / 2);
}

/**
 * 인트로가 끝난 뒤 히어로에 핵심 역량과 주요 스택이 가운데에서 바깥으로 차례로 나타나고,
 * 그 뒤 천천히 떠다닌다. 글은 서버 HTML에 그대로 있고, 숨김은 JS가 켜진 환경의 CSS에서만 건다.
 */
export function HeroIntroPills() {
  const [shown, setShown] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // 데스크톱 고정 히어로에서는 스크롤로 판이 벌어지며 왼쪽으로 오므로, 조금만 내려도 역량·스택을 빠르게 지운다
  useEffect(() => {
    const root = rootRef.current;
    const section = root?.closest<HTMLElement>(".lh");
    if (!root || !section) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const span = section.offsetHeight - window.innerHeight;
      const progress = span > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / span)) : 0;
      const opacity = 1 - Math.min(1, progress / 0.12);
      root.style.opacity = opacity.toFixed(3);
      root.style.visibility = opacity <= 0.01 ? "hidden" : "visible";
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (isIntroDone()) {
      setShown(true);
      return;
    }
    const onDone = () => setShown(true);
    window.addEventListener(INTRO_DONE_EVENT, onDone);
    return () => window.removeEventListener(INTRO_DONE_EVENT, onDone);
  }, []);

  return (
    <div ref={rootRef} className="hi" data-shown={shown ? "" : undefined}>
      <ul className="hi-competencies" aria-label="핵심 역량">
        {heroCompetencies.map((item, index) => (
          <li
            key={item.title}
            className="hi-competency"
            style={
              {
                "--d": centerDistance(index, heroCompetencies.length),
                "--f": index,
              } as Style
            }
          >
            <span className="hi-float">
              <span className="hi-competency-title">{item.title}</span>
              <span className="hi-competency-desc">{item.description}</span>
            </span>
          </li>
        ))}
      </ul>
      <ul className="hi-stack" aria-label="주요 스택">
        {heroStackPills.map((name, index) => (
          <li
            key={name}
            className="hi-pill"
            style={
              {
                "--d": centerDistance(index, heroStackPills.length),
                "--f": index,
              } as Style
            }
          >
            <span className="hi-float">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
