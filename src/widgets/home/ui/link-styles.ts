// 메인 원페이지 링크·버튼 클래스 (transition-all 금지, 터치 영역 44px)
// duration-150 = 6절 duration-fast(150ms) 값

export const focusRing =
  "focus-visible:ring-primary focus-visible:ring-offset-background focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none";

const buttonBase = `inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-medium duration-150 transition-[color,background-color,border-color,transform] active:scale-[0.97] ${focusRing}`;

/** 한 화면에 하나만 쓰는 채움 Primary 버튼. 액센트 바탕에 흰 글자(대비 약 5:1) */
export const primaryButtonClass = `${buttonBase} bg-accent text-white shadow-sm hover:bg-accent-ink`;

export const outlineButtonClass = `${buttonBase} border border-border bg-surface text-foreground hover:border-primary hover:bg-surface-elevated`;

/** 정보형 텍스트 링크 ("롯데호텔 사례 보기") */
export const textLinkClass = `inline-flex min-h-11 items-center gap-1 rounded-sm text-sm font-medium text-primary underline-offset-4 duration-150 transition-[color,opacity] hover:underline active:opacity-70 ${focusRing}`;

/** 카드 안의 컴팩트 텍스트 링크 (터치 영역 44px) */
export const compactLinkClass = `inline-flex min-h-11 items-center rounded-sm px-1 text-sm font-medium text-primary underline-offset-4 duration-150 transition-[color,opacity] hover:underline active:opacity-70 motion-reduce:transition-none ${focusRing}`;

/** 보조 외부 링크 (사이트·GitHub) */
export const subtleLinkClass = `inline-flex min-h-11 items-center gap-1 rounded-sm text-sm font-medium text-subtle underline-offset-4 duration-150 transition-colors hover:text-foreground hover:underline active:opacity-70 ${focusRing}`;

export const chipClass =
  "inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground";
