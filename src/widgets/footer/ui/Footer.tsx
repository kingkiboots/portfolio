"use client";

import React, { memo } from "react";
import { SocialIcon } from "@/shared/ui";
import { ENV } from "@/shared/env";

// 연락 섹션(id="contact")은 메인 원페이지의 ContactSection이 담당한다.
// 푸터는 사이트 정보와 소셜 링크만 둔다(중복 id 방지).
const socialLinks = [
  { type: "github", href: ENV.URL_GITHUB },
  { type: "linkedin", href: ENV.URL_LINKEDIN },
  { type: "blog", href: ENV.URL_BLOG },
] as const;

export const Footer = memo(() => {
  const currentYear = new Date().getFullYear();
  const visibleSocials = socialLinks.filter((link) => Boolean(link.href));

  return (
    <footer
      className="bg-surface-elevated border-border border-t"
      role="contentinfo"
      aria-label="사이트 정보"
    >
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Logo */}
          <div className="text-foreground text-lg font-semibold tracking-tight">
            Kihyeon Kim
          </div>

          {/* Credits */}
          <p className="text-foreground text-center text-sm leading-relaxed">
            Roughly designed in <span className="text-secondary">Freeform</span>{" "}
            and coded in <span className="text-secondary">Cursor</span>.
            <br className="sm:hidden" />
            <span className="hidden sm:inline"> </span>
            Built with <span className="text-secondary">Next.js</span> and{" "}
            <span className="text-secondary">Tailwind CSS</span>.
          </p>

          <div className="flex items-center gap-3">
            {visibleSocials.length > 0 ? (
              <nav aria-label="소셜 미디어 링크">
                <ul className="flex items-center gap-1">
                  {visibleSocials.map((link) => (
                    <li key={link.type}>
                      <SocialIcon type={link.type} href={link.href} />
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}

            {/* Copyright */}
            <p className="text-subtle text-sm">
              <small>© {currentYear} Kihyeon Kim</small>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";
