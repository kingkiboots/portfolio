"use client";

import { useRef, type ReactNode } from "react";
import { useTitleReveal } from "@/shared/lib/use-title-reveal";

interface RevealTitleProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

/** 화면에 들어올 때 글자가 아래에서 하나씩 올라오는 섹션 제목(h2). 원문은 aria-label로 남는다 */
export function RevealTitle({ id, className, children }: RevealTitleProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  useTitleReveal(ref, { start: "top 82%" });
  return (
    <h2 ref={ref} id={id} className={className}>
      {children}
    </h2>
  );
}
