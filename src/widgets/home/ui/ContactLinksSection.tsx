"use client";

import { useResume } from "@/features/resume";
import { ENV } from "@/shared/env";
import { RevealTitle } from "@/shared/ui/RevealTitle";

interface ContactLink {
  key: string;
  label: string;
  href: string;
}

/**
 * 연락. 페이지를 닫는 어두운 면이고, 바로 아래 푸터와 한 덩어리로 이어진다.
 * 큰 제목 하나와 큰 기본 버튼 하나(이메일)를 두고, 나머지 링크는 그 아래 한 줄로 둔다.
 * 액센트 색은 기본 버튼에만 쓴다. 링크는 기존 ContactSection과 같다.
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
      className="ct on-slate"
      aria-labelledby="contact-heading"
      data-nav-tone="dark"
    >
      <div className="ct-grid container">
        <RevealTitle id="contact-heading" className="ct-title">
          연락
        </RevealTitle>

        <div className="min-w-0">
          {ENV.EMAIL ? (
            <a href={`mailto:${ENV.EMAIL}`} className="ct-primary">
              이메일 보내기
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
                  >
                    {link.label}
                    <span className="sr-only">(새 창)</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
