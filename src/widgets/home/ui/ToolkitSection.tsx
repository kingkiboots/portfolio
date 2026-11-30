"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, registerGsapPlugins } from "@/shared/lib/gsap-plugins";
import {
  clamp01,
  DESKTOP_QUERY,
  easeOut,
  lerp,
  MOTION_QUERY,
} from "@/shared/lib/motion";
import {
  backdropSettled,
  clearBackdrop,
  paintBackdrop,
} from "../model/backdrop-stage";
import { skillGroups, splitList } from "../model/project-highlights";

const COUNT = skillGroups.length;
// 스크롤 구간(뷰포트 높이 단위). app/globals.css의 .fo 높이 식과 같은 값이다.
/** 배경 글자가 한가운데에 섰다가 제자리로 내려가는 구간 */
const TYPE = 0.9;
/** 첫 폴더가 열리는 구간 */
const INTRO = 0.3;
const TAIL = 0.5;
/** 열린 폴더 하나가 아래 폴더들을 밀어 내리는 거리(px) */
const OPEN_PUSH = 132;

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
 * 기술 (reelfolio Folio 템플릿의 연출을 스크롤로 옮긴 것).
 * 묶음이 폴더로 쌓여 있고 한 번에 하나만 열린다. 열린 폴더에서 기술이 원형 아이콘으로 쏟아져 나온다.
 * 폴더 이름·항목·쓴 프로젝트는 skillGroups 그대로다. 정적 모드에서는 모든 폴더가 열린 채 세로로 놓인다.
 */
