"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, registerGsapPlugins } from "@/shared/lib/gsap-plugins";
import {
  clamp01,
  DESKTOP_QUERY,
  easeOut,
  lerp,
  MOTION_QUERY,
  range,
} from "@/shared/lib/motion";
import { useTitleReveal } from "@/shared/lib/use-title-reveal";
import { animateBackdrop } from "../model/backdrop-stage";
import { skillGroups, splitList } from "../model/project-highlights";

/** 묶음 순서대로의 구분색 이름. 색과 고른 이유는 app/globals.css의 기술 섹션 주석에 있다 */
const TONES = ["front", "build", "quality", "etc"] as const;
type Tone = (typeof TONES)[number];

const COUNT = skillGroups.length;

// 스크롤 구간(뷰포트 높이 단위). app/globals.css의 .fo 높이 식과 같은 값이다.
/** 앞머리: 배경 글자가 제자리로 가는 동안 카드 더미가 아래에서 올라온다 */
const LEAD = 0.5;
/** 카드가 한 장씩 놓이는 구간 전체 */
const BODY = 2.8;
const TAIL = 0.4;

// 앞머리 뒤의 위치(q) 기준
/** 더미가 하단에서 올라오는 구간 */
const PILE_RISE = [-0.4, 0.05] as const;
/** 카드 한 장이 다음 장보다 앞서 출발하는 간격 */
const PLACE_GAP = 0.6;
/** 카드 한 장이 더미에서 제자리까지 가는 데 쓰는 길이 */
const PLACE_SPAN = 0.5;
/** 카드가 자리에 닿을 무렵부터 그 묶음의 아이콘이 올라온다 */
const ICON_LEAD = 0.1;
const ICON_ITEM_LAG = 0.045;
const ICON_SPAN = 0.3;

/** k번째 카드가 놓이기 시작하는 위치 */
const placeStart = (index: number) => index * PLACE_GAP + 0.05;
/** k번째 카드가 놓이고 아이콘까지 다 올라온 위치 (클릭하면 여기로 간다) */
const settledAt = (index: number, itemCount: number) =>
  placeStart(index) +
  PLACE_SPAN -
  ICON_LEAD +
  itemCount * ICON_ITEM_LAG +
  ICON_SPAN;

/** 살짝 넘쳤다가 돌아오는 이징 (스프링 느낌). 스크롤 위치에 묶여 있어 되감아도 같은 모양이다 */
function backOut(t: number, overshoot = 1.70158) {
  const u = t - 1;
  return 1 + (overshoot + 1) * u * u * u + overshoot * u * u;
}

/**
 * 로고 파일이 없으므로 원 안에는 이름에서 기계적으로 뽑은 이니셜만 넣는다(가짜 로고를 만들지 않는다).
 * 여러 낱말이면 낱말 첫 글자(최대 3자), 한 낱말이면 글자만 골라 앞 두 자("i18n" → "in").
 */
function initialsOf(name: string) {
  const words = name.split(/[\s\-/.]+/).filter(Boolean);
  if (words.length > 1) {
    return words
      .slice(0, 3)
      .map((word) => word[0])
      .join("");
  }
  const letters = name.replace(/[^\p{L}]/gu, "");
  return (letters || name).slice(0, 2);
}

/** 묶음을 나타내는 선 아이콘. 모두 24 격자, 같은 굵기, 둥근 끝. 상표가 아니다 */
function ToneIcon({ tone }: { tone: Tone }) {
  return (
    <svg
      className="fo-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {tone === "front" ? (
        // 화면
        <>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4" />
        </>
      ) : null}
      {tone === "build" ? (
        // 상자(번들)
        <>
          <path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" />
          <path d="M3 8l9 5 9-5M12 13v8" />
        </>
      ) : null}
      {tone === "quality" ? (
        // 문서
        <>
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5M9 13h6M9 17h6" />
        </>
      ) : null}
      {tone === "etc" ? (
        // 격자와 더하기
        <>
          <rect x="4" y="4" width="6" height="6" rx="1" />
          <rect x="14" y="4" width="6" height="6" rx="1" />
          <rect x="4" y="14" width="6" height="6" rx="1" />
          <path d="M17 14v6M14 17h6" />
        </>
      ) : null}
    </svg>
  );
}

