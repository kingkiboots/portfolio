"use client";

import { useRef, type ReactNode } from "react";
import { useHeadingReveal } from "@/shared/lib/use-heading-reveal";

interface RevealTitleProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

/** 화면에 들어올 때 아래에서 부드럽게 떠오르는 섹션 제목(h2). reduced-motion·JS 꺼짐에서는 그대로 보인다 */
export function RevealTitle({ id, className, children }: RevealTitleProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  useHeadingReveal(ref);
  return (
    <h2 ref={ref} id={id} className={className}>
      {children}
    </h2>
  );
}
