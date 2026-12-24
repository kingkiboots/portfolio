"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { projects } from "@/features/project-card";
import { useMotion } from "@/shared/lib/motion-runtime";
import { useTitleReveal } from "@/shared/lib/use-title-reveal";
import { analyticsAttrs } from "@/shared/lib/analytics/attrs";
import { useSectionView } from "@/shared/lib/analytics/use-section-view";
import { keyResults, type KeyResult } from "../model/key-results";
import { resultCharts } from "../model/result-charts";
import { ResultChart } from "./ResultChart";
import { textLinkClass } from "./link-styles";

// globals.css의 .kp-scrolly 표시 조건과 같아야 한다
const SCROLLY_QUERY =
  "(prefers-reduced-motion: no-preference) and (scripting: enabled)";
const GROW_QUERY = "(prefers-reduced-motion: no-preference)";

/** 서버·하이드레이션 첫 렌더는 항상 false. 화면 표시는 CSS가 맡고, 이 값은 스크롤 추적·등장 연출에만 쓴다 */
function useMediaMatch(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** 성과가 속한 프로젝트 이름 (개인 프로젝트는 묶어서 표기) */
function projectNameOf(result: KeyResult) {
  if (result.projectLine) return result.projectLine;
  const project = projects.find((item) => item.slug === result.slug);
  return project?.category === "personal" ? "개인 프로젝트" : project?.title;
}

/** 줄 끝에서 갈라지면 안 되는 구절(예: "약 150명")을 nowrap으로 묶는다 */
function NoBreakLabel({ text }: { text: string }) {
  return text.split(/(약 [\d~]+명)/).map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** 프로젝트 이름 줄: 이름마다 nowrap이라 하이픈 위치에서 끊기지 않는다 */
function ProjectNames({ text }: { text: string }) {
  return text.split(", ").map((name, index) => (
    <span key={name}>
      {index > 0 ? ", " : null}
      <span className="whitespace-nowrap">{name}</span>
    </span>
  ));
}

function ToolBadges({ tools }: { tools: string[] }) {
  return (
    <ul className="kp-tools" aria-label="사용한 도구">
      {tools.map((tool) => (
        <li key={tool}>{tool}</li>
      ))}
    </ul>
  );
}

/** 카드의 글: 수치, 제목, 보조 표기, 프로젝트명, 주석, 링크 */
function CardText({
  result,
  showValue = true,
  showSub = true,
  noteBelow,
}: {
  result: KeyResult;
  showValue?: boolean;
  showSub?: boolean;
  /** 차트 없이 주석을 설명 아래에 둔다 */
  noteBelow: boolean;
}) {
  return (
    <>
      {showValue ? <p className="kp-value">{result.value}</p> : null}
      {showSub && result.sub ? <p className="kp-sub">{result.sub}</p> : null}
      <h3 className="kp-title">{result.title}</h3>
      {result.label ? (
        <p className="kp-label mt-2 max-w-xl text-base text-pretty sm:text-lg">
          <NoBreakLabel text={result.label} />
        </p>
      ) : null}
      <p className="text-subtle mt-1 text-base"><ProjectNames text={projectNameOf(result) ?? ""} />
      </p>
      {result.note && noteBelow ? (
        <p className="text-subtle mt-1 text-sm">※ {result.note}</p>
      ) : null}
      <Link
        href={result.href}
        className={`${textLinkClass} mt-3 self-start`}
        {...analyticsAttrs("project_open", {
          slug: result.slug,
          source: "key_result",
        })}
      >
        {result.linkLabel}
      </Link>
    </>
  );
}

/** 쌓인 카드 한 장. 시안 A의 한 줄이자, 시안 B의 모바일·reduced-motion 형태 */
function StackedCard({ result }: { result: KeyResult }) {
  const spec = resultCharts[result.value];
  return (
    <li className="kp-item">
      <article className="kp-card on-slate" data-has-chart={spec ? "" : undefined}>
        <div className="kp-card-text">
          <CardText result={result} noteBelow={!spec} />
        </div>
        {spec ? (
          <figure className="kp-card-figure">
            <ResultChart spec={spec} />
            {/* 주석(측정 환경 등)은 차트 바로 아래에 둔다 */}
            {result.note ? (
              <figcaption className="text-subtle mt-3 text-sm">
                ※ {result.note}
              </figcaption>
            ) : null}
          </figure>
        ) : result.tools ? (
          <ToolBadges tools={result.tools} />
        ) : null}
      </article>
    </li>
  );
}

/** 포커스로 인한 스크롤이 끝났다고 보는 무스크롤 시간(ms) */
const FOCUS_SETTLE_MS = 150;

/** 키보드·포커스로 움직인 스크롤 뒤, 자동 정렬을 쉬는 시간(ms). 부드러운 스크롤이 끝날 때까지 */
const KEY_SCROLL_QUIET_MS = 1500;
/** 마지막 스크롤 뒤 이만큼 조용해야 정렬한다(ms) */
const SNAP_IDLE_MS = 120;
/** 정렬 이동 시간(초). 프로젝트 섹션과 같다 */
const SNAP_DURATION = 0.5;

const isTypingTarget = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

/** 시안 B 데스크톱: 한쪽은 고정된 무대(수치+차트), 다른 쪽은 스크롤되는 텍스트 단계 */
function Scrollytelling({ enabled }: { enabled: boolean }) {
  const motion = useMotion();
  const [active, setActive] = useState(0);
  // 모바일: 키보드 포커스가 있는 단계(보이는 카드의 링크 복제본에 포커스 링을 그린다)
  const [kbFocus, setKbFocus] = useState<number | null>(null);
  // 무대가 화면에 보이는 동안만 차트 애니메이션을 재생한다
  const [pinVisible, setPinVisible] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const pinRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  // 포커스가 만든 스크롤이 끝날 때까지 스크롤 기준 판정을 멈춘다
  const focusLockRef = useRef(false);
  const settleTimerRef = useRef<number | undefined>(undefined);
  const keyNavRef = useRef(false);
  const pinVisibleRef = useRef(false);
  const lastAnnouncedRef = useRef(0);
  const lastKeyScrollRef = useRef(0);
  // 해시 이동(앵커 클릭·주소의 #)으로 스크롤한 뒤, 사용자가 직접 스크롤하기 전까지 true
  const hashJumpRef = useRef(false);

  useEffect(() => {
    // 숨겨진 상태(CSS가 display:none)에서는 측정할 것이 없다
    if (!enabled) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (focusLockRef.current) return;
      const middle = window.innerHeight * 0.5;
      let best = 0;
      let bestDistance = Infinity;
      stepRefs.current.forEach((step, index) => {
        if (!step) return;
        const rect = step.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - middle);
        if (distance < bestDistance) {
          best = index;
          bestDistance = distance;
        }
      });
      setActive(best);
    };
    const settle = () => {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = window.setTimeout(() => {
        focusLockRef.current = false;
        update();
      }, FOCUS_SETTLE_MS);
    };
    const onScroll = () => {
      // 포커스 스크롤 중에는 멈출 때까지 기다렸다가 스크롤 기준으로 다시 판정한다
      if (focusLockRef.current) settle();
      else if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(settleTimerRef.current);
      focusLockRef.current = false;
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled]);

  // 무대가 보일 때만 재생한다. 화면 밖으로 나가면 시작 상태로 돌려 다시 들어올 때 재생한다
  useEffect(() => {
    const pin = pinRef.current;
    if (!enabled || !pin) return;
    if (typeof IntersectionObserver === "undefined") {
      pinVisibleRef.current = true;
      setPinVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        // 40% 이상 보이면 시작, 완전히 벗어나면 정지 (가장자리에서 깜빡이지 않게)
        const next =
          entry.intersectionRatio >= 0.4 ? true : entry.isIntersecting ? null : false;
        if (next === null) return;
        pinVisibleRef.current = next;
        setPinVisible(next);
      },
      { threshold: [0, 0.4] },
    );
    observer.observe(pin);
    return () => {
      observer.disconnect();
      pinVisibleRef.current = false;
      setPinVisible(false);
    };
  }, [enabled]);

  // 스크롤이 멈추면 가장 가까운 단계 가운데로 붙인다 (프로젝트 섹션과 같은 방식: 스냅 대신 Lenis 이동)
  useEffect(() => {
    if (!enabled) return;
    let lastScrollAt = 0;
    let touching = false;
    let timer: number | undefined;

    const snap = () => {
      if (focusLockRef.current || hashJumpRef.current || touching) return;
      if (performance.now() - lastKeyScrollRef.current < KEY_SCROLL_QUIET_MS) return;
      if (performance.now() - lastScrollAt < SNAP_IDLE_MS) return;
      if (document.hidden) return;
      const steps = stepRefs.current.filter((step): step is HTMLLIElement => Boolean(step));
      if (steps.length === 0) return;
      const scrollY = window.scrollY;
      const targets = steps.map((step) => {
        const rect = step.getBoundingClientRect();
        return scrollY + rect.top + rect.height / 2 - window.innerHeight / 2;
      });
      const pitch =
        targets.length > 1
          ? (targets[targets.length - 1] - targets[0]) / (targets.length - 1)
          : steps[0].getBoundingClientRect().height;
      // 첫 단계 앞·마지막 단계 뒤로 반 칸 넘게 벗어나면 자유 스크롤(섹션을 벗어날 수 있게)
      if (scrollY < targets[0] - pitch * 0.5) return;
      if (scrollY > targets[targets.length - 1] + pitch * 0.5) return;
      const nearest = targets.reduce((closest, target) =>
        Math.abs(target - scrollY) < Math.abs(closest - scrollY) ? target : closest,
      );
      if (Math.abs(nearest - scrollY) <= 2) return;
      if (motion) motion.scrollToY(nearest, SNAP_DURATION);
      else window.scrollTo({ top: nearest, behavior: "smooth" });
    };

    const onScroll = () => {
      lastScrollAt = performance.now();
      // 모션 엔진이 없을 때만 직접 멈춤을 감지한다
      if (!motion) {
        window.clearTimeout(timer);
        timer = window.setTimeout(snap, SNAP_IDLE_MS + 60);
      }
    };
    // 사용자가 직접 스크롤을 시작하면 해시 이동으로 인한 정렬 보류를 푼다
    const onUserScroll = () => {
      hashJumpRef.current = false;
    };
    const onTouchStart = () => {
      touching = true;
      onUserScroll();
    };
    const onTouchEnd = () => {
      touching = false;
      window.clearTimeout(timer);
      timer = window.setTimeout(snap, SNAP_IDLE_MS + 80);
    };
    const markHashJump = () => {
      hashJumpRef.current = true;
    };
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (anchor && anchor.getAttribute("href")?.includes("#")) markHashJump();
    };
    if (window.location.hash) markHashJump();

    if (motion) motion.ScrollTrigger.addEventListener("scrollEnd", snap);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onUserScroll, { passive: true });
    window.addEventListener("pointerdown", onUserScroll, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onUserScroll);
    window.addEventListener("hashchange", markHashJump);
    document.addEventListener("click", onClick, true);
    return () => {
      if (motion) motion.ScrollTrigger.removeEventListener("scrollEnd", snap);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onUserScroll);
      window.removeEventListener("pointerdown", onUserScroll);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("keydown", onUserScroll);
      window.removeEventListener("hashchange", markHashJump);
      document.removeEventListener("click", onClick, true);
    };
  }, [enabled, motion]);

  // 활성 단계가 바뀌면 스크린리더에 알린다. 첫 로드와 화면 밖일 때는 알리지 않는다
  useEffect(() => {
    if (active === lastAnnouncedRef.current) return;
    lastAnnouncedRef.current = active;
    if (!pinVisibleRef.current) return;
    const result = keyResults[active];
    setAnnouncement(`${result.value}${result.sub ? ` ${result.sub}` : ""}, ${result.title}`);
  }, [active]);

  // 키보드로 단계에 포커스가 오면 그 단계를 가운데로 스크롤하고 활성화한다 (마우스 클릭은 제외)
  const onStepFocus = (index: number, target: EventTarget) => {
    let visible = keyNavRef.current;
    if (!visible && target instanceof HTMLElement) {
      try {
        visible = target.matches(":focus-visible");
      } catch {
        visible = false;
      }
    }
    if (!visible) return;
    const step = stepRefs.current[index];
    if (!step) return;
    lastKeyScrollRef.current = performance.now();
    setKbFocus(index);
    focusLockRef.current = true;
    window.clearTimeout(settleTimerRef.current);
    settleTimerRef.current = window.setTimeout(() => {
      focusLockRef.current = false;
    }, FOCUS_SETTLE_MS);
    setActive(index);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    step.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
  };

  // ArrowDown/Up, PageDown/Up: 다음·이전 단계의 링크로 포커스를 옮긴다. Tab은 건드리지 않는다
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    if (isTypingTarget(event.target)) return;
    const forward = event.key === "ArrowDown" || event.key === "PageDown";
    const backward = event.key === "ArrowUp" || event.key === "PageUp";
    if (!forward && !backward) return;
    const current = stepRefs.current.findIndex((step) =>
      step?.contains(document.activeElement),
    );
    if (current < 0) return;
    const next = current + (forward ? 1 : -1);
    if (next < 0 || next >= keyResults.length) return; // 끝에서는 페이지 스크롤을 막지 않는다
    const step = stepRefs.current[next];
    // 모든 단계에 "사례 보기" 링크가 있어 링크가 포커스 대상이다. 없으면 li(tabIndex 0)
    const target = step?.querySelector<HTMLElement>("a[href]") ?? step;
    if (!target) return;
    event.preventDefault();
    lastKeyScrollRef.current = performance.now();
    keyNavRef.current = true;
    target.focus({ preventScroll: true });
    keyNavRef.current = false;
  };

  return (
    <div className="kp-scrolly" onKeyDown={onKeyDown}>
      {/* 활성 단계 안내용 live 영역: 시각적으로만 숨기고, aria-hidden인 무대와 따로 하나만 둔다 */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* 무대: 장식 복제본이라 보조기기에서는 숨기고, 수치는 단계 쪽에 sr-only로 둔다 */}
      <div className="kp-pin" ref={pinRef} aria-hidden="true">
        <div className="kp-pin-card on-slate">
          {keyResults.map((result, index) => {
            const spec = resultCharts[result.value];
            return (
              <div
                key={`${result.value}-${index}`}
                className="kp-panel"
                data-current={index === active ? "" : undefined}
                data-play={index === active && pinVisible ? "" : undefined}
              >
                <p className="kp-value">{result.value}</p>
                {result.sub ? <p className="kp-sub">{result.sub}</p> : null}
                {/* 모바일 전용: 단계 글을 무대 카드 안에 함께 보여준다(데스크톱은 CSS로 숨김) */}
                <div className="kp-panel-text">
                  <h3 className="kp-title">{result.title}</h3>
                  {result.label ? (
                    <p className="kp-label mt-2 text-base text-pretty">
                      <NoBreakLabel text={result.label} />
                    </p>
                  ) : null}
                  <p className="text-subtle mt-1 text-base">
                    <ProjectNames text={projectNameOf(result) ?? ""} />
                  </p>
                </div>
                {spec ? (
                  <figure className="kp-card-figure kp-panel-figure mt-8">
                    <ResultChart spec={spec} />
                    {result.note ? (
                      <figcaption className="text-subtle mt-3 text-sm">
                        ※ {result.note}
                      </figcaption>
                    ) : null}
                  </figure>
                ) : result.tools ? (
                  <div className="kp-panel-figure mt-8">
                    <ToolBadges tools={result.tools} />
                    {result.note ? (
                      <p className="text-subtle mt-3 text-sm">※ {result.note}</p>
                    ) : null}
                  </div>
                ) : null}
                {/* 모바일 전용 링크 복제본: 포인터·터치만 받고 실제 단계 링크로 클릭을 넘긴다 */}
                <span
                  className={`${textLinkClass} kp-panel-link`}
                  data-focus={kbFocus === index ? "" : undefined}
                  onClick={() =>
                    stepRefs.current[index]?.querySelector<HTMLElement>("a[href]")?.click()
                  }
                >
                  {result.linkLabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <ol className="kp-steps">
        {keyResults.map((result, index) => (
          <li
            key={`${result.value}-${index}`}
            ref={(node) => {
              stepRefs.current[index] = node;
            }}
            className="kp-step"
            data-active={index === active ? "" : undefined}
            onFocus={(event) => onStepFocus(index, event.target)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setKbFocus((current) => (current === index ? null : current));
              }
            }}
          >
            {/* 무대는 aria-hidden이라, 수치·차트 설명·주석·도구를 보조기기용으로 단계 안에 함께 둔다 */}
            <div className="sr-only">
              <p>
                {result.value}
                {result.sub ? ` ${result.sub}` : ""}
              </p>
              {resultCharts[result.value] ? (
                <ResultChart spec={resultCharts[result.value]} />
              ) : null}
              {result.tools ? <ToolBadges tools={result.tools} /> : null}
              {result.note ? <p>※ {result.note}</p> : null}
            </div>
            <CardText
              result={result}
              showValue={false}
              showSub={false}
              noteBelow={false}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * 핵심 성과. 쌓인 카드와 sticky scrollytelling을 모두 그리고 CSS 미디어쿼리로 하나만 보인다.
 * 모션 허용·스크립트 사용 가능이면 scrollytelling(데스크톱은 좌우 분할, 모바일은 카드 한 장씩 고정), 아니면 쌓인 카드(JS 없이도 내용과 그래프 최종 상태가 보인다).
 * 문구와 수치는 key-results.ts의 keyResults 그대로다.
 */
export function AchievementCardsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionView(sectionRef, "summary");
  const backdropRef = useRef<HTMLParagraphElement>(null);
  useTitleReveal(backdropRef, {
    trigger: sectionRef,
    decorative: true,
    start: "top 60%",
  });

  const useScrolly = useMediaMatch(SCROLLY_QUERY);
  const grow = useMediaMatch(GROW_QUERY);

  // 쌓인 카드: 차트가 화면에 들어오면 한 번 재생한다 (reduced-motion이면 최종 상태 그대로)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !grow || useScrolly) return;
    const charts = Array.from(section.querySelectorAll<HTMLElement>(".kp-cards .kp-chart"));
    if (typeof IntersectionObserver === "undefined") {
      charts.forEach((chart) => chart.setAttribute("data-in", ""));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute("data-in", "");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.35 },
    );
    charts.forEach((chart) => observer.observe(chart));
    return () => observer.disconnect();
  }, [grow, useScrolly]);

  return (
    <section
      id="summary"
      ref={sectionRef}
      className="kp"
      data-grow={grow && !useScrolly ? "" : undefined}
      aria-labelledby="summary-heading"
      style={{ "--kp-n": keyResults.length } as React.CSSProperties}
    >
      <div className="kp-stage">
        <p
          ref={backdropRef}
          className="kp-backdrop backdrop-type"
          aria-hidden="true"
        >
          Key <br />
          Performances
        </p>

        {/* 보이는 제목은 두지 않는다. 배경 글자가 그 일을 하고, 랜드마크 이름만 남긴다 */}
        <h2 id="summary-heading" className="sr-only">
          핵심 성과
        </h2>

        {/* 두 레이아웃을 모두 서버 HTML에 그리고 CSS 미디어쿼리가 하나만 보이게 한다(첫 페인트부터 맞다).
            숨긴 쪽은 display:none이라 보조기기·포커스에서 빠진다. id는 겹치지 않는다 */}
        <ul className="kp-cards">
          {keyResults.map((result, index) => (
            <StackedCard key={`${result.value}-${index}`} result={result} />
          ))}
        </ul>
        <Scrollytelling enabled={useScrolly} />
      </div>
    </section>
  );
}