/**
 * 기술. 묶음 네 개가 색이 다른 카드다.
 * 스크롤하면 하단의 더미에서 한 장씩 나와 그 위의 가로 줄에 차례로 놓이고,
 * 한 장이 자리에 닿을 때 그 묶음의 기술 아이콘이 위로 튀어 올라온다.
 * 카드를 누르면 그 카드가 놓인 스크롤 위치로 간다(스크롤과 클릭이 같은 위치를 가리킨다).
 * 묶음 이름·항목·쓴 프로젝트는 skillGroups 그대로다. 정적 모드에서는 카드와 아이콘이 순서대로 바로 놓인다.
 */
export function ToolkitSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLParagraphElement>(null);
  const scrollToIndexRef = useRef<((index: number) => void) | null>(null);
  const placedRef = useRef<number | null>(null);
  /** 줄에 놓인 카드 수. 정적 모드(안무 없음)에서는 null */
  const [placed, setPlaced] = useState<number | null>(null);

  useTitleReveal(backdropRef, {
    trigger: sectionRef,
    decorative: true,
    start: "top 60%",
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    registerGsapPlugins();

    const mm = gsap.matchMedia();
    mm.add(`${MOTION_QUERY} and ${DESKTOP_QUERY}`, () => {
      const groups = Array.from(section.querySelectorAll<HTMLElement>(".fo-group"));
      const cards = groups.map((group) =>
        group.querySelector<HTMLElement>(".fo-card"),
      );
      const itemSets = groups.map((group) =>
        Array.from(group.querySelectorAll<HTMLElement>(".fo-item")),
      );
      const backdrop = section.querySelector<HTMLElement>(".fo-backdrop");
      const stage = section.querySelector<HTMLElement>(".fo-stage");
      const total = LEAD + BODY + TAIL;
      const state = { p: 0 };

      // 배경 글자는 카드와 다른 타임라인(더 긴 scrub, 느린 패럴랙스)으로 따로 움직인다
      const resetBackdrop =
        backdrop && stage ? animateBackdrop(backdrop, stage, section) : null;

      const render = () => {
        const q = state.p * total - LEAD;
        const stageWidth = stage?.clientWidth ?? window.innerWidth;
        const stageHeight = stage?.clientHeight ?? window.innerHeight;
        const pileRise = easeOut(range(q, PILE_RISE[0], PILE_RISE[1]));
        let placedCount = 0;

        cards.forEach((card, index) => {
          const group = groups[index];
          if (!card) return;
          const size = card.offsetWidth;
          // 더미 자리: 하단 가운데. 카드가 화면 아래로 조금 잠기고, 뒤 장일수록 조금씩 어긋난다
          const pileX = stageWidth / 2 - size / 2 + (index - 1.5) * 10;
          const pileY = stageHeight - size * 0.56 + index * 7;
          const dx = pileX - group.offsetLeft;
          const dy = pileY - group.offsetTop + (1 - pileRise) * size * 1.2;
          const pileTilt = (index - 1.5) * 3.5;

          const raw = range(q, placeStart(index), placeStart(index) + PLACE_SPAN);
          const t = backOut(raw, 1.4);
          if (raw > 0.85) placedCount += 1;
          // 가는 길에 살짝 위로 솟았다 내려앉는다
          const hop = Math.sin(raw * Math.PI) * -size * 0.16;
          card.style.transform = `translate3d(${(dx * (1 - t)).toFixed(1)}px, ${(dy * (1 - t) + hop).toFixed(1)}px, 0) rotate(${(pileTilt * (1 - t)).toFixed(2)}deg) scale(${lerp(0.94, 1, clamp01(t)).toFixed(3)})`;
          // 더미에서는 먼저 나갈 카드가 위에 온다
          group.style.zIndex = String(raw > 0 ? 20 : COUNT - index);

          // 아이콘: 카드가 자리에 닿을 무렵, 카드에 가까운(아래쪽) 것부터 넘쳤다 돌아오며 튀어 올라온다
          const items = itemSets[index];
          const iconStart = placeStart(index) + PLACE_SPAN - ICON_LEAD;
          items.forEach((item, itemIndex) => {
            const order = items.length - 1 - itemIndex;
            const begin = iconStart + order * ICON_ITEM_LAG;
            const rawPop = range(q, begin, begin + ICON_SPAN);
            const pop = backOut(rawPop, 2.6);
            item.style.transform = `translate3d(0, ${((1 - pop) * 64).toFixed(1)}px, 0) scale(${Math.max(0, pop).toFixed(3)})`;
            item.style.opacity = clamp01(rawPop * 3).toFixed(3);
            item.style.visibility = rawPop <= 0 ? "hidden" : "visible";
          });
        });

        if (placedCount !== placedRef.current) {
          placedRef.current = placedCount;
          setPlaced(placedCount);
        }
      };

      const tween = gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
        },
      });
      render();

      scrollToIndexRef.current = (index: number) => {
        const trigger = tween.scrollTrigger;
        if (!trigger) return;
        const q = settledAt(index, skillGroups[index].items.length);
        const progress = clamp01((LEAD + q) / total);
        gsap.to(window, {
          scrollTo: {
            y: trigger.start + progress * (trigger.end - trigger.start),
            autoKill: true,
          },
          duration: 0.9,
          ease: "power2.inOut",
          overwrite: true,
        });
      };

      return () => {
        scrollToIndexRef.current = null;
        placedRef.current = null;
        setPlaced(null);
        resetBackdrop?.();
        groups.forEach((group) => {
          group.style.zIndex = "";
        });
        gsap.set([...cards, ...itemSets.flat()].filter(Boolean), {
          clearProps: "transform,opacity,visibility",
        });
      };
    });
    return () => mm.revert();
  }, []);

  /** 카드를 누르면 그 카드가 놓인 스크롤 위치로 간다 (정적 모드에서는 그 묶음으로 이동) */
  const goToGroup = useCallback((index: number) => {
    if (scrollToIndexRef.current) {
      scrollToIndexRef.current(index);
      return;
    }
    const groups = sectionRef.current?.querySelectorAll(".fo-group");
    groups?.item(index)?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="fo"
      aria-labelledby="skills-heading"
    >
      <div className="fo-stage">
        <p
          ref={backdropRef}
          className="fo-backdrop backdrop-type"
          aria-hidden="true"
        >
          Tech Stack
        </p>

        <div className="fo-inner">
          {/* 보이는 제목은 두지 않는다. 배경 글자 TECH STACK이 그 일을 하고, 랜드마크 이름만 남긴다 */}
          <h2 id="skills-heading" className="sr-only">
            기술
          </h2>

          <div className="fo-groups">
            {skillGroups.map((group, index) => {
              const tone = TONES[index % TONES.length];
              return (
                <section
                  key={group.title}
                  className="fo-group"
                  aria-label={group.title}
                  data-tone={tone}
                  style={{ "--i": index } as React.CSSProperties}
                >
                  <div className="fo-card">
                    <h3>
                      <button
                        type="button"
                        className="fo-pill fo-hit"
                        aria-pressed={placed === null ? undefined : index < placed}
                        onClick={() => goToGroup(index)}
                      >
                        {group.title}
                      </button>
                    </h3>
                    <ToneIcon tone={tone} />
                    <ul
                      className="fo-evidence"
                      aria-label={`${group.title}을 쓴 프로젝트`}
                    >
                      {splitList(group.evidence).map((name) => (
                        <li key={name}>{name}</li>
                      ))}
                    </ul>
                  </div>

                  <ul className="fo-items" aria-label={`${group.title} 기술`}>
                    {group.items.map((item) => (
                      <li key={item} className="fo-item">
                        <span className="fo-disc" aria-hidden="true">
                          {initialsOf(item)}
                        </span>
                        <span className="fo-name">{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
