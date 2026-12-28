"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { introLine, introSkipLabel } from "../model/intro-copy";
import { INTRO_SESSION_KEY, markIntroDone } from "../model/intro-state";

// 전체 2.5초 이하: 나타남 0.4초 + 머묾 1.3초 + 사라짐 0.45초
const FADE_IN_MS = 400;
const HOLD_MS = 1300;
const FADE_OUT_MS = 450;
const SKIP_FADE_MS = 250;

type Phase = "hidden" | "in" | "out";

function seenThisSession(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberSeen() {
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
  } catch {
    // 저장소를 쓸 수 없으면 다음 방문에 다시 보여 줄 수 있다
  }
}

/**
 * 메인 첫 방문 인트로. 서버 HTML에는 없고(하이드레이션 뒤 클라이언트에서만 붙인다),
 * 세션당 한 번만, reduced-motion에서는 띄우지 않는다. 떠 있는 동안에만 뒤 화면 조작을 막는다.
 */
export function IntroOverlay() {
  const [phase, setPhase] = useState<Phase>("hidden");
  const [skipping, setSkipping] = useState(false);
  const skipRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);

  const finish = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setPhase("hidden");
    markIntroDone();
  }, []);

  const skip = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setSkipping(true);
    setPhase("out");
    timers.current.push(window.setTimeout(finish, SKIP_FADE_MS));
  }, [finish]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || seenThisSession()) {
      markIntroDone();
      return;
    }
    rememberSeen();
    setPhase("in");
    const outAt = FADE_IN_MS + HOLD_MS;
    timers.current.push(
      window.setTimeout(() => setPhase("out"), outAt),
      window.setTimeout(finish, outAt + FADE_OUT_MS),
    );
    const pending = timers.current;
    return () => {
      pending.forEach((id) => window.clearTimeout(id));
    };
  }, [finish]);

  const visible = phase !== "hidden";

  useEffect(() => {
    if (!visible) return;
    // 스크롤 잠금. Lenis는 wheel을 직접 처리하므로 기본 동작만 막아서는 부족해 캡처 단계에서 막는다.
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const block = (event: Event) => {
      if (event.target instanceof Element && event.target.closest(".intro-skip")) return;
      event.preventDefault();
      event.stopPropagation();
    };
    const blockKeys = (event: KeyboardEvent) => {
      if ([" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
        event.preventDefault();
      }
    };
    window.addEventListener("wheel", block, { passive: false, capture: true });
    window.addEventListener("touchmove", block, { passive: false, capture: true });
    window.addEventListener("keydown", blockKeys, { capture: true });
    skipRef.current?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        skip();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", block, { capture: true });
      window.removeEventListener("touchmove", block, { capture: true });
      window.removeEventListener("keydown", blockKeys, { capture: true });
    };
  }, [visible, skip]);

  if (!visible) return null;

  return createPortal(
    <div
      className="intro-overlay"
      data-phase={phase}
      data-skip={skipping ? "" : undefined}
      data-testid="intro-overlay"
      role="dialog"
      aria-modal="true"
      lang="en"
      aria-label={`${introLine.left} ${introLine.right}`}
    >
      <p className="intro-line" lang="en">
        <span className="intro-line-left">{introLine.left}</span>{" "}
        <span className="intro-line-right">{introLine.right}</span>
      </p>
      <button
        ref={skipRef}
        type="button"
        className="intro-skip"
        onClick={skip}
      >
        {introSkipLabel}
      </button>
    </div>,
    document.body,
  );
}
