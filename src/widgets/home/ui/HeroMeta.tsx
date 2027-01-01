"use client";

import { useEffect, useState } from "react";
import {
  heroMetaProjectSeparator,
  heroMetaProjectsLabel,
  heroMetaTenure,
} from "../model/hero-meta-copy";
import {
  formatTenure,
  heroMetaBuildTenure,
  heroMetaProjectNames,
  heroMetaSince,
} from "../model/hero-meta";

/**
 * 히어로 이름 위 재직 정보 줄.
 * 기간은 빌드 때 계산한 값을 먼저 그리고, 마운트 뒤 현재 날짜로 다시 계산한다(하이드레이션 불일치 방지).
 */
export function HeroMeta() {
  const [tenure, setTenure] = useState(heroMetaBuildTenure);

  useEffect(() => {
    setTenure(formatTenure(heroMetaSince));
  }, []);

  return (
    <div className="lh-meta">
      <div className="lh-reveal-inner">
        <p className="lh-meta-tenure">
          {/* Lucide briefcase (ISC) */}
          <svg
            className="lh-meta-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            <rect width="20" height="14" x="2" y="6" rx="2" />
          </svg>
          <span>
            {heroMetaSince}
            {heroMetaTenure.from}
            {heroMetaTenure.employer}({heroMetaTenure.employerEn})
            {heroMetaTenure.suffix}
            {heroMetaTenure.separator}
            {tenure}
          </span>
        </p>
        <p className="lh-meta-projects">
          {heroMetaProjectsLabel}{" "}
          <b>{heroMetaProjectNames.join(heroMetaProjectSeparator)}</b>
        </p>
      </div>
    </div>
  );
}
