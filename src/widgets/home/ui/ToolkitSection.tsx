"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/shared/lib/gsap-plugins";
import { MOTION_QUERY } from "@/shared/lib/motion";
import { skillGroups, splitList } from "../model/project-highlights";

/** 그룹마다 다른 스크롤 속도 (1보다 크면 더 빨리 떠오른다) */
const SPEEDS = [0.5, 1.15, 0.8, 1.4];
const TRAVEL = 110;

/**
 * 기술. 거대 배경 글자 TOOLKIT은 화면에 붙어 있고, 기술 알약 묶음이 서로 다른 속도로 그 위를 지나간다.
 * 이름과 그룹은 skillGroups 그대로다. 로고 이미지는 쓰지 않고 텍스트 알약으로 둔다.
 */
export function ToolkitSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    registerGsapPlugins();

    const mm = gsap.matchMedia();
    mm.add(`${MOTION_QUERY} and (min-width: 768px)`, () => {
      const groups = Array.from(
        section.querySelectorAll<HTMLElement>(".tk-group"),
      );
      groups.forEach((group, index) => {
        const speed = SPEEDS[index % SPEEDS.length];
        gsap.fromTo(
          group,
          { y: TRAVEL * speed },
          {
            y: -TRAVEL * speed,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          },
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="tk"
      aria-labelledby="skills-heading"
    >
      <p className="tk-giant giant-type" aria-hidden="true">
        Toolkit
      </p>
      <div className="container relative">
        <h2
          id="skills-heading"
          className="text-4xl leading-tight font-bold tracking-[-0.03em] sm:text-5xl"
        >
          기술
        </h2>
        <div className="tk-groups">
          {skillGroups.map((group) => (
            <div key={group.title} className="tk-group min-w-0">
              <h3 className="text-xl font-bold tracking-[-0.02em]">
                {group.title}
              </h3>
              <ul
                className="mt-1 flex flex-wrap gap-x-3 text-sm"
                aria-label={`${group.title}을 쓴 프로젝트`}
              >
                {splitList(group.evidence).map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
              <ul
                className="mt-4 flex flex-wrap gap-2.5"
                aria-label={`${group.title} 기술`}
              >
                {group.items.map((item) => (
                  <li key={item} className="tk-pill">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
