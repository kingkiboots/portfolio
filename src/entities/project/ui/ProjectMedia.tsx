"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { getAssetPath } from "@/shared/lib/get-asset-path";
import { useMediaQuery } from "@/shared/lib/use-media-query";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

interface ProjectMediaProps {
  /** 정지 썸네일. 없으면 children(빈 카드 표시)을 보여 준다 */
  thumbnail?: string;
  gif?: string;
  /** true인 동안에만 gif를 불러와 재생한다. 호버와 상관없이 부모가 정한다 */
  playing: boolean;
  alt: string;
  className?: string;
  /** 썸네일이 없거나 깨졌을 때의 대체 내용 */
  children?: ReactNode;
}

/**
 * 프로젝트 썸네일과 gif.
 * - 평소에는 정지 썸네일만 그린다. gif 요소는 playing이 될 때 처음 만들어지므로 그 전에는 내려받지 않는다.
 * - playing이면 썸네일을 흐리게 물리고 그 위에 gif 패널을 띄운다(다 받은 뒤에 나타난다).
 * - prefers-reduced-motion이면 playing이어도 썸네일을 유지한다. gif가 없으면 썸네일만.
 */
export function ProjectMedia({
  thumbnail,
  gif,
  playing,
  alt,
  className = "",
  children,
}: ProjectMediaProps) {
  const reducedMotion = useMediaQuery(REDUCED_MOTION_QUERY);
  const [thumbnailFailed, setThumbnailFailed] = useState(false);
  const [gifFailed, setGifFailed] = useState(false);
  const [gifReady, setGifReady] = useState(false);
  const gifRef = useRef<HTMLImageElement>(null);

  const showGif = playing && Boolean(gif) && !reducedMotion && !gifFailed;
  const hasThumbnail = Boolean(thumbnail) && !thumbnailFailed;

  useEffect(() => {
    if (!showGif) {
      setGifReady(false);
      return;
    }
    // 캐시에 있어 onLoad보다 먼저 끝난 경우
    if (gifRef.current?.complete && gifRef.current.naturalWidth > 0) {
      setGifReady(true);
    }
  }, [showGif]);

  const gifOn = showGif && gifReady;

  return (
    <div
      className={`relative grid h-full w-full place-items-center overflow-hidden ${className}`}
      data-gif={gifOn ? "" : undefined}
    >
      {hasThumbnail ? (
        <img
          src={getAssetPath(thumbnail!)}
          alt={alt}
          loading="lazy"
          onError={() => setThumbnailFailed(true)}
          className={`h-full w-full object-cover transition-[filter,scale] duration-500 ${
            gifOn ? "scale-110 blur-sm brightness-50 saturate-150" : ""
          }`}
        />
      ) : (
        children
      )}
      {showGif ? (
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
            hasThumbnail ? "" : "bg-black/40"
          } ${gifOn ? "opacity-100" : "opacity-0"}`}
        >
          <img
            ref={gifRef}
            src={getAssetPath(gif!)}
            alt={`${alt} 데모`}
            onLoad={() => setGifReady(true)}
            onError={() => setGifFailed(true)}
            className="max-h-[90%] max-w-[92%] rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.55)] ring-1 ring-white/25"
          />
        </div>
      ) : null}
    </div>
  );
}
