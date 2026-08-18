"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { CommonImage } from "./CommonImage";

export interface SliderImage {
  src: string;
  alt: string;
}

interface ImageSliderProps {
  images: SliderImage[];
  className?: string;
}

// 슬라이드 높이. ProjectDetailPage의 단일 이미지 max-height와 동일하게 유지할 것.
const VIEWPORT_HEIGHT = "h-[clamp(16rem,55vh,32rem)]";

const SWIPE_THRESHOLD = 50;

export function ImageSlider({ images, className = "" }: ImageSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const count = images.length;

  const goTo = useCallback(
    (next: number) => {
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const duration = reduceMotion ? 0 : 0.6;

    const tweens = [
      gsap.to(track, {
        xPercent: -100 * index,
        duration,
        ease: "power3.out",
      }),
      // 비활성 슬라이드는 뒤로 물러난 느낌으로
      gsap.to(Array.from(track.children), {
        opacity: (i: number) => (i === index ? 1 : 0.35),
        scale: (i: number) => (i === index ? 1 : 0.92),
        duration,
        ease: "power3.out",
      }),
    ];

    return () => tweens.forEach((tween) => tween.kill());
  }, [index]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;
    goTo(index + (delta < 0 ? 1 : -1));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(index - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(index + 1);
    }
  };

  const handlePrevClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    e.nativeEvent.stopImmediatePropagation();
    goTo(index - 1);
  };

  const handleNextClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    e.nativeEvent.stopImmediatePropagation();
    goTo(index + 1);
  };

  return (
    <div
      className={`group relative ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="프로젝트 이미지"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* Viewport */}
      <div
        className={`bg-surface relative overflow-hidden rounded-xl shadow-lg ${VIEWPORT_HEIGHT}`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => (dragStartX.current = null)}
      >
        <div ref={trackRef} className="flex h-full w-full">
          {images.map((image, i) => (
            <div
              key={image.src}
              className="flex h-full w-full shrink-0 items-center justify-center p-2"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${count}`}
              aria-hidden={i !== index}
            >
              <CommonImage
                src={image.src}
                alt={image.alt}
                loading={i === 0 ? "eager" : "lazy"}
                className="max-h-full w-auto max-w-full rounded-lg object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Prev / Next */}
      <button
        type="button"
        onClick={handlePrevClick}
        aria-label="이전 이미지"
        className="bg-surface/80 text-foreground border-border duration-fast hover:bg-surface absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border opacity-0 shadow-md backdrop-blur transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 max-md:opacity-100"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>
      <button
        type="button"
        onClick={handleNextClick}
        aria-label="다음 이미지"
        className="bg-surface/80 text-foreground border-border duration-fast hover:bg-surface absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border opacity-0 shadow-md backdrop-blur transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 max-md:opacity-100"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      {/* Dots */}
      <div className="mt-4 flex justify-center gap-2">
        {images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            aria-current={i === index}
            aria-label={`${i + 1}번째 이미지로 이동`}
            onClick={() => goTo(i)}
            className={`duration-fast h-2 rounded-full transition-all ${
              i === index ? "bg-primary w-6" : "bg-foreground/25 w-2"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
