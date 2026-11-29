import { useResume } from "@/features/resume";
import { ENV } from "@/shared/env";
import { outlineButtonClass, primaryButtonClass } from "./link-styles";

interface ContactLink {
  key: string;
  label: string;
  href: string;
  external: boolean;
}

export function ContactSection() {
  const { resumeUrl, hasResume } = useResume();

  const links: ContactLink[] = [
    ENV.EMAIL
      ? {
          key: "email",
          label: "이메일 보내기",
          href: `mailto:${ENV.EMAIL}`,
          external: false,
        }
      : null,
    ENV.URL_GITHUB
      ? { key: "github", label: "GitHub", href: ENV.URL_GITHUB, external: true }
      : null,
    ENV.URL_LINKEDIN
      ? {
          key: "linkedin",
          label: "LinkedIn",
          href: ENV.URL_LINKEDIN,
          external: true,
        }
      : null,
    ENV.URL_BLOG
      ? { key: "blog", label: "블로그", href: ENV.URL_BLOG, external: true }
      : null,
    hasResume
      ? { key: "resume", label: "이력서 보기", href: resumeUrl, external: true }
      : null,
  ].filter((link): link is ContactLink => link !== null);

  // 채움 Primary 버튼은 하나만(index 0): 이메일 우선, 없으면 다음 링크

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <h2
        id="contact-heading"
        className="text-foreground text-2xl font-bold tracking-[-0.02em] text-balance"
      >
        연락
      </h2>
      <p className="text-subtle mt-3 max-w-prose text-sm text-pretty">
        이메일, GitHub, LinkedIn, 블로그로 연락하실 수 있습니다.
      </p>
      {links.length > 0 ? (
        <ul className="mt-5 flex flex-wrap gap-2">
          {links.map((link, index) => (
            <li key={link.key} className={index === 0 ? "w-full" : undefined}>
              <a
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={
                  index === 0
                    ? `${primaryButtonClass} w-full sm:w-auto`
                    : outlineButtonClass
                }
              >
                {link.label}
                {link.external ? (
                  <span className="sr-only">(새 창)</span>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
