"use client";

import { useEffect, useState } from "react";
import {
  heroMetaEmoji,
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
          <span className="lh-meta-emoji" aria-hidden="true">
            {heroMetaEmoji}
          </span>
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
