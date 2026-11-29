// 메인 원페이지 링크·버튼 클래스 (transition-all 금지, 터치 영역 44px)
// duration-150 = 6절 duration-fast(150ms) 값

const focusRing =
  "focus-visible:ring-primary focus-visible:ring-offset-background focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none";

const buttonBase = `inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-medium duration-150 transition-[color,background-color,border-color,transform] active:scale-[0.97] ${focusRing}`;

/** 한 화면에 하나만 쓰는 채움 Primary 버튼. 다크모드에서는 primary-dark로 흰 글자 대비 확보 */
export const primaryButtonClass = `${buttonBase} bg-primary text-white shadow-sm hover:bg-primary-dark dark:bg-primary-dark dark:hover:bg-primary-dark/85`;

export const outlineButtonClass = `${buttonBase} border border-border bg-surface text-foreground hover:border-primary hover:bg-surface-elevated`;

/** 정보형 텍스트 링크 ("롯데호텔 사례 보기") */
export const textLinkClass = `inline-flex min-h-11 items-center gap-1 rounded-sm text-sm font-medium text-primary underline-offset-4 duration-150 transition-[color,opacity] hover:underline active:opacity-70 ${focusRing}`;

/** 보조 외부 링크 (사이트·GitHub) */
export const subtleLinkClass = `inline-flex min-h-11 items-center gap-1 rounded-sm text-sm font-medium text-subtle underline-offset-4 duration-150 transition-colors hover:text-foreground hover:underline active:opacity-70 ${focusRing}`;

export const chipClass =
  "inline-flex items-center rounded-sm border border-border bg-surface-elevated px-2 py-0.5 text-xs font-medium text-subtle";
