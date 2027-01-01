"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ENV } from "@/shared/env";
import {
  registerPreload,
  useBoot,
} from "@/shared/lib/motion-runtime";
import { HERO_MOTION_QUERY, MOTION_QUERY } from "@/shared/lib/motion";
import { analyticsAttrs } from "@/shared/lib/analytics/attrs";
import { useSectionView } from "@/shared/lib/analytics/use-section-view";
import { CanvasBoundary } from "./canvas/CanvasBoundary";
import {
  heroCopyFade,
  heroLabelOpacity,
  heroLayers,
} from "../model/hero-layers";
import {
  markHeroCanvasFailed,
  markHeroCanvasReady,
} from "../model/intro-state";
import { primaryButtonClass, textLinkClass } from "./link-styles";
import { HeroMeta } from "./HeroMeta";

// WebGL은 클라이언트에서만, 필요할 때 불러온다(정적 export라 서버 렌더가 없다).
const HeroPlatesCanvas = dynamic(() => import("./canvas/HeroPlatesCanvas"), {
  ssr: false,
});
// 유리 라벨의 굴절 지도: 가운데는 중립(변위 없음), 가장자리로 갈수록 안쪽 화소를 끌어온다.
// R 채널이 가로, G 채널이 세로 변위다.
const LIQUID_MAP = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="x" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".16" stop-color="#800000"/><stop offset=".84" stop-color="#800000"/><stop offset="1" stop-color="#f00"/></linearGradient><linearGradient id="y" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".28" stop-color="#008000"/><stop offset=".72" stop-color="#008000"/><stop offset="1" stop-color="#0f0"/></linearGradient></defs><rect width="100" height="100" fill="url(#x)"/><rect width="100" height="100" fill="url(#y)" style="mix-blend-mode:screen"/></svg>`,
)}`;

const InkGradientCanvas = dynamic(() => import("./canvas/InkGradientCanvas"), {
  ssr: false,
});

// 로딩 오버레이 동안 three/R3F와 shader gradient 청크를 미리 받아 둔다
registerPreload(() => import("./canvas/HeroPlatesCanvas"));
registerPreload(() => import("./canvas/InkGradientCanvas"));

/**
 * 히어로: "화면 한 장을 레이어로 뜯어 보기".
 * 이름·직함·레이어 문구는 모두 DOM에 있다. 3D 판과 shader gradient는 그 뒤의 장식이다.
 * 모션 모드(데스크톱, reduced-motion 아님)에서만 섹션이 고정되고 스크롤로 판이 벌어진다.
 */
