"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { HERO_MOTION_QUERY } from "@/shared/lib/motion";
import { introLine, introSkipLabel } from "../model/intro-copy";
import {
  getIntroState,
  INTRO_SESSION_KEY,
  INTRO_TIMING,
  clearIntroPending,
  markIntroDone,
  setIntroPhase,
  setIntroRevealHero,
  subscribeIntro,
  type IntroMode,
  type IntroPhase,
} from "../model/intro-state";

/** 데스크톱에서 3D 캔버스 첫 프레임을 기다리는 최대 시간(인트로 마운트 기준). 넘기면 텍스트 전용 인트로로 폴백한다 */
const CANVAS_WAIT_FALLBACK_MS = 1200;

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
 * 메인 첫 방문 인트로.
 * - 데스크톱(3D 판 가능): 판이 가운데에 쌓임 → 문구 2단계 등장(ATAD 방식) → 문구 사라지며 판이 히어로 위치로 이동 → 이름·소개 등장.
 * - 모바일·WebGL 실패 폴백: 텍스트 전용 2단계 페이드(ATAD 방식).
 * - 서버 HTML에는 없고(클라이언트 전용), 세션당 한 번만, reduced-motion에서는 띄우지 않는다.
 */
export function IntroOverlay() {
  const [phase, setPhase] = useState<IntroPhase>("idle");
  const [mode, setMode] = useState<IntroMode>("text");
  const [skipping, setSkipping] = useState(false);
  const skipRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);
  const rafRef = useRef<number>(0);
  const sequenceStartedRef = useRef(false);
  const finishedRef = useRef(false);

  const clearScheduled = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearScheduled();
    setPhase("done");
    markIntroDone();
  }, [clearScheduled]);

  const startTextSequence = useCallback(() => {
    if (sequenceStartedRef.current || finishedRef.current) return;
    sequenceStartedRef.current = true;
    clearScheduled();
    setMode("text");
    // 첫 페인트(opacity: 0) 뒤에 sentence로 넘겨 CSS 2단계 트랜지션이 확실히 돌게 한다
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      if (finishedRef.current) return;
      setPhase("sentence");
      setIntroPhase("sentence", { mode: "text", revealHero: false });
      timers.current.push(
        window.setTimeout(() => {
          setPhase("moving");
          setIntroPhase("moving", { mode: "text", revealHero: true });
        }, INTRO_TIMING.textSentenceMs),
        window.setTimeout(
          finish,
          INTRO_TIMING.textSentenceMs + INTRO_TIMING.textFadeOutMs,
        ),
      );
    });
  }, [clearScheduled, finish]);

  const start3dSequence = useCallback(() => {
    if (sequenceStartedRef.current || finishedRef.current) return;
    sequenceStartedRef.current = true;
    clearScheduled();
    setMode("3d");
    setPhase("stacking");
    setIntroPhase("stacking", { mode: "3d", revealHero: false });

    // 단계마다 "실제로 그 단계가 시작된 뒤" 다음 단계까지의 시간을 잰다.
    // 시작 시점 기준 절대 시각으로 잡으면, 판 첫 프레임의 긴 작업에 앞 단계 타이머만 밀렸을 때
    // 문구 단계가 짧아져 오른쪽 문구가 다 나타나기 전에 사라진다.
    timers.current.push(
      window.setTimeout(() => {
        if (finishedRef.current) return;
        setPhase("sentence");
        setIntroPhase("sentence", { mode: "3d", revealHero: false });
        timers.current.push(
          window.setTimeout(() => {
            if (finishedRef.current) return;
            setPhase("moving");
            setIntroPhase("moving", { mode: "3d", revealHero: false });
            timers.current.push(
              window.setTimeout(() => {
                if (!finishedRef.current) setIntroRevealHero(true);
              }, INTRO_TIMING.heroRevealOffsetMs),
              window.setTimeout(finish, INTRO_TIMING.moveMs),
            );
          }, INTRO_TIMING.sentenceMs),
        );
      }, INTRO_TIMING.stackMs),
    );
  }, [clearScheduled, finish]);

  const skip = useCallback(() => {
    if (finishedRef.current) return;
    clearScheduled();
    sequenceStartedRef.current = true;
    setSkipping(true);
    setPhase("skipping");
    setIntroPhase("skipping", { revealHero: true });
    timers.current.push(window.setTimeout(finish, INTRO_TIMING.skipMs));
  }, [clearScheduled, finish]);

  // 첫 마운트에서 인트로 실행 여부와 모드 결정
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || seenThisSession()) {
      finishedRef.current = true;
      setPhase("done");
      markIntroDone();
      clearIntroPending();
      return;
    }
    rememberSeen();
    const canUse3d =
      window.matchMedia(HERO_MOTION_QUERY).matches && window.scrollY <= 40;
    const initialMode: IntroMode = canUse3d ? "3d" : "text";
    setMode(initialMode);
    setPhase("waiting");
    setIntroPhase("waiting", { mode: initialMode, revealHero: false });
    // 이제부터는 data-intro-phase가 히어로 글자를 숨기므로, 첫 페인트 전 숨김 속성은 넘기고 지운다(판은 쌓임 단계에서 보여야 한다)
    clearIntroPending();
    return () => clearScheduled();
  }, [clearScheduled]);

  // 부트·3D 캔버스 준비에 맞춰 시퀀스 시작 (WebGL 실패·지연 시 텍스트 전용 폴백)
  useEffect(() => {
    if (phase !== "waiting" || sequenceStartedRef.current) return;

    if (mode === "text") {
      startTextSequence();
      return;
    }

    const checkCanvas = () => {
      const current = getIntroState();
      if (current.canvasFailed) {
        startTextSequence();
        return true;
      }
      if (current.canvasReady) {
        start3dSequence();
        return true;
      }
      return false;
    };

    if (checkCanvas()) return;

    const unsub = subscribeIntro(() => {
      if (checkCanvas()) unsub();
    });
    const fallbackTimer = window.setTimeout(() => {
      unsub();
      if (!sequenceStartedRef.current && !finishedRef.current) {
        startTextSequence();
      }
    }, CANVAS_WAIT_FALLBACK_MS);

    return () => {
      unsub();
      window.clearTimeout(fallbackTimer);
    };
  }, [phase, mode, start3dSequence, startTextSequence]);

  const visible = phase !== "idle" && phase !== "done";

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
      data-mode={mode}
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
