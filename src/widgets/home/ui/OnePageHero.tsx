import { SocialIcon } from "@/shared/ui";
import { useResume } from "@/features/resume";
import { ENV } from "@/shared/env";
import {
  outlineButtonClass,
  primaryButtonClass,
  textLinkClass,
} from "./link-styles";

const socialLinks = [
  { type: "github", href: ENV.URL_GITHUB },
  { type: "linkedin", href: ENV.URL_LINKEDIN },
  { type: "blog", href: ENV.URL_BLOG },
] as const;

export function OnePageHero() {
  const { resumeUrl, hasResume } = useResume();
  const visibleSocials = socialLinks.filter((link) => Boolean(link.href));

  return (
    <section
      id="about"
      className="pt-24 pb-8 sm:pt-28 sm:pb-10"
      aria-labelledby="hero-heading"
    >
      <div className="container">
        <p className="text-subtle text-sm font-medium sm:text-base">
          Web Frontend Developer
        </p>
        <h1
          id="hero-heading"
          className="text-foreground mt-2 text-4xl leading-tight font-bold tracking-[-0.02em] text-balance sm:text-5xl"
        >
          김기현
          <span
            lang="en"
            className="text-subtle ml-3 align-middle text-lg font-medium tracking-normal sm:text-xl"
          >
            Kihyeon Kim
          </span>
        </h1>
        <p className="text-foreground/80 mt-4 max-w-prose text-base text-pretty sm:text-lg">
          롯데호텔 채널시스템과 케이뱅크 관리자 포털에서 프론트엔드 공통
          담당으로 아키텍처, 개발 환경, 공통 UI·모듈, 가이드와 교육을
          맡았습니다.
        </p>

        <div
          className="mt-6 flex flex-wrap items-center gap-3"
          role="group"
          aria-label="주요 링크"
        >
          {hasResume ? (
            <>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={primaryButtonClass}
              >
                이력서 보기
                <span className="sr-only">(새 창)</span>
              </a>
              <a href="#projects" className={outlineButtonClass}>
                프로젝트 보기
              </a>
            </>
          ) : (
            <a href="#projects" className={primaryButtonClass}>
              프로젝트 보기
            </a>
          )}
          {ENV.EMAIL ? (
            <a href={`mailto:${ENV.EMAIL}`} className={`${textLinkClass} px-2`}>
              이메일 보내기
            </a>
          ) : null}
        </div>

        {visibleSocials.length > 0 ? (
          <nav className="mt-3 -ml-3" aria-label="소셜 미디어 링크">
            <ul className="flex items-center gap-1">
              {visibleSocials.map((link) => (
                <li key={link.type}>
                  <SocialIcon type={link.type} href={link.href} />
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </section>
  );
}