export function LayeredHero() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionView(sectionRef, "about");
  const labelEls = useRef<(HTMLElement | null)[]>([]);
  const copyRef = useRef<HTMLDivElement>(null);
  const giantRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const invalidateRef = useRef<(() => void) | null>(null);
  const pointerRef = useRef({
    targetX: 0,
    targetY: 0,
    x: 0,
    y: 0,
  });

  const [pinned, setPinned] = useState(false);
  // 히어로 3D 미디어 쿼리 일치 여부. 부트(무거운 JS 프리로드)를 기다리지 않고 판 캔버스를 먼저 올리려고 따로 본다
  const [heroMotion, setHeroMotion] = useState(false);
  const [gradientAllowed, setGradientAllowed] = useState(false);
  const [near, setNear] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [refract, setRefract] = useState(false);

  // SVG 필터를 backdrop-filter로 쓸 수 있는 것은 Chromium 계열뿐이다. 그 밖에서는 CSS 블러 유리(폴백)로 둔다
  useEffect(() => {
    const isChromium =
      "chrome" in window &&
      typeof CSS !== "undefined" &&
      CSS.supports("backdrop-filter", "url(#lh-liquid)");
    setRefract(isChromium);
  }, []);

  const { ready: bootReady, runtime } = useBoot();
  const motion = bootReady ? runtime : null;

  const handleCanvasReady = useCallback(() => {
    setCanvasReady(true);
    markHeroCanvasReady();
  }, []);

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
    const mql = window.matchMedia(HERO_MOTION_QUERY);
    const sync = () => setHeroMotion(mql.matches);
    sync();
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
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
    if (!section || !motion) return;
    const { gsap } = motion;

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
  }, [motion]);

  // 판 캔버스는 부트(모션 엔진·프리로드)를 기다리지 않고, 히어로 3D 조건이 맞으면 바로 올린다.
  // 인트로 판 쌓임이 부트 완료를 기다리지 않게 하기 위해서다. pinned는 부트 뒤 GSAP이 켜므로 둘 중 하나면 올린다.
  const showPlates = (pinned || heroMotion) && near;
  const showGradient = bootReady && gradientAllowed && near;
  // 데스크톱 포인터 기울임: 마우스(fine pointer)이고 reduced-motion이 아닐 때만.
  // 상태는 쓰지 않고 ref만 갱신해 다시 그리지 않는다.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !showPlates) return;
    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!fine.matches) return;
    const pointer = pointerRef.current;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      if (rect.height === 0 || rect.width === 0) return;
      pointer.targetX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      // 히어로 섹션은 고정 구간 때문에 여러 화면 높이라, 세로는 보이는 화면 기준으로 잰다
      pointer.targetY = Math.max(-1, Math.min(1, (event.clientY / window.innerHeight) * 2 - 1));
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          invalidateRef.current?.();
        });
      }
    };
    const onLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
      invalidateRef.current?.();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
      pointer.targetX = 0;
      pointer.targetY = 0;
      pointer.x = 0;
      pointer.y = 0;
    };
  }, [showPlates]);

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
            <CanvasBoundary onError={markHeroCanvasFailed}>
              <HeroPlatesCanvas
                progressRef={progressRef}
                labelEls={labelEls}
                invalidateRef={invalidateRef}
                pointerRef={pointerRef}
                onReady={handleCanvasReady}
              />
            </CanvasBoundary>
          </div>
        ) : null}

        {/* 이름이 곧 큰 타이포다. 왼쪽 아래에 놓고, 유리판은 그 앞을 지나간다 */}
        {/* 재직 정보 줄과 이름을 한 덩어리로 둔다. 스크롤 시차는 이 덩어리에 건다 */}
        <div ref={giantRef} className="lh-identity">
          <HeroMeta />
          <h1 id="hero-heading" className="lh-heading">
            <span className="lh-reveal-inner">김기현</span>
          </h1>
        </div>

        <div ref={copyRef} className="lh-copy">
          <div className="lh-reveal-inner">
            <p lang="en" className="lh-role">
              Web Frontend Developer
            </p>
            <p className="lh-lead">
              프론트엔드 개발자로서 여러 업무 화면이 함께 쓰는 컴포넌트와 라우팅을 개발했습니다.
            </p>

            <div
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2"
              role="group"
              aria-label="주요 링크"
            >
              <a
                href="#projects"
                className={primaryButtonClass}
                {...analyticsAttrs("cta_click", { label: "hero_projects" })}
              >
                프로젝트 보기
              </a>
              {ENV.EMAIL ? (
                <a
                  href={`mailto:${ENV.EMAIL}`}
                  className={textLinkClass}
                  {...analyticsAttrs("contact_click", {
                    method: "email",
                    location: "hero",
                  })}
                >
                  이메일 보내기
                </a>
              ) : null}
            </div>
          </div>
        </div>

          <div
            className="lh-layers"
            data-anchored={anchored ? "" : undefined}
            data-refract={refract ? "" : undefined}
          >
            {/* 유리 라벨의 굴절 필터 */}
            <svg
              aria-hidden="true"
              width="0"
              height="0"
              style={{ position: "absolute" }}
            >
              <filter
                id="lh-liquid"
                x="0"
                y="0"
                width="100%"
                height="100%"
                colorInterpolationFilters="sRGB"
              >
                <feImage
                  href={LIQUID_MAP}
                  x="0"
                  y="0"
                  width="100%"
                  height="100%"
                  preserveAspectRatio="none"
                  result="map"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="map"
                  scale="26"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            </svg>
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
