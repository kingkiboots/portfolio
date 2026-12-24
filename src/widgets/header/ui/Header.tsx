"use client";

import {
  memo,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
  type DragEvent as ReactDragEvent,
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
const DESKTOP_NAV_QUERY = "(min-width: 768px)";

/**
 * 리퀴드 글래스 누르기·끌기 값.
 * 커뮤니티가 iOS 동작을 관찰해 정리한 값에 맞춘 근사치이며, Apple이 공개한 수치는 아니다.
 */
/** 눌렀을 때 렌즈가 위아래로 커지는 양(px, 한쪽) */
const SWELL_Y = 4;
/** 눌렀을 때 렌즈가 좌우로 넓어지는 양(px, 한쪽) */
const SWELL_X = 8;
/** 눌렀을 때 바 전체 배율 */
const BAR_PRESS_SCALE = 1.04;
/** 이만큼(px) 움직이기 전에는 끌기로 보지 않는다 */
const DRAG_THRESHOLD = 5;
/** 속도에 따른 가로 늘어남의 최대치(scaleX 1 + 0.18) */
const STRETCH_CAP = 0.18;
/** 속도(px/ms) 1당 늘어나는 비율 */
const STRETCH_PER_VELOCITY = 0.6;
/** 늘어날 때 세로로 줄어드는 비율(가로 늘어남의 절반) */
const SQUASH_RATIO = 0.5;

type Tone = "light" | "dark";

/** liquid-glass-js 인스턴스에서 쓰는 부분만 */
interface GlassLens {
  lensEl?: HTMLElement;
  glassEl?: HTMLElement;
  moveTo(x: number, y: number): unknown;
  lensX?: number;
  lensY?: number;
  set(params: { width?: number; height?: number }): unknown;
  refresh(): unknown;
  destroy(): void;
}

// 로딩 오버레이 동안 리퀴드 글래스 청크를 미리 받아 둔다
registerPreload(() => import("liquid-glass-js"));

const hrefOf = (id: string) => getAssetPath(`/#${id}`);

/** 인디케이터의 변형 상태. 모두 바의 배치 좌표(확대 전 px) 기준이다 */
interface IndicatorFx {
  /** 인디케이터 왼쪽·오른쪽 가장자리(바 왼쪽·오른쪽에서의 거리) */
  l: number;
  r: number;
  placed: boolean;
  /** 누름으로 커진 양(한쪽, px) */
  ex: number;
  ey: number;
  /** 속도에 따른 가로 늘어남·세로 줄어듦(비율) */
  st: number;
  sq: number;
  /** 바 전체 배율 */
  bs: number;
}

interface PressState {
  pointerId: number;
  startX: number;
  startY: number;
  /** 누르기 직전에 활성이던 항목. 취소하면 여기로 돌아간다 */
  prevActive: string;
  pressedId: string;
  dragging: boolean;
  /** 누른 지점과 인디케이터 중심의 거리. 끌 때 렌즈가 손가락에서 튀지 않게 한다 */
  grabOffset: number;
  lastX: number;
  lastT: number;
  /** 마지막 pointermove를 받은 시각(performance.now 기준) */
  lastMoveAt: number;
  velocity: number;
}

/**
 * 메인 전용 글래스 내비.
 * - 클릭: GSAP ScrollToPlugin으로 해당 섹션까지 이동(고정 내비 높이만큼 뺀다).
 * - 스크롤 스파이: ScrollTrigger가 현재 섹션을 알려 주면 aria-current와 인디케이터가 따라간다.
 * - 인디케이터: CSS 유리 하이라이트가 기본이고, 가능하면 liquid-glass-js 렌즈를 그 위에 얹는다.
 * - 누르기·끌기(≥768px, 모션 허용): 누르면 인디케이터가 렌즈처럼 부풀고 바가 살짝 커진다.
 *   누른 채 끌면 렌즈가 포인터를 따라가고, 놓으면 가장 가까운 항목으로 이동한다.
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
  const edges = useRef<IndicatorFx>({
    l: 0,
    r: 0,
    placed: false,
    ex: 0,
    ey: 0,
    st: 0,
    sq: 0,
    bs: 1,
  });
  const pressRef = useRef<PressState | null>(null);
  /** 끌어서 고른 뒤 브라우저가 뒤이어 보내는 click 한 번을 무시한다 */
  const suppressClickRef = useRef(false);
  /** 끌기 도중 스크롤 스파이가 바뀌었는지. 끝나면 활성 항목 위치로 다시 맞춘다 */
  const spyDirtyRef = useRef(false);
  const motion = useMotion();
  const motionRef = useRef(motion);
  motionRef.current = motion;
  const activeRef = useRef(active);
  activeRef.current = active;

  /** 누름·끌기 연출을 켤 수 있는지: 데스크톱 폭이고 모션을 허용할 때 */
  const canInteract = useCallback(
    () =>
      window.matchMedia(DESKTOP_NAV_QUERY).matches &&
      window.matchMedia(MOTION_QUERY).matches,
    [],
  );

  /** 하이라이트 층에 줄 보정. 라이브러리가 transform을 다시 써도 유지하도록 ref에 둔다 */
  const glassFixRef = useRef<{ sx: number; sy: number; dx: number; dy: number } | null>(null);
  const fixingRef = useRef(false);

  /**
   * 하이라이트 층(.lqg-glass)은 라이브러리가 transform: translate()로 옮긴다.
   * Chrome에서는 transform과 독립 scale 속성을 같이 쓰면 이동량까지 함께 늘어나 층이 옆으로 밀린다.
   * 그래서 scale 속성 대신 transform 안에 scale()을 넣고, 확대 기준점이 가운데라 생기는 이동량 차이를 보정한다.
   */
  const applyGlassFix = useCallback(() => {
    const lens = lensRef.current;
    const glass = lens?.glassEl;
    const fix = glassFixRef.current;
    if (!lens || !glass || !fix || lens.lensX === undefined || lens.lensY === undefined) return;
    const tx = lens.lensX;
    const ty = lens.lensY;
    const next =
      Math.abs(fix.sx - 1) < 0.0005 && Math.abs(fix.sy - 1) < 0.0005
        ? `translate(${Math.round(tx)}px, ${Math.round(ty)}px)`
        : `translate(${(tx + fix.dx).toFixed(2)}px, ${(ty + fix.dy).toFixed(2)}px) scale(${fix.sx.toFixed(4)}, ${fix.sy.toFixed(4)})`;
    if (glass.style.transform === next) return;
    fixingRef.current = true;
    glass.style.transform = next;
    fixingRef.current = false;
  }, []);

  /** 인디케이터(와 렌즈)를 현재 edges 값에 맞춘다 */
  const paint = useCallback(() => {
    const bar = barRef.current;
    const indicator = indicatorRef.current;
    if (!bar || !indicator) return;
    const s = edges.current;
    // 배치 크기. 바가 커져 있어도(transform) 바뀌지 않는다
    const W = bar.offsetWidth;
    const H = bar.offsetHeight;
    const baseW = Math.max(8, W - s.l - s.r);
    const baseH = Math.max(8, H - INDICATOR_INSET * 2);
    const w = (baseW + 2 * s.ex) * (1 + s.st);
    const h = (baseH + 2 * s.ey) * (1 - s.sq);
    const left = s.l - (w - baseW) / 2;
    const right = W - left - w;
    const top = (H - h) / 2;

    indicator.style.setProperty("--l", `${left.toFixed(2)}px`);
    indicator.style.setProperty("--r", `${right.toFixed(2)}px`);
    indicator.style.setProperty("--t", `${top.toFixed(2)}px`);
    indicator.style.setProperty("--b", `${top.toFixed(2)}px`);

    const lens = lensRef.current;
    if (lens) {
      const rect = bar.getBoundingClientRect();
      // 화면에서 실제로 그려진 배율(바 확대 포함)
      const k = W > 0 ? rect.width / W : 1;
      const lensW = Math.max(8, Math.round(w));
      const lensH = Math.max(8, Math.round(h));
      lens.set({ width: lensW, height: lensH });
      // 렌즈 크기는 부푼 인디케이터의 배치 크기로 맞춘다. 남는 배율은 바 확대분(k)뿐이라
      // 렌즈 안 복제 글자가 실제 글자와 같은 크기로 겹친다(렌즈를 크게 늘리면 글자가 겹쳐 보인다)
      const sx = (w * k) / lensW;
      const sy = (h * k) / lensH;
      const cx = rect.left + (left + w / 2) * k;
      const cy = rect.top + (H / 2) * k;
      lens.moveTo(cx - lensW / 2, cy - lensH / 2);
      const scale = `${sx.toFixed(4)} ${sy.toFixed(4)}`;
      glassFixRef.current = {
        sx,
        sy,
        dx: (lensW * (1 - sx)) / 2,
        dy: (lensH * (1 - sy)) / 2,
      };
      if (lens.lensEl) lens.lensEl.style.scale = scale;
      applyGlassFix();
    }
  }, [applyGlassFix]);

  /** 바 전체 배율을 화면에 반영한다 */
  const paintBar = useCallback(() => {
    const bar = barRef.current;
    if (!bar) return;
    const bs = edges.current.bs;
    bar.style.scale = Math.abs(bs - 1) < 0.0005 ? "" : bs.toFixed(4);
    paint();
  }, [paint]);

  /** 렌즈의 복제본을 새로 뜬다. 복제된 링크에는 aria-current가 남지 않게 지운다(aria-current는 실제 내비 링크에만) */
  const refreshLens = useCallback(() => {
    const lens = lensRef.current;
    if (!lens) return;
    lens.refresh();
    lens.lensEl
      ?.querySelectorAll("[aria-current]")
      .forEach((el) => el.removeAttribute("aria-current"));
  }, []);

  /** 항목의 인디케이터 가장자리(배치 좌표) */
  const edgesOf = useCallback((id: string) => {
    const bar = barRef.current;
    const link = linkRefs.current[id];
    const linkRect = link?.getBoundingClientRect();
    if (!bar || !linkRect || linkRect.width <= 0) return null;
    const rect = bar.getBoundingClientRect();
    const k = bar.offsetWidth > 0 ? rect.width / bar.offsetWidth : 1;
    return {
      l: (linkRect.left - rect.left) / k,
      r: (rect.right - linkRect.right) / k,
    };
  }, []);

  /** 활성 링크 위치로 인디케이터를 옮긴다. animate가 false면 즉시. spring이면 살짝 지나쳤다 돌아온다 */
  const place = useCallback(
    (id: string, animate: boolean, spring = false) => {
      const bar = barRef.current;
      const indicator = indicatorRef.current;
      if (!bar || !indicator) return;

      const target = edgesOf(id);
      const visible = Boolean(target);
      indicator.toggleAttribute("data-visible", visible);
      // 렌즈는 굴절 층(lensEl)과 하이라이트 층(glassEl) 둘 다 숨겨야 한다
      const lens = lensRef.current;
      [lens?.lensEl, lens?.glassEl].forEach((el) => {
        // visibility로는 안쪽 층이 남아 보여서 display로 끈다
        if (el) el.style.display = visible ? "" : "none";
      });
      if (!visible || !target) return;

      const state = edges.current;
      const gsap = motionRef.current?.gsap;
      gsap?.killTweensOf(state, "l,r");

      if (!gsap || !animate || !state.placed) {
        state.l = target.l;
        state.r = target.r;
        state.placed = true;
        paint();
        return;
      }

      if (spring) {
        // 사용자가 고른 이동: 두 가장자리가 함께 스프링처럼 움직이며 살짝 지나쳤다 자리 잡는다
        gsap.to(state, {
          l: target.l,
          r: target.r,
          duration: 0.55,
          ease: "back.out(1.3)",
          onUpdate: paint,
        });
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
    [edgesOf, paint],
  );

  /** 렌즈를 부풀리거나(on) 원래 크기로 되돌린다 */
  const swell = useCallback(
    (on: boolean) => {
      const s = edges.current;
      const gsap = motionRef.current?.gsap;
      const bar = barRef.current;
      bar?.toggleAttribute("data-pressed", on);
      if (!gsap) return;
      gsap.killTweensOf(s, "ex,ey,st,sq,bs");
      if (on) {
        gsap.to(s, {
          ex: SWELL_X,
          ey: SWELL_Y,
          st: 0,
          sq: 0,
          duration: 0.42,
          ease: "back.out(2)",
          onUpdate: paint,
        });
        gsap.to(s, {
          bs: BAR_PRESS_SCALE,
          duration: 0.42,
          ease: "back.out(2)",
          onUpdate: paintBar,
        });
      } else {
        gsap.to(s, {
          ex: 0,
          ey: 0,
          st: 0,
          sq: 0,
          duration: 0.55,
          ease: "back.out(1.6)",
          onUpdate: paint,
        });
        gsap.to(s, {
          bs: 1,
          duration: 0.55,
          ease: "back.out(1.6)",
          onUpdate: paintBar,
        });
      }
    },
    [paint, paintBar],
  );

  /** 끌기 중 렌즈 아래에 있는 항목 */
  const itemAt = useCallback((clientX: number) => {
    let best: string = NAV_ITEMS[0].id;
    let bestDist = Infinity;
    NAV_ITEMS.forEach((item) => {
      const rect = linkRefs.current[item.id]?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return;
      const dist =
        clientX < rect.left
          ? rect.left - clientX
          : clientX > rect.right
            ? clientX - rect.right
            : 0;
      if (dist < bestDist) {
        bestDist = dist;
        best = item.id;
      }
    });
    return best;
  }, []);

  const markDragTarget = useCallback((id: string | null) => {
    NAV_ITEMS.forEach((item) => {
      const link = linkRefs.current[item.id];
      if (!link) return;
      if (id === item.id) link.setAttribute("data-drag-target", "");
      else link.removeAttribute("data-drag-target");
    });
  }, []);

  /** 끌기 중 렌즈를 포인터 x에 맞춘다 */
  const followPointer = useCallback(
    (press: PressState, clientX: number) => {
      const bar = barRef.current;
      if (!bar) return;
      const rect = bar.getBoundingClientRect();
      const W = bar.offsetWidth;
      const k = W > 0 ? rect.width / W : 1;
      const s = edges.current;
      const first = edgesOf(NAV_ITEMS[0].id);
      const last = edgesOf(NAV_ITEMS[NAV_ITEMS.length - 1].id);
      if (!first || !last) return;

      const width = W - s.l - s.r;
      const minCenter = first.l + (W - first.l - first.r) / 2;
      const maxCenter = W - last.r - (W - last.l - last.r) / 2;
      let center = (clientX - rect.left) / k - press.grabOffset;
      center = Math.min(maxCenter, Math.max(minCenter, center));
      s.l = center - width / 2;
      s.r = W - center - width / 2;

      // 속도에 비례해 진행 방향으로 늘어나고 세로는 조금 줄어든다
      const stretch = Math.min(
        STRETCH_CAP,
        Math.abs(press.velocity) * STRETCH_PER_VELOCITY,
      );
      s.st += (stretch - s.st) * 0.35;
      s.sq = s.st * SQUASH_RATIO;
      paint();
      markDragTarget(itemAt(clientX));
    },
    [edgesOf, itemAt, markDragTarget, paint],
  );

  // 누르기·끌기: 목록에 건 포인터 이벤트로 처리한다
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const releaseCapture = (press: PressState) => {
      try {
        if (list.hasPointerCapture(press.pointerId))
          list.releasePointerCapture(press.pointerId);
      } catch {
        // 이미 풀렸으면 무시한다
      }
    };

    /** 누름을 끝내고 렌즈를 원래 크기로 되돌린다 */
    const finish = (targetId: string | null, spring: boolean) => {
      const press = pressRef.current;
      pressRef.current = null;
      if (press) releaseCapture(press);
      list.removeAttribute("data-dragging");
      markDragTarget(null);
      swell(false);
      const reduced = !window.matchMedia(MOTION_QUERY).matches;
      if (targetId) {
        place(targetId, !reduced, spring && !reduced);
      } else if (spyDirtyRef.current) {
        place(activeRef.current, !reduced);
      }
      spyDirtyRef.current = false;
    };

    const onPointerMove = (event: PointerEvent) => {
      const press = pressRef.current;
      if (!press || event.pointerId !== press.pointerId) return;
      const dx = event.clientX - press.startX;
      if (!press.dragging) {
        if (Math.hypot(dx, event.clientY - press.startY) < DRAG_THRESHOLD) return;
        press.dragging = true;
        list.setAttribute("data-dragging", "");
        try {
          list.setPointerCapture(press.pointerId);
        } catch {
          // 캡처를 못 해도 window 리스너로 이어 받는다
        }
        const gsap = motionRef.current?.gsap;
        gsap?.killTweensOf(edges.current, "l,r");
        // 부풂 트윈이 아직 진행 중이면 늘어남(st·sq)을 0으로 되돌리므로 멈춘다
        gsap?.killTweensOf(edges.current, "ex,ey,st,sq");
        press.lastX = event.clientX;
        press.lastT = event.timeStamp;
      }
      const dt = Math.max(1, event.timeStamp - press.lastT);
      const v = (event.clientX - press.lastX) / dt;
      press.velocity = press.velocity * 0.6 + v * 0.4;
      press.lastX = event.clientX;
      press.lastT = event.timeStamp;
      press.lastMoveAt = performance.now();
      followPointer(press, event.clientX);
    };

    // 멈춰 있으면 늘어남이 서서히 풀린다
    let decayRaf = 0;
    const decay = () => {
      const press = pressRef.current;
      if (press?.dragging) {
        const s = edges.current;
        if (performance.now() - press.lastMoveAt > 60 && s.st > 0.001) {
          press.velocity *= 0.8;
          s.st *= 0.85;
          s.sq = s.st * SQUASH_RATIO;
          paint();
        }
      }
      decayRaf = requestAnimationFrame(decay);
    };

    const onPointerUp = (event: PointerEvent) => {
      const press = pressRef.current;
      if (!press || event.pointerId !== press.pointerId) return;
      if (!press.dragging) {
        // 보통 클릭: 뒤따르는 click이 원래대로 처리한다. 렌즈만 원래 크기로 돌아온다
        finish(null, false);
        return;
      }
      const targetId = itemAt(event.clientX);
      suppressClickRef.current = true;
      // 다음 입력 전에 click이 오지 않는 경우를 대비해 곧 풀어 준다
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 400);
      finish(targetId, true);
      // 일반 클릭과 같은 경로로 이동한다(분석 이벤트, href, 스크롤 처리 포함)
      linkRefs.current[targetId]?.click();
    };

    const onCancel = (event?: PointerEvent) => {
      const press = pressRef.current;
      if (!press) return;
      if (event && event.pointerId !== press.pointerId) return;
      const wasDragging = press.dragging;
      if (wasDragging) {
        suppressClickRef.current = true;
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 400);
      }
      finish(wasDragging ? press.prevActive : null, true);
    };

    const onPointerCancel = (event: PointerEvent) => onCancel(event);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && pressRef.current) onCancel();
    };
    const onLostCapture = (event: PointerEvent) => {
      // 끌던 중 캡처를 잃으면 취소로 본다
      if (pressRef.current?.dragging) onCancel(event);
    };

    const onPointerDown = (event: PointerEvent) => {
      suppressClickRef.current = false;
      if (event.button !== 0 || !event.isPrimary) return;
      if (!canInteract()) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>("a.glass-nav-link");
      if (!link || !list.contains(link)) return;
      const pressedId = NAV_ITEMS.find(
        (item) => linkRefs.current[item.id] === link,
      )?.id;
      if (!pressedId) return;

      if (pressRef.current) onCancel();
      const target0 = edgesOf(pressedId);
      const bar = barRef.current;
      let grabOffset = 0;
      if (target0 && bar) {
        const rect = bar.getBoundingClientRect();
        const W = bar.offsetWidth;
        const k = W > 0 ? rect.width / W : 1;
        const center = target0.l + (W - target0.l - target0.r) / 2;
        grabOffset = (event.clientX - rect.left) / k - center;
      }
      pressRef.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        prevActive: activeRef.current,
        pressedId,
        dragging: false,
        grabOffset,
        lastX: event.clientX,
        lastT: event.timeStamp,
        lastMoveAt: performance.now(),
        velocity: 0,
      };
      spyDirtyRef.current = false;
      // 누른 항목 아래로 렌즈를 옮기고 부풀린다
      place(pressedId, true, true);
      swell(true);
    };

    list.addEventListener("pointerdown", onPointerDown);
    list.addEventListener("lostpointercapture", onLostCapture);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);
    window.addEventListener("keydown", onKeyDown);
    decayRaf = requestAnimationFrame(decay);
    return () => {
      list.removeEventListener("pointerdown", onPointerDown);
      list.removeEventListener("lostpointercapture", onLostCapture);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
      window.removeEventListener("keydown", onKeyDown);
      cancelAnimationFrame(decayRaf);
      pressRef.current = null;
      const s = edges.current;
      motionRef.current?.gsap.killTweensOf(s);
      const lens = lensRef.current;
      [lens?.lensEl, lens?.glassEl].forEach((el) => {
        if (el) el.style.scale = "";
      });
    };
  }, [
    canInteract,
    edgesOf,
    followPointer,
    itemAt,
    markDragTarget,
    paint,
    place,
    swell,
  ]);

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
    let glassObserver: MutationObserver | null = null;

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
        // 라이브러리가 스크롤·크기 변경 때 transform을 다시 쓰면 보정을 다시 입힌다
        if (lens.glassEl) {
          glassObserver?.disconnect();
          glassObserver = new MutationObserver(() => {
            if (!fixingRef.current) applyGlassFix();
          });
          glassObserver.observe(lens.glassEl, { attributes: true, attributeFilter: ["style"] });
        }
        // 렌즈는 화면 가운데에서 생기므로 바로 현재 항목 위로 옮긴다
        edges.current.placed = false;
        refreshLens();
        place(activeRef.current, false);
      } catch {
        lensRef.current = null;
      }
    };
    const unmount = () => {
      glassObserver?.disconnect();
      glassObserver = null;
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
    const press = pressRef.current;
    if (press) {
      // 누르거나 끄는 동안에는 스크롤 스파이가 렌즈를 끌고 가지 않게 한다
      if (press.dragging) spyDirtyRef.current = true;
      return;
    }
    place(active, !reduced);
  }, [active, tone, place, refreshLens]);

  useEffect(() => {
    const onResize = () => {
      refreshLens();
      if (pressRef.current?.dragging) return;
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

  /** 끌어서 고른 뒤 따라오는 click은 버리고, 항목 위에서 시작한 끌기가 아닌 click만 통과시킨다 */
  const handleClickCapture = useCallback((event: MouseEvent<HTMLUListElement>) => {
    if (!suppressClickRef.current) return;
    // 프로그램으로 보낸 click(끌기 확정)은 통과시키고, 뒤따르는 실제 click만 버린다
    if (!event.nativeEvent.isTrusted) return;
    suppressClickRef.current = false;
    event.preventDefault();
    event.stopPropagation();
  }, []);

  const preventNativeDrag = useCallback((event: ReactDragEvent<HTMLElement>) => {
    event.preventDefault();
  }, []);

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

        <ul
          ref={listRef}
          className="glass-nav-list"
          data-tone={tone}
          onClickCapture={handleClickCapture}
          onDragStart={preventNativeDrag}
        >
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                ref={(node) => {
                  linkRefs.current[item.id] = node;
                }}
                href={hrefOf(item.id)}
                className="glass-nav-link"
                draggable={false}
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
