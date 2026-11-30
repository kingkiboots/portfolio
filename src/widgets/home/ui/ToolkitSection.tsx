"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/shared/lib/gsap-plugins";
import {
  clamp01,
  DESKTOP_QUERY,
  easeInOut,
  lerp,
  MOTION_QUERY,
  range,
} from "@/shared/lib/motion";
import { useTitleReveal } from "@/shared/lib/use-title-reveal";
import { animateBackdrop } from "../model/backdrop-stage";
import { skillGroups, splitList } from "../model/project-highlights";

/** 묶음 순서대로의 구분색 이름. 색과 고른 이유는 app/globals.css의 기술 섹션 주석에 있다 */
const TONES = ["front", "build", "quality", "etc"] as const;

// 스크롤 구간(뷰포트 높이 단위). app/globals.css의 .fo 높이 식과 같은 값이다.
/** 앞머리: 배경 글자가 제자리로 가는 동안 카드가 겹쳐 올라오기 시작한다 */
const LEAD = 0.5;
/** 카드 안무와 아이콘이 쓰는 길이 */
const BODY = 2.5;
const TAIL = 0.5;

// 카드 안무의 구간 (LEAD 이후의 위치 기준). 서로 겹쳐서 단계가 끊겨 보이지 않게 한다
const RISE = [0, 0.6] as const; // 하단 중앙에서 겹친 채 올라온다
const FAN = [0.3, 1.05] as const; // 위로 호를 그리며 펼쳐진다
const LINE = [0.95, 1.55] as const; // 가로 한 줄로 정돈된다
const ICONS_START = 1.45; // 아이콘이 카드 위로 올라오기 시작
const ICON_GROUP_LAG = 0.1;
const ICON_ITEM_LAG = 0.05;
const ICON_SPAN = 0.34;

/** 부채꼴일 때 카드별 높이(화면 높이 대비)와 기울기(도). 둘째 카드가 가장 높고 오른쪽이 왼쪽을 덮는다 */
const FAN_LIFT = [-0.03, -0.13, -0.06, -0.1];
const FAN_TILT = [-9, -3, 4, 9];

/** 살짝 넘쳤다가 돌아오는 이징 (스프링 느낌). 스크롤 위치에 묶여 있어 되감아도 같은 모양이다 */
function backOut(t: number, overshoot = 1.70158) {
  const u = t - 1;
  return 1 + (overshoot + 1) * u * u * u + overshoot * u * u;
}

/**
 * 로고 파일이 없으므로 원 안에는 이름에서 기계적으로 뽑은 이니셜만 넣는다(가짜 로고를 만들지 않는다).
 * 여러 낱말이면 낱말 첫 글자(최대 3자), 한 낱말이면 앞 두 글자.
 */
function initialsOf(name: string) {
  const words = name.split(/[\s\-/.]+/).filter(Boolean);
  if (words.length > 1) {
    return words
      .slice(0, 3)
      .map((word) => word[0])
      .join("");
  }
  return name.slice(0, 2);
}

/**
 * 기술. 묶음 네 개가 색이 다른 비닐 슬리브 카드다.
 * 스크롤만으로: 하단 중앙에서 겹친 채 올라온다 → 위로 호를 그리며 펼쳐진다 → 가로 한 줄로 정돈된다
 * → 카드마다 기술 아이콘이 위로 튀어 올라온다. 클릭은 필요 없다.
 * 묶음 이름·항목·쓴 프로젝트는 skillGroups 그대로다. 정적 모드에서는 카드와 아이콘이 바로 놓인다.
 */
export function ToolkitSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLParagraphElement>(null);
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
      const middle = (groups.length - 1) / 2;
      const state = { p: 0 };

      // 배경 글자는 카드와 다른 타임라인(더 긴 scrub, 느린 패럴랙스)으로 따로 움직인다
      const resetBackdrop =
        backdrop && stage ? animateBackdrop(backdrop, stage, section) : null;

      const render = () => {
        const q = state.p * total - LEAD;
        const vh = window.innerHeight;
        // 제자리(가로 한 줄)에서 이웃 카드까지의 거리
        const step =
          groups.length > 1 ? groups[1].offsetLeft - groups[0].offsetLeft : 0;

        const rise = backOut(range(q, RISE[0], RISE[1]), 1.1);
        const fan = backOut(range(q, FAN[0], FAN[1]), 2.2);
        const line = easeInOut(range(q, LINE[0], LINE[1]));

        cards.forEach((card, index) => {
          if (!card) return;
          const offset = index - middle;
          // 더미: 가운데에 거의 포개진다. 부채꼴: 간격의 70%만 벌어져 서로 겹친다. 줄: 제자리(0)
          const xStack = -offset * step + offset * 16;
          const xFan = -offset * step * 0.3;
          const x = lerp(lerp(xStack, xFan, fan), 0, line);
          const y =
            (1 - rise) * vh * 0.85 +
            lerp(lerp(0, FAN_LIFT[index % 4] * vh, fan), 0, line);
          const tilt = lerp(lerp(offset * 2, FAN_TILT[index % 4], fan), 0, line);
          const scale = lerp(lerp(0.9, 1.08, fan), 1, line);
          card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        });

        // 아이콘: 카드가 줄을 서면 묶음·항목마다 조금씩 늦게, 넘쳤다 돌아오며 튀어 올라온다
        itemSets.forEach((items, groupIndex) => {
          items.forEach((item, itemIndex) => {
            // 카드에 가까운(아래쪽) 것부터 올라온다
            const order = items.length - 1 - itemIndex;
            const begin =
              ICONS_START +
              groupIndex * ICON_GROUP_LAG +
              order * ICON_ITEM_LAG;
            const raw = range(q, begin, begin + ICON_SPAN);
            const pop = backOut(raw, 2.6);
            item.style.transform = `translate3d(0, ${((1 - pop) * 72).toFixed(1)}px, 0) scale(${Math.max(0, pop).toFixed(3)})`;
            item.style.opacity = clamp01(raw * 3).toFixed(3);
            item.style.visibility = raw <= 0 ? "hidden" : "visible";
          });
        });
      };

      gsap.to(state, {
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

      return () => {
        resetBackdrop?.();
        gsap.set([...cards, ...itemSets.flat()].filter(Boolean), {
          clearProps: "transform,opacity,visibility",
        });
      };
    });
    return () => mm.revert();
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
              const headingId = `skills-group-${index}`;
              return (
                <section
                  key={group.title}
                  className="fo-group"
                  aria-labelledby={headingId}
                  data-tone={TONES[index % TONES.length]}
                  style={{ "--i": index } as React.CSSProperties}
                >
                  <div className="fo-card">
                    <h3 id={headingId} className="fo-pill">
                      {group.title}
                    </h3>
                    <div className="fo-vinyl" aria-hidden="true">
                      <span className="fo-hub">
                        <span className="fo-shape" />
                      </span>
                    </div>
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
