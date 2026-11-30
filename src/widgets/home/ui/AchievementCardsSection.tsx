"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { projects } from "@/features/project-card";
import { gsap, registerGsapPlugins } from "@/shared/lib/gsap-plugins";
import { MOTION_QUERY } from "@/shared/lib/motion";
import { keyResults } from "../model/project-highlights";
import { textLinkClass } from "./link-styles";

/** "/projects/lotte-hotel-renewal/" → 해당 프로젝트 */
function findProjectByHref(href: string) {
  const slug = href.split("/").filter(Boolean).pop();
  return projects.find((project) => project.slug === slug);
}

/**
 * 소개와 핵심 성과. 어두운 둥근 카드가 부채꼴로 놓이고 스크롤에 맞춰 미끄러져 들어온다.
 * 카드 하나에 성과 하나. 문구와 수치는 project-highlights.ts의 keyResults 그대로다.
 */
export function AchievementCardsSection() {
  const fanRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const fan = fanRef.current;
    if (!fan) return;
    registerGsapPlugins();

    const mm = gsap.matchMedia();
    mm.add(MOTION_QUERY, () => {
      const slots = Array.from(fan.children) as HTMLElement[];
      const middle = (slots.length - 1) / 2;
      // 바깥 카드일수록 멀리서, 조금 늦게 들어온다
      slots.forEach((slot, index) => {
        gsap.from(slot, {
          x: (index - middle) * 90,
          y: 140 + Math.abs(index - middle) * 40,
          opacity: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: fan,
            start: "top 92%",
            end: "top 45%",
            scrub: 0.8,
          },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="summary" className="ac" aria-labelledby="summary-heading">
      <div className="container">
        <div className="grid grid-cols-1 gap-6 *:min-w-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-end lg:gap-16">
          <h2
            id="summary-heading"
            className="text-4xl leading-tight font-bold tracking-[-0.03em] text-balance sm:text-5xl"
          >
            핵심 성과
          </h2>
          <p className="max-w-prose text-lg text-pretty sm:text-xl sm:leading-relaxed">
            롯데호텔 채널시스템과 케이뱅크 관리자 포털에서 프론트엔드 공통
            담당으로 아키텍처, 개발 환경, 공통 UI·모듈, 가이드와 교육을
            맡았습니다.
          </p>
        </div>

        <ul ref={fanRef} className="ac-fan">
          {keyResults.map((result) => {
            const project = findProjectByHref(result.href);
            const isPersonal = project?.category === "personal";
            return (
              <li key={result.value} className="ac-slot min-w-0">
                <article className="ac-card on-slate">
                  <div className="ac-orb" aria-hidden="true" />
                  <p className="ac-value">{result.value}</p>
                  <p className="mt-3 text-base text-pretty">{result.label}</p>
                  {result.note ? (
                    <p className="text-subtle mt-1 text-sm">※ {result.note}</p>
                  ) : null}
                  <p className="text-subtle mt-4 text-sm">
                    {isPersonal ? "개인 프로젝트" : project?.title}
                  </p>
                  <Link href={result.href} className={textLinkClass}>
                    {result.linkLabel}
                  </Link>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