export function ToolkitSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollToIndexRef = useRef<((index: number) => void) | null>(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    registerGsapPlugins();

    const mm = gsap.matchMedia();
    mm.add(`${MOTION_QUERY} and ${DESKTOP_QUERY}`, () => {
      const groups = Array.from(section.querySelectorAll<HTMLElement>(".fo-group"));
      const folders = groups.map((group) =>
        group.querySelector<HTMLElement>(".fo-folder"),
      );
      const panels = groups.map((group) =>
        group.querySelector<HTMLElement>(".fo-panel"),
      );
      const itemSets = groups.map((group) =>
        Array.from(group.querySelectorAll<HTMLElement>(".fo-item")),
      );
      const backdrop = section.querySelector<HTMLElement>(".fo-backdrop");
      const stage = section.querySelector<HTMLElement>(".fo-stage");
      const content = section.querySelector<HTMLElement>(".fo-groups");
      const total = TYPE + INTRO + (COUNT - 1) + TAIL;
      const stops = skillGroups.map(
        (_, index) => (TYPE + INTRO + index) / total,
      );
      const state = { p: 0 };

      const render = () => {
        const pos = state.p * total;
        const typeProgress = Math.min(1, pos / TYPE);
        const f = Math.min(COUNT - 1, Math.max(0, pos - TYPE - INTRO));
        const intro = clamp01((pos - TYPE) / INTRO);

        // 1) 글자가 한가운데에 선다 → 2) 제자리로 내려가며 작아진다 → 3) 폴더가 떠오른다
        if (backdrop && stage) paintBackdrop(backdrop, stage, typeProgress);
        if (content) {
          const rise = easeOut(backdropSettled(typeProgress));
          content.style.opacity = rise.toFixed(3);
          content.style.transform = `translate3d(0, ${((1 - rise) * 64).toFixed(1)}px, 0)`;
          content.style.visibility = rise < 0.01 ? "hidden" : "visible";
        }

        let pushed = 0;
        groups.forEach((group, index) => {
          // 폴더 사이의 가운데 지점에서는 둘 다 닫혀 있다
          let open = clamp01(1 - Math.abs(f - index) * 2);
          if (index === 0) open *= intro;
          const eased = easeOut(open);
          group.style.setProperty("--open", eased.toFixed(3));

          // 열린 폴더의 몸통만큼 그 아래 폴더들이 내려가, 서류철에서 하나를 펼친 모양이 된다
          const folder = folders[index];
          if (folder) {
            folder.style.transform = `translate3d(0, ${(pushed * OPEN_PUSH).toFixed(1)}px, 0)`;
          }
          pushed += eased;

          const panel = panels[index];
          if (panel) {
            panel.style.opacity = clamp01(open * 2).toFixed(3);
            panel.style.visibility = open < 0.01 ? "hidden" : "visible";
          }

          // 항목은 폴더 쪽(왼쪽 아래)에서 차례로 튀어나와 제자리를 찾는다
          const items = itemSets[index];
          items.forEach((item, itemIndex) => {
            const delay = (itemIndex / Math.max(1, items.length)) * 0.45;
            const t = easeOut(clamp01((open - delay) / 0.55));
            const spin = ((itemIndex * 47) % 50) - 25;
            item.style.transform = `translate3d(${((1 - t) * -(260 + itemIndex * 34)).toFixed(1)}px, ${((1 - t) * (70 - (itemIndex % 4) * 30)).toFixed(1)}px, 0) rotate(${((1 - t) * spin).toFixed(1)}deg) scale(${lerp(0.2, 1, t).toFixed(3)})`;
            item.style.opacity = clamp01(t * 1.6).toFixed(3);
          });
        });

        const nextActive = Math.round(f);
        if (nextActive !== activeRef.current) {
          activeRef.current = nextActive;
          setActive(nextActive);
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
          scrub: 0.9,
          snap: {
            // 폴더가 반쯤 열린 채 멈추지 않도록, 멈춘 자리에서 가장 가까운 폴더로 붙인다
            snapTo: (value: number) => {
              // 타이포 구간은 붙이지 않고 자유롭게 스크롤한다
              if (value < (TYPE * 0.92) / total) return value;
              if (value > stops[COUNT - 1] + (TAIL * 0.4) / total) return value;
              return stops.reduce((closest, stop) =>
                Math.abs(stop - value) < Math.abs(closest - value)
                  ? stop
                  : closest,
              );
            },
            inertia: false,
            duration: { min: 0.2, max: 0.5 },
            delay: 0.08,
            ease: "power2.inOut",
          },
        },
      });
      render();

      scrollToIndexRef.current = (index: number) => {
        const trigger = tween.scrollTrigger;
        if (!trigger) return;
        gsap.to(window, {
          scrollTo: {
            y: trigger.start + stops[index] * (trigger.end - trigger.start),
            autoKill: true,
          },
          duration: 0.8,
          ease: "power2.inOut",
          overwrite: true,
        });
      };

      return () => {
        scrollToIndexRef.current = null;
        groups.forEach((group) => group.style.removeProperty("--open"));
        if (backdrop) clearBackdrop(backdrop);
        if (content) content.removeAttribute("style");
        gsap.set(
          [...folders, ...panels, ...itemSets.flat()].filter(Boolean),
          { clearProps: "transform,opacity,visibility" },
        );
      };
    });
    return () => mm.revert();
  }, []);

  /** 폴더 탭을 누르면 그 폴더가 열리는 위치로 간다 (정적 모드에서는 그 묶음으로 이동) */
  const openFolder = useCallback((index: number) => {
    if (scrollToIndexRef.current) {
      scrollToIndexRef.current(index);
      return;
    }
    const groups = sectionRef.current?.querySelectorAll(".fo-group");
    groups?.item(index)?.scrollIntoView({ block: "start" });
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="fo"
      aria-labelledby="skills-heading"
      style={{ "--fo-n": COUNT } as React.CSSProperties}
    >
      <div className="fo-stage">
        <p className="fo-backdrop backdrop-type" aria-hidden="true">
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
                  style={{ "--i": index } as React.CSSProperties}
                >
                  <div className="fo-folder">
                    <div className="fo-back" aria-hidden="true" />
                    <h3 id={headingId} className="contents">
                      <button
                        type="button"
                        className="fo-tab"
                        aria-pressed={index === active}
                        onClick={() => openFolder(index)}
                      >
                        {group.title}
                      </button>
                    </h3>
                    <div className="fo-paper" aria-hidden="true" />
                    <div className="fo-paper" aria-hidden="true" />
                    <div className="fo-front" aria-hidden="true" />
                  </div>

                  <div className="fo-panel min-w-0">
                    <ul
                      className="flex flex-wrap gap-x-3 text-base font-semibold"
                      aria-label={`${group.title}을 쓴 프로젝트`}
                    >
                      {splitList(group.evidence).map((name) => (
                        <li key={name}>{name}</li>
                      ))}
                    </ul>
                    <ul
                      className="fo-items mt-6"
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
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
