interface ImageGroupProps {
  children: React.ReactNode;
  /** 모바일 기준점 위에서 가로 배치. 기본 md(768px) */
  breakpoint?: "sm" | "md" | "lg";
  className?: string;
}

// Tailwind는 클래스명을 정적으로 스캔하므로 문자열 조합 대신 매핑으로 명시
const rowAt = {
  sm: "sm:flex-row",
  md: "md:flex-row",
  lg: "lg:flex-row",
} as const;

/**
 * ArchitectureImage 여러 장을 가로로 묶는 래퍼.
 * 모바일에서는 세로로 하나씩, breakpoint 이상에서는 균등 너비로 나란히 배치한다.
 * 자식 figure의 세로 마진은 제거하고 그룹 전체에 my-8을 적용한다.
 */
export function ImageGroup({
  children,
  breakpoint = "md",
  className = "",
}: ImageGroupProps) {
  return (
    <div
      className={`my-8 flex flex-col items-stretch gap-4 ${rowAt[breakpoint]} [&>figure]:my-0 [&>figure]:min-w-0 [&>figure]:flex-1 ${className}`}
    >
      {children}
    </div>
  );
}
