"use client";

import { useEffect } from "react";
import {
  useHeaderVisibility,
  type UseHeaderVisibilityOptions,
} from "@/shared/lib";

const isAtDocumentEnd = () =>
  window.innerHeight + window.scrollY >=
  document.documentElement.scrollHeight - 2;

// 하단 내비바 노출 규칙
// - 문서 끝: 노출 (본문 <main>의 하단 여백 위에 놓이므로 본문을 가리지 않음)
// - 문서 최상단: 숨김 (첫 화면 하단 본문을 가리지 않음)
// - 스크롤 다운: 숨김 / 스크롤 업: 노출
const onScroll: NonNullable<UseHeaderVisibilityOptions["onScroll"]> = ({
  scrollY,
  direction,
}) => {
  if (isAtDocumentEnd()) return true;
  if (scrollY <= 0) return false;
  return direction === "up";
};

const onClick: NonNullable<UseHeaderVisibilityOptions["onClick"]> = (
  { target },
  isVisible,
) => {
  if (target instanceof Element && target.closest("[data-header-chrome]")) {
    return undefined;
  }
  return !isVisible;
};

export function useNavBarVisibility() {
  const visibility = useHeaderVisibility({
    onScroll,
    onClick,
    initialVisible: false,
  });
  const { show } = visibility;

  // 스크롤이 없는 짧은 페이지는 처음부터 문서 끝이므로 노출
  useEffect(() => {
    if (isAtDocumentEnd()) show();
  }, [show]);

  return visibility;
}
