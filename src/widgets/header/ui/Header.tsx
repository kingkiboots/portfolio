"use client";

import { memo, useCallback, useEffect, useId, useState } from "react";
import { getAssetPath } from "@/shared/lib";

const navItems = [
  { label: "홈", href: "/#about" },
  { label: "요약", href: "/#summary" },
  { label: "프로젝트", href: "/#projects" },
  { label: "기술", href: "/#skills" },
  { label: "타임라인", href: "/#timeline" },
];

const CONTACT_HREF = "/#contact";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-soft)]";

/**
 * 메인 전용 내비: 화면 위 가운데에 떠 있는 알약.
 * 왼쪽에 풀폭 로고 바를 두지 않고, 섹션 링크와 액센트 "연락하기"만 둔다.
 * 좁은 화면에서는 링크가 "메뉴" 버튼 뒤로 접힌다.
 */
export const Header = memo(() => {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="pill-nav">
      <nav className="pill-nav-bar" aria-label="메인 네비게이션">
        <ul className="hidden items-center gap-0.5 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={getAssetPath(item.href)}
                className={`pill-nav-link ${focusRing}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 좁은 화면: 링크를 메뉴 버튼 뒤로 접는다 */}
        <div className="md:hidden">
          <button
            type="button"
            className={`pill-nav-link ${focusRing}`}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "메뉴 닫기" : "메뉴"}
          </button>
        </div>

        <a
          href={getAssetPath(CONTACT_HREF)}
          className={`pill-nav-cta ${focusRing}`}
          onClick={close}
        >
          연락하기
        </a>

        <div id={panelId} className="md:hidden">
          {open ? (
            <ul className="pill-nav-panel">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={getAssetPath(item.href)}
                    className={`pill-nav-link w-full ${focusRing}`}
                    onClick={close}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </nav>
    </header>
  );
});

Header.displayName = "Header";
