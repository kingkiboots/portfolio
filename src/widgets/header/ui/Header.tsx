"use client";

import {
  memo,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { getAssetPath } from "@/shared/lib";
import { registerPreload, useMotion } from "@/shared/lib/motion-runtime";
import { MOTION_QUERY } from "@/shared/lib/motion";
import { analyticsAttrs } from "@/shared/lib/analytics/attrs";

const NAV_ITEMS = [
  { id: "about", label: "홈" },
  { id: "summary", label: "요약" },
  { id: "projects", label: "프로젝트" },
  { id: "skills", label: "기술" },
  { id: "timeline", label: "타임라인" },
] as const;

const CONTACT_ID = "contact";
const SPY_IDS = [...NAV_ITEMS.map((item) => item.id), CONTACT_ID];

/** 화면을 꽉 채워 고정되는 섹션은 내비 높이를 빼지 않고 맨 위에 맞춘다 */
const FULL_BLEED_IDS: readonly string[] = [
  "about",
  "summary",
  "projects",
  "skills",
  "contact",
];
/** 인디케이터가 바 안쪽에서 띄우는 세로 여백(px). CSS clip-path의 0.375rem과 같다 */
const INDICATOR_INSET = 6;

type Tone = "light" | "dark";

/** liquid-glass-js 인스턴스에서 쓰는 부분만 */
interface GlassLens {
  lensEl?: HTMLElement;
  glassEl?: HTMLElement;
  moveTo(x: number, y: number): unknown;
  set(params: { width?: number; height?: number }): unknown;
  refresh(): unknown;
  destroy(): void;
}

// 로딩 오버레이 동안 리퀴드 글래스 청크를 미리 받아 둔다
registerPreload(() => import("liquid-glass-js"));

const hrefOf = (id: string) => getAssetPath(`/#${id}`);

/**
 * 메인 전용 글래스 내비.
 * - 클릭: GSAP ScrollToPlugin으로 해당 섹션까지 이동(고정 내비 높이만큼 뺀다).
 * - 스크롤 스파이: ScrollTrigger가 현재 섹션을 알려 주면 aria-current와 인디케이터가 따라간다.
 * - 인디케이터: CSS 유리 하이라이트가 기본이고, 가능하면 liquid-glass-js 렌즈를 그 위에 얹는다.
 */
export const Header = memo(() => {
  const [active, setActive] = useState<string>(NAV_ITEMS[0].id);
  const [tone, setTone] = useState<Tone>("light");
  const [open, setOpen] = useState(false);
  const panelId = useId();

  const barRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const lensRef = useRef<GlassLens | null>(null);
  const edges = useRef({ l: 0, r: 0, placed: false });
  const motion = useMotion();
  const motionRef = useRef(motion);
  motionRef.current = motion;
  const activeRef = useRef(active);
  activeRef.current = active;

  /** 인디케이터(와 렌즈)를 현재 edges 값에 맞춘다 */
  const paint = useCallback(() => {
    const bar = barRef.current;
    const indicator = indicatorRef.current;
    if (!bar || !indicator) return;
    const { l, r } = edges.current;
    indicator.style.setProperty("--l", `${l.toFixed(1)}px`);
    indicator.style.setProperty("--r", `${r.toFixed(1)}px`);

    const lens = lensRef.current;
    if (lens) {
      const rect = bar.getBoundingClientRect();
      const width = Math.max(8, rect.width - l - r);
      lens.set({ width: Math.round(width) });
      lens.moveTo(rect.left + l, rect.top + INDICATOR_INSET);
    }
  }, []);

  /** 렌즈의 복제본을 새로 뜬다. 복제된 링크에는 aria-current가 남지 않게 지운다(aria-current는 실제 내비 링크에만) */
  const refreshLens = useCallback(() => {
    const lens = lensRef.current;
    if (!lens) return;
    lens.refresh();
    lens.lensEl
      ?.querySelectorAll("[aria-current]")
      .forEach((el) => el.removeAttribute("aria-current"));
  }, []);

  /** 활성 링크 위치로 인디케이터를 옮긴다. animate가 false면 즉시 */
  const place = useCallback(
    (id: string, animate: boolean) => {
      const bar = barRef.current;
      const indicator = indicatorRef.current;
      const link = linkRefs.current[id];
      if (!bar || !indicator) return;

      const linkRect = link?.getBoundingClientRect();
      const visible = Boolean(linkRect && linkRect.width > 0);
      indicator.toggleAttribute("data-visible", visible);
      // 렌즈는 굴절 층(lensEl)과 하이라이트 층(glassEl) 둘 다 숨겨야 한다
      const lens = lensRef.current;
      [lens?.lensEl, lens?.glassEl].forEach((el) => {
        // visibility로는 안쪽 층이 남아 보여서 display로 끈다
        if (el) el.style.display = visible ? "" : "none";
      });
      if (!visible || !linkRect) return;

      const barRect = bar.getBoundingClientRect();
      const target = {
        l: linkRect.left - barRect.left,
        r: barRect.right - linkRect.right,
      };
      const state = edges.current;
      const gsap = motionRef.current?.gsap;
      gsap?.killTweensOf(state);

      if (!gsap || !animate || !state.placed) {
        state.l = target.l;
        state.r = target.r;
        state.placed = true;
        paint();
        return;
      }

      // 진행 방향의 가장자리가 먼저 나가고 반대쪽이 뒤따라와, 늘어났다가 모이는 액체처럼 움직인다
      const movingRight = target.l > state.l;
      gsap.to(state, {
        l: target.l,
        duration: movingRight ? 0.6 : 0.36,
        ease: movingRight ? "power3.inOut" : "power3.out",
        onUpdate: paint,
      });
      gsap.to(state, {
        r: target.r,
        duration: movingRight ? 0.36 : 0.6,
        ease: movingRight ? "power3.out" : "power3.inOut",
        onUpdate: paint,
      });
    },
    [paint],
  );

  // 스크롤 스파이 + 내비가 지나는 면의 밝기
  useEffect(() => {
    if (!motion) return;
    const { ScrollTrigger } = motion;
    const triggers = SPY_IDS.map((id) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => {
          if (self.isActive) setActive(id);
        },
      }),
    );

    const darkNow = new Set<Element>();
    const toneObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) darkNow.add(entry.target);
          else darkNow.delete(entry.target);
        });
        setTone(darkNow.size > 0 ? "dark" : "light");
      },
      // 내비가 떠 있는 높이(화면 위 5~6%)의 가는 띠만 본다
      { rootMargin: "-5% 0px -94% 0px" },
    );
    document
      .querySelectorAll('[data-nav-tone="dark"]')
      .forEach((el) => toneObserver.observe(el));

    return () => {
      triggers.forEach((trigger) => trigger.kill());
      toneObserver.disconnect();
    };
  }, [motion]);

  // liquid-glass-js 렌즈: 링크 목록을 복제해 활성 항목 위에서 굴절시킨다. 실패하면 CSS 인디케이터만 남는다
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const mql = window.matchMedia(`${MOTION_QUERY} and (min-width: 768px)`);
    let cancelled = false;

    const mount = async () => {
      if (!mql.matches || lensRef.current) return;
      try {
        const { default: LiquidGlass } = await import("liquid-glass-js");
        if (cancelled || !mql.matches) return;
        const lens = new LiquidGlass({
          background: list,
          draggable: false,
          zIndex: 60,
          width: 80,
          height: list.offsetHeight,
          radius: list.offsetHeight / 2,
          scale: 9,
          depth: 9,
          curvature: 3.2,
          chroma: 0.06,
          glow: 0.1,
          edge: 0.75,
        }) as unknown as GlassLens;
        // 복제된 링크가 탭 순서나 보조기술에 잡히지 않게 한다
        lens.lensEl?.setAttribute("inert", "");
        lens.lensEl?.classList.add("glass-nav-lens");
        lensRef.current = lens;
        // 렌즈는 화면 가운데에서 생기므로 바로 현재 항목 위로 옮긴다
        edges.current.placed = false;
        refreshLens();
        place(activeRef.current, false);
      } catch {
        lensRef.current = null;
      }
    };
    const unmount = () => {
      lensRef.current?.destroy();
      lensRef.current = null;
    };
    const sync = () => {
      if (mql.matches) void mount();
      else unmount();
    };

    sync();
    mql.addEventListener("change", sync);
    return () => {
      cancelled = true;
      mql.removeEventListener("change", sync);
      unmount();
    };
  }, [place, refreshLens]);

  // 활성 항목이나 톤이 바뀌면 인디케이터를 옮기고, 렌즈의 복제본을 새로 뜬다
  useEffect(() => {
    const reduced = !window.matchMedia(MOTION_QUERY).matches;
    refreshLens();
    place(active, !reduced);
  }, [active, tone, place, refreshLens]);

  useEffect(() => {
    const onResize = () => {
      refreshLens();
      place(active, false);
    };
    window.addEventListener("resize", onResize);
    // 폰트가 늦게 들어오면 링크 폭이 바뀐다
    void document.fonts?.ready.then(onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active, place, refreshLens]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleNavigate = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, id: string) => {
      const target = document.getElementById(id);
      const runtime = motionRef.current;
      setOpen(false);
      // 수식 키 클릭(새 탭 등)과 섹션이 없는 경우는 브라우저 기본 동작에 맡긴다
      if (
        !target ||
        // 모션 엔진을 불러오기 전에는 브라우저의 앵커 이동을 그대로 쓴다
        !runtime ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      event.preventDefault();

      const barBottom = barRef.current?.getBoundingClientRect().bottom ?? 0;
      const offset = FULL_BLEED_IDS.includes(id) ? 0 : barBottom + 24;
      const y = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - offset,
      );

      // Lenis가 켜져 있으면 lenis.scrollTo로 부드럽게, reduced-motion이면 즉시 이동한다
      const distance = Math.abs(y - window.scrollY);
      runtime.scrollToY(y, Math.min(1.6, 0.7 + distance / 6000));

      window.history.replaceState(null, "", `#${id}`);
      // 키보드·스크린리더 사용자의 위치도 섹션으로 옮긴다
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    },
    [],
  );

  return (
    <header className="glass-nav">
      <nav
        ref={barRef}
        className="glass-nav-bar"
        data-tone={tone}
        aria-label="메인 네비게이션"
      >
        <span
          ref={indicatorRef}
          className="glass-nav-indicator"
          aria-hidden="true"
        />

        <ul ref={listRef} className="glass-nav-list" data-tone={tone}>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                ref={(node) => {
                  linkRefs.current[item.id] = node;
                }}
                href={hrefOf(item.id)}
                className="glass-nav-link"
                aria-current={active === item.id ? "true" : undefined}
                data-active={active === item.id ? "" : undefined}
                onClick={(event) => handleNavigate(event, item.id)}
                {...analyticsAttrs("nav_click", {
                  label: item.id,
                  location: "header",
                })}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 좁은 화면: 링크를 메뉴 버튼 뒤로 접는다. 버튼에 현재 위치를 함께 적는다 */}
        <div className="glass-nav-menu">
          <button
            type="button"
            className="glass-nav-link"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
          >
            {open
              ? "메뉴 닫기"
              : `메뉴: ${NAV_ITEMS.find((item) => item.id === active)?.label ?? "연락"}`}
          </button>
        </div>

        <a
          href={hrefOf(CONTACT_ID)}
          className="glass-nav-cta"
          aria-current={active === CONTACT_ID ? "true" : undefined}
          onClick={(event) => handleNavigate(event, CONTACT_ID)}
          {...analyticsAttrs("cta_click", { label: "header_contact" })}
        >
          연락하기
        </a>

        <div id={panelId} className="glass-nav-menu">
          {open ? (
            <ul className="glass-nav-panel">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={hrefOf(item.id)}
                    className="glass-nav-link"
                    aria-current={active === item.id ? "true" : undefined}
                data-active={active === item.id ? "" : undefined}
                    onClick={(event) => handleNavigate(event, item.id)}
                    {...analyticsAttrs("nav_click", {
                      label: item.id,
                      location: "header_menu",
                    })}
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
