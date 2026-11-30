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
/** 앞머리: 배경 글자가 제자리로 가는 동안 카드가 아래에서 올라오기 시작한다 */
const LEAD = 0.5;
/** 네 장이 함께 올라와 부채로 자리 잡는 구간 */
const RISE = 0.55;
/** 폴더 한 장이 열려 있는 구간 */
const OPEN = 0.6;
const TAIL = 0.35;
const TOTAL = LEAD + RISE + COUNT * OPEN + TAIL;

// 함께 올라오되 장마다 출발 시점·걸리는 길이·처음 기울기가 조금씩 다르다 (앞머리 뒤의 위치 q 기준)
const RISE_DELAY = [0, 0.07, 0.03, 0.11];
const RISE_SPAN = [0.5, 0.56, 0.47, 0.6];
const RISE_TILT = [-26, 14, -18, 24];
/** 부채로 앉았을 때의 기울기(도)와 높이(카드 크기 대비). 둘째 장이 가장 높고 오른쪽이 왼쪽을 덮는다 */
const FAN_TILT = [-9, -3, 4, 9];
const FAN_LIFT = [0, -0.16, -0.05, -0.11];
/** 열리고 닫히는 데 쓰는 길이. 이웃 폴더와 겹쳐서, 하나가 닫히는 동안 다음이 열린다 */
const OPEN_RAMP = 0.2;
/** 폴더가 열릴 때 오른쪽/왼쪽 이웃이 비켜나는 거리 (카드 크기 대비) */
const OPEN_SHIFT_RIGHT = 0.32;
const OPEN_SHIFT_LEFT = 0.06;

/** k번째 폴더가 완전히 열려 있는 위치(q). 클릭하면 여기로 간다 */
const openCenter = (index: number) => RISE + index * OPEN + OPEN / 2;

/** k번째 폴더가 열린 정도(0~1). 첫 장은 부채가 앉은 뒤 열리고, 마지막 장은 끝까지 열려 있다 */
function openAmount(q: number, index: number) {
  const begin = RISE + index * OPEN;
  const end = begin + OPEN;
  const rising = range(q, begin - OPEN_RAMP * 0.25, begin + OPEN_RAMP * 0.75);
  const falling =
    index === COUNT - 1
      ? 0
      : range(q, end - OPEN_RAMP * 0.25, end + OPEN_RAMP * 0.75);
  return clamp01(rising - falling);
}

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
 * 기술. 묶음 네 개가 색이 다른 카드(폴더)다.
 * 1) 네 장이 한꺼번에 아래에서 올라온다. 장마다 각도와 속도가 조금씩 달라, 넘쳤다 돌아오며 겹친 부채로 앉는다.
 * 2) 이어서 스크롤하면 한 장씩 차례로 열린다. 열린 폴더는 들리고 커지며 그 묶음의 아이콘이 위로 튀어 올라오고,
 *    앞의 폴더는 닫히며 아이콘이 들어간다.
 * 폴더를 누르면 그 폴더가 열려 있는 스크롤 위치로 간다(스크롤과 클릭이 같은 상태를 가리킨다).
 * 묶음 이름·항목·쓴 프로젝트는 skillGroups 그대로다. 정적 모드에서는 모든 카드와 아이콘이 바로 놓인다.
 */
export function ToolkitSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLParagraphElement>(null);
  const scrollToIndexRef = useRef<((index: number) => void) | null>(null);
  const openRef = useRef<number | null>(null);
  /** 열려 있는 폴더 번호. 아직 아무것도 안 열렸으면 -1, 정적 모드(안무 없음)에서는 null */
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
      const state = { p: 0 };

      // 배경 글자는 카드와 다른 타임라인(더 긴 scrub, 느린 패럴랙스)으로 따로 움직인다
      const resetBackdrop =
        backdrop && stage ? animateBackdrop(backdrop, stage, section) : null;

      const render = () => {
        const q = state.p * TOTAL - LEAD;
        const stageHeight = stage?.clientHeight ?? window.innerHeight;
        let mostOpen = -1;
        let mostOpenAmount = 0.5;
        const opens = cards.map((_, index) => easeOut(openAmount(q, index)));

        cards.forEach((card, index) => {
          const group = groups[index];
          if (!card) return;
          const size = card.offsetWidth;

          // 1) 함께 올라와 부채로 앉는다
          const riseRaw = range(
            q,
            RISE_DELAY[index] - 0.3,
            RISE_DELAY[index] - 0.3 + RISE_SPAN[index],
          );
          const rise = backOut(riseRaw, 1.9);
          // 2) 차례가 오면 열린다: 똑바로 서며 들리고 커진다
          const open = openAmount(q, index);
          const lift = easeOut(open);
          if (open > mostOpenAmount) {
            mostOpen = index;
            mostOpenAmount = open;
          }

          const y =
            (1 - rise) * stageHeight * 0.9 +
            FAN_LIFT[index] * size * (1 - lift) -
            lift * size * 0.34;
          const tilt =
            lerp(RISE_TILT[index], FAN_TILT[index], clamp01(rise)) * (1 - lift);
          const scale = lerp(lerp(0.86, 1, clamp01(rise)), 1.06, lift);
          // 열린 폴더가 이웃의 알약 라벨을 덮지 않게, 오른쪽 장들은 옆으로 비켜 주고 왼쪽 장들은 조금만 물러난다
          let x = 0;
          opens.forEach((amount, other) => {
            if (other < index) x += amount * size * OPEN_SHIFT_RIGHT;
            if (other > index) x -= amount * size * OPEN_SHIFT_LEFT;
          });
          card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          // 열린 폴더가 맨 위로 온다. 닫혀 있을 때는 오른쪽이 왼쪽을 덮는다
          group.style.zIndex = String(open > 0.3 ? 30 : 1 + index);

          // 아이콘: 폴더가 열리는 정도에 맞춰, 카드에 가까운(아래쪽) 것부터 넘쳤다 돌아오며 튀어 올라온다
          const items = itemSets[index];
          items.forEach((item, itemIndex) => {
            const order = items.length - 1 - itemIndex;
            const rawPop = clamp01((open * 1.7 - order * 0.09) / 0.75);
            const pop = backOut(rawPop, 2.6);
            item.style.transform = `translate3d(0, ${((1 - pop) * 70).toFixed(1)}px, 0) scale(${Math.max(0, pop).toFixed(3)})`;
            item.style.opacity = clamp01(rawPop * 3).toFixed(3);
            item.style.visibility = rawPop <= 0 ? "hidden" : "visible";
          });
        });

        if (mostOpen !== openRef.current) {
          openRef.current = mostOpen;
          setOpenIndex(mostOpen);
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
        const progress = clamp01((LEAD + openCenter(index)) / TOTAL);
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
        openRef.current = null;
        setOpenIndex(null);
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

  /** 폴더를 누르면 그 폴더가 열려 있는 스크롤 위치로 간다 (정적 모드에서는 그 묶음으로 이동) */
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
                        // 정적 모드에서는 모든 묶음이 펼쳐져 있으므로 상태를 붙이지 않는다
                        aria-expanded={
                          openIndex === null ? undefined : index === openIndex
                        }
                        aria-controls={`skills-items-${index}`}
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

                  <ul
                    id={`skills-items-${index}`}
                    className="fo-items"
                    aria-label={`${group.title} 기술`}
                  >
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
