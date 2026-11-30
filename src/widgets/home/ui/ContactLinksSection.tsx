"use client";

import { useResume } from "@/features/resume";
import { ENV } from "@/shared/env";

interface ContactLink {
  key: string;
  label: string;
  href: string;
}

/**
 * 연락. 페이지의 유일한 액센트 면이다(예전 연락 띠와 본문 연락 섹션을 하나로 합쳤다).
 * 이메일을 가장 크게 두고, 나머지 링크는 선으로 나눈 목록으로 둔다. 링크는 기존 ContactSection과 같다.
 */
export function ContactLinksSection() {
  const { resumeUrl, hasResume } = useResume();

  const links = [
    ENV.URL_GITHUB ? { key: "github", label: "GitHub", href: ENV.URL_GITHUB } : null,
    ENV.URL_LINKEDIN
      ? { key: "linkedin", label: "LinkedIn", href: ENV.URL_LINKEDIN }
      : null,
    ENV.URL_BLOG ? { key: "blog", label: "블로그", href: ENV.URL_BLOG } : null,
    hasResume ? { key: "resume", label: "이력서 보기", href: resumeUrl } : null,
  ].filter((link): link is ContactLink => link !== null);

  return (
    <section
      id="contact"
      className="ct"
      aria-labelledby="contact-heading"
      data-nav-tone="dark"
    >
      <div className="ct-grid container">
        <div className="min-w-0">
          <h2 id="contact-heading" className="sec-title">
            연락
          </h2>
          {ENV.EMAIL ? (
            <a href={`mailto:${ENV.EMAIL}`} className="ct-primary mt-8">
              이메일 보내기
            </a>
          ) : null}
        </div>

        {links.length > 0 ? (
          <ul>
            {links.map((link) => (
              <li key={link.key}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ct-link"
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
