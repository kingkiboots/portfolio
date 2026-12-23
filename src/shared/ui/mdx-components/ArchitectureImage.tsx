"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { FiMinus, FiPlus, FiX, FiZoomIn } from "react-icons/fi";
import { CommonImage } from "@/shared/ui";
import { Caption } from "./Caption";

interface ArchitectureImageProps {
  src: string;
  caption?: string;
  alt?: string;
  isFullWidthString?: "true" | "false";
  /** 빌드 시 rehypeImageDimensions가 public/ 파일에서 읽어 붙인다. 로드 전 자리를 잡아 둔다 */
  width?: number | string;
  height?: number | string;
}

// 1은 맞춤(fit), 그 외는 라이트박스 뷰포트 너비 기준 배율
const ZOOM_STEPS = [1, 1.5, 2, 3] as const;
const FIT_INDEX = 0;
const TOGGLE_INDEX = ZOOM_STEPS.indexOf(2);

const toolbarButtonClass =
  "text-subtle hover:bg-surface-elevated hover:text-foreground focus-visible:ring-primary inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-sm font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40";

export function ArchitectureImage({
  src,
  caption,
  alt,
  isFullWidthString = "true",
  width,
  height,
}: ArchitectureImageProps) {
  const isFullWidth = isFullWidthString === "true";
  const imageAlt = alt || caption || "Architecture diagram";
  const title = caption || alt || "아키텍처 다이어그램";

  return (
    <figure className="my-8">
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label={`${title} 확대 보기`}
            className="group border-border bg-surface focus-visible:ring-primary focus-visible:ring-offset-background relative flex w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-lg border shadow-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <CommonImage
              src={src}
              alt={imageAlt}
              width={width}
              height={height}
              // max-h로 높이를 제한하되 object-contain으로 원본 비율 유지 (세로로 긴 다이어그램 대응)
              // 다크: 밝은 배경(#F8FAFC) SVG가 눈부시지 않게 밝기만 살짝 낮춘다(색이 바뀌는 invert는 쓰지 않는다)
              className={`max-h-[clamp(18rem,68vh,40rem)] object-contain dark:brightness-[0.90] dark:contrast-[1.03] ${
                isFullWidth ? "w-full" : "w-auto max-w-full"
              }`}
              aspectRatio={isFullWidth ? "wide" : "square"}
            />
            {/* 확대 힌트: 항상 보이고, hover/focus 시 더 선명해진다.
                테마 토큰 대신 고정된 어두운 바탕 + 흰 글자를 써서 라이트·다크, 밝은 SVG·어두운 스크린샷 어디서나 같은 대비를 낸다 */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 right-2 inline-flex items-center gap-1 rounded-md border border-white/15 bg-slate-900/80 px-2 py-1 text-xs font-medium text-white opacity-90 shadow-sm backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              <FiZoomIn className="h-3.5 w-3.5" />
              확대
            </span>
          </button>
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs" />
          <Dialog.Content className="border-border bg-surface fixed top-1/2 left-1/2 z-50 flex h-[92dvh] max-h-[92vh] w-[95vw] max-w-[95vw] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-lg border shadow-xl focus:outline-none">
            {/* 닫히면 언마운트되므로 배율은 다음에 열 때 항상 맞춤으로 초기화된다 */}
            <LightboxBody src={src} alt={imageAlt} title={title} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      {caption && <Caption>{caption}</Caption>}
    </figure>
  );
}

interface LightboxBodyProps {
  src: string;
  alt: string;
  title: string;
}

function LightboxBody({ src, alt, title }: LightboxBodyProps) {
  const [zoomIndex, setZoomIndex] = useState(FIT_INDEX);
  const viewportRef = useRef<HTMLDivElement>(null);
  // 배율이 바뀌어도 보고 있던 지점이 유지되도록, 변경 직전 화면 중심의 상대 위치를 기억한다
  const centerRef = useRef({ x: 0.5, y: 0.5 });

  const zoom = ZOOM_STEPS[zoomIndex];
  const isFit = zoomIndex === FIT_INDEX;
  const zoomLabel = isFit ? "맞춤" : `${Math.round(zoom * 100)}%`;

  const changeZoom = useCallback((next: number | ((prev: number) => number)) => {
    const el = viewportRef.current;
    if (el) {
      centerRef.current = {
        x: (el.scrollLeft + el.clientWidth / 2) / el.scrollWidth,
        y: (el.scrollTop + el.clientHeight / 2) / el.scrollHeight,
      };
    }
    setZoomIndex(next);
  }, []);

  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    el.scrollLeft = centerRef.current.x * el.scrollWidth - el.clientWidth / 2;
    el.scrollTop = centerRef.current.y * el.scrollHeight - el.clientHeight / 2;
  }, [zoomIndex]);

  return (
    <>
      <div className="border-border flex shrink-0 items-center justify-between gap-2 border-b py-1 pr-1 pl-4">
        <Dialog.Title className="text-foreground min-w-0 truncate text-sm font-medium">
          {title}
        </Dialog.Title>
        <VisuallyHidden asChild>
          <Dialog.Description>
            확대·축소 버튼이나 이미지를 눌러 배율을 바꾸고, 확대한 상태에서는
            스크롤로 이동할 수 있습니다. Esc 키를 누르면 닫힙니다.
          </Dialog.Description>
        </VisuallyHidden>

        <div className="flex shrink-0 items-center">
          <button
            type="button"
            aria-label="축소"
            disabled={isFit}
            onClick={() => changeZoom((i) => Math.max(FIT_INDEX, i - 1))}
            className={toolbarButtonClass}
          >
            <FiMinus aria-hidden="true" className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={`현재 배율 ${zoomLabel}, 맞춤으로 초기화`}
            disabled={isFit}
            onClick={() => changeZoom(FIT_INDEX)}
            className={`${toolbarButtonClass} px-1 tabular-nums disabled:opacity-100`}
          >
            {zoomLabel}
          </button>
          <button
            type="button"
            aria-label="확대"
            disabled={zoomIndex === ZOOM_STEPS.length - 1}
            onClick={() =>
              changeZoom((i) => Math.min(ZOOM_STEPS.length - 1, i + 1))
            }
            className={toolbarButtonClass}
          >
            <FiPlus aria-hidden="true" className="h-4 w-4" />
          </button>
          <span aria-hidden="true" className="bg-border mx-1 h-5 w-px" />
          <Dialog.Close aria-label="확대 보기 닫기" className={toolbarButtonClass}>
            <FiX aria-hidden="true" className="h-5 w-5" />
          </Dialog.Close>
        </div>
      </div>

      <div
        ref={viewportRef}
        role="region"
        aria-label={`${title} 보기 영역`}
        tabIndex={0}
        className="focus-visible:ring-primary min-h-0 flex-1 overflow-auto overscroll-contain p-2 focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset sm:p-4"
      >
        {/* m-auto 중앙 정렬: 이미지가 뷰포트보다 커져도 왼쪽·위쪽이 잘리지 않고 스크롤된다 */}
        <div className={`flex w-full ${isFit ? "h-full" : "min-h-full"}`}>
          <CommonImage
            src={src}
            alt={alt}
            loading="eager"
            onClick={() =>
              changeZoom((i) => (i === FIT_INDEX ? TOGGLE_INDEX : FIT_INDEX))
            }
            style={isFit ? undefined : { width: `${zoom * 100}%` }}
            className={`m-auto dark:brightness-[0.90] dark:contrast-[1.03] ${
              isFit
                ? "max-h-full min-h-0 max-w-full min-w-0 cursor-zoom-in object-contain"
                : "h-auto max-w-none shrink-0 cursor-zoom-out"
            }`}
            aspectRatio="wide"
          />
        </div>
      </div>
    </>
  );
}
