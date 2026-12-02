"use client";

import { useRef } from "react";
import { useResume } from "@/features/resume";
import { ENV } from "@/shared/env";
import { analyticsAttrs } from "@/shared/lib/analytics/attrs";
import { useSectionView } from "@/shared/lib/analytics/use-section-view";
import { RevealTitle } from "@/shared/ui/RevealTitle";

interface ContactLink {
  key: string;
  label: string;
  href: string;
  /** 클릭 추적용 data 속성 */
  analytics: ReturnType<typeof analyticsAttrs>;
}

const contactClick = (method: "github" | "linkedin" | "blog") =>
  analyticsAttrs("contact_click", { method, location: "contact" });

/**
 * 연락. 액센트 블루가 화면을 가득 채우는 닫는 장면이다.
 * 배경보다 어두운 같은 계열 색의 큰 두 줄 제목, 짧은 한 줄, 그리고 기본 버튼 하나(이메일, 밝은 알약).
 * GitHub·LinkedIn·블로그·이력서는 기존 ENV/훅의 링크만 쓰고, 버튼 아래에 작게 둔다.
 */
export function ContactLinksSection() {
  const { resumeUrl, hasResume } = useResume();
  const sectionRef = useRef<HTMLElement>(null);
  useSectionView(sectionRef, "contact");

  const links = [
    ENV.URL_GITHUB
      ? {
          key: "github",
          label: "GitHub",
          href: ENV.URL_GITHUB,
          analytics: contactClick("github"),
        }
      : null,
    ENV.URL_LINKEDIN
      ? {
          key: "linkedin",
          label: "LinkedIn",
          href: ENV.URL_LINKEDIN,
          analytics: contactClick("linkedin"),
        }
      : null,
    ENV.URL_BLOG
      ? {
          key: "blog",
          label: "블로그",
          href: ENV.URL_BLOG,
          analytics: contactClick("blog"),
        }
      : null,
    hasResume
      ? {
          key: "resume",
          label: "이력서 보기",
          href: resumeUrl,
          analytics: analyticsAttrs("resume_open", { location: "contact" }),
        }
      : null,
  ].filter((link): link is ContactLink => link !== null);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="ct"
      aria-labelledby="contact-heading"
      data-nav-tone="dark"
    >
      <div className="ct-inner container">
        <RevealTitle id="contact-heading" className="ct-title">
          <span data-testid="contact-headline">
            {"메일 한 통이면 "}
            <br />
            닿습니다.
          </span>
        </RevealTitle>

        <p className="ct-sub">
          프로젝트와 역할에 대해 궁금한 점은 이메일로 보내 주세요.
        </p>

        {ENV.EMAIL ? (
          <a
            href={`mailto:${ENV.EMAIL}`}
            className="ct-primary"
            data-testid="contact-cta"
            {...analyticsAttrs("contact_click", {
              method: "email",
              location: "contact",
            })}
          >
            이메일 보내기
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="ct-arrow"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>
        ) : null}

        {links.length > 0 ? (
          <ul className="ct-links">
            {links.map((link) => (
              <li key={link.key}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ct-link"
                  {...link.analytics}
                >
                  {link.label}
                  <span className="sr-only">(새 창)</span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
