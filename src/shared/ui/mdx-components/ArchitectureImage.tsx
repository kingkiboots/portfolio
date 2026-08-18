import { CommonImage } from "@/shared/ui";
import { Caption } from "./Caption";

interface ArchitectureImageProps {
  src: string;
  caption?: string;
  alt?: string;
  isFullWidthString?: "true" | "false";
}

export function ArchitectureImage({
  src,
  caption,
  alt,
  isFullWidthString = "true",
}: ArchitectureImageProps) {
  const isFullWidth = isFullWidthString === "true";
  return (
    <figure className="my-8">
      <div className="border-border bg-surface flex items-center justify-center overflow-hidden rounded-lg border shadow-sm">
        <CommonImage
          src={src}
          alt={alt || caption || "Architecture diagram"}
          // max-h로 높이를 제한하되 object-contain으로 원본 비율 유지 (세로로 긴 다이어그램 대응)
          className={`max-h-[clamp(14rem,50vh,28rem)] object-contain ${
            isFullWidth ? "w-full" : "w-auto max-w-full"
          }`}
          aspectRatio={isFullWidth ? "wide" : "square"}
        />
      </div>
      {caption && <Caption>{caption}</Caption>}
    </figure>
  );
}
