"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useResume } from "@/features/resume";
import { ENV } from "@/shared/env";
import { gsap, registerGsapPlugins } from "@/shared/lib/gsap-plugins";
import { HERO_MOTION_QUERY, MOTION_QUERY } from "@/shared/lib/motion";
import { CanvasBoundary } from "./canvas/CanvasBoundary";
import {
  heroCopyFade,
  heroLabelOpacity,
  heroLayers,
} from "../model/hero-layers";
import { primaryButtonClass, textLinkClass } from "./link-styles";

// WebGL은 클라이언트에서만, 필요할 때 불러온다(정적 export라 서버 렌더가 없다).
const HeroPlatesCanvas = dynamic(() => import("./canvas/HeroPlatesCanvas"), {
  ssr: false,
});
const InkGradientCanvas = dynamic(() => import("./canvas/InkGradientCanvas"), {
  ssr: false,
});

/**
 * 히어로: "화면 한 장을 레이어로 뜯어 보기".
 * 이름·직함·레이어 문구는 모두 DOM에 있다. 3D 판과 shader gradient는 그 뒤의 장식이다.
 * 모션 모드(데스크톱, reduced-motion 아님)에서만 섹션이 고정되고 스크롤로 판이 벌어진다.
 */
export function LayeredHero() {
  const { resumeUrl, hasResume } = useResume();
  const sectionRef = useRef<HTMLElement>(null);
  const labelEls = useRef<(HTMLElement | null)[]>([]);
  const copyRef = useRef<HTMLDivElement>(null);
  const giantRef = useRef<HTMLHeadingElement>(null);
  const progressRef = useRef(0);
  const invalidateRef = useRef<(() => void) | null>(null);

  const [pinned, setPinned] = useState(false);
  const [gradientAllowed, setGradientAllowed] = useState(false);
  const [near, setNear] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  const handleCanvasReady = useCallback(() => setCanvasReady(true), []);

  // 화면 근처에 있을 때만 캔버스를 올린다(멀어지면 내려서 GPU를 쉬게 한다)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: "25% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mql = window.matchMedia(MOTION_QUERY);
    const sync = () => setGradientAllowed(mql.matches);
    sync();
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    registerGsapPlugins();

    const mm = gsap.matchMedia();
    mm.add(HERO_MOTION_QUERY, () => {
      setPinned(true);
      const labels = labelEls.current;
      const state = { p: 0 };

      const apply = () => {
        progressRef.current = state.p;
        labels.forEach((label, index) => {
          if (label) {
            label.style.opacity = heroLabelOpacity(state.p, index).toFixed(3);
          }
        });
        // 시차: 큰 이름은 조금만, 오른쪽 문단은 더 빨리 올라가며 사라진다
        const copy = copyRef.current;
        if (copy) {
          const fade = heroCopyFade(state.p);
          copy.style.opacity = fade.toFixed(3);
          copy.style.transform = `translate3d(0, ${(-state.p * 420).toFixed(1)}px, 0)`;
          copy.style.visibility = fade < 0.01 ? "hidden" : "visible";
        }
        if (giantRef.current) {
          giantRef.current.style.transform = `translate3d(0, ${(-state.p * 36).toFixed(1)}px, 0)`;
        }
        invalidateRef.current?.();
      };

      gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: apply,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
        },
      });
      apply();

      return () => {
        setPinned(false);
        setCanvasReady(false);
        progressRef.current = 0;
        labels.forEach((label) => {
          if (label) {
            label.style.opacity = "";
            label.style.transform = "";
          }
        });
        copyRef.current?.removeAttribute("style");
        giantRef.current?.removeAttribute("style");
      };
    });

    return () => mm.revert();
  }, []);

  const showPlates = pinned && near;
  const showGradient = gradientAllowed && near;
  const anchored = showPlates && canvasReady;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="lh"
      aria-labelledby="hero-heading"
    >
      <div className="lh-stage">
        <div className="lh-bg" aria-hidden="true">
          {showGradient ? (
            <div className="lh-bg-canvas">
              <CanvasBoundary>
                <InkGradientCanvas />
              </CanvasBoundary>
            </div>
          ) : null}
          <div className="lh-scrim" />
        </div>

        {showPlates ? (
          <div className="lh-canvas" aria-hidden="true">
            <CanvasBoundary>
              <HeroPlatesCanvas
                progressRef={progressRef}
                labelEls={labelEls}
                invalidateRef={invalidateRef}
                onReady={handleCanvasReady}
              />
            </CanvasBoundary>
          </div>
        ) : null}

        {/* 이름이 곧 큰 타이포다. 왼쪽 아래에 놓고, 유리판은 그 앞을 지나간다 */}
        <h1 id="hero-heading" ref={giantRef} className="lh-heading">
          김기현
        </h1>

        <div ref={copyRef} className="lh-copy">
          <p lang="en" className="lh-role">
            Web Frontend Developer
          </p>
          <p className="lh-lead">
            화면 한 장 뒤의 구조를 만드는 프론트엔드 개발자입니다.
          </p>

          <div
            className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2"
            role="group"
            aria-label="주요 링크"
          >
            {hasResume ? (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={primaryButtonClass}
              >
                이력서 보기
                <span className="sr-only">(새 창)</span>
              </a>
            ) : null}
            <a href="#projects" className={textLinkClass}>
              프로젝트 보기
            </a>
            {ENV.EMAIL ? (
              <a href={`mailto:${ENV.EMAIL}`} className={textLinkClass}>
                이메일 보내기
              </a>
            ) : null}
          </div>
        </div>

          <div
            className="lh-layers"
            data-anchored={anchored ? "" : undefined}
          >
            {/* 캔버스가 없을 때(모바일, reduced-motion, WebGL 실패) 보이는 CSS 판 */}
            <div className="lh-plates" aria-hidden="true">
              {heroLayers.map((layer, index) => (
                <span
                  key={layer.key}
                  style={{ "--i": heroLayers.length - 1 - index } as React.CSSProperties}
                />
              ))}
            </div>

            <h2 id="hero-layers-heading" className="sr-only">
              화면 한 장을 이루는 레이어와 맡은 일
            </h2>
            <ol aria-labelledby="hero-layers-heading" className="lh-layer-list">
              {heroLayers.map((layer, index) => (
                <li
                  key={layer.key}
                  ref={(node) => {
                    labelEls.current[index] = node;
                  }}
                  className="lh-layer"
                  style={{ "--i": index } as React.CSSProperties}
                >
                  <p className="lh-layer-title">{layer.title}</p>
                  <p className="lh-layer-work">{layer.work}</p>
                </li>
              ))}
            </ol>
          </div>
      </div>
    </section>
  );
}
