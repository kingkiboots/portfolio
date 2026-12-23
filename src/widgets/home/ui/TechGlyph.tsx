import type { TechIcon } from "../model/tech-icons";

/** 기술 아이콘(장식이라 aria-hidden). 브랜드 로고는 브랜드 색으로 채우고, 대체 아이콘은 현재 글자색의 선으로 그린다 */
export function TechGlyph({ icon }: { icon: TechIcon }) {
  if (icon.kind === "brand") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
        <path d={icon.path} fill={icon.hex} />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icon.path} />
    </svg>
  );
}
