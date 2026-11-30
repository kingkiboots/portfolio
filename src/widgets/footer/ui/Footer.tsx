import { ENV } from "@/shared/env";
import { getAssetPath } from "@/shared/lib/get-asset-path";

// 연락 섹션(id="contact")은 메인 원페이지의 ContactSection이 담당한다(중복 id 방지).
const quickLinks = [
  { label: "요약", href: "/#summary" },
  { label: "프로젝트", href: "/#projects" },
  { label: "기술", href: "/#skills" },
  { label: "타임라인", href: "/#timeline" },
  { label: "연락", href: "/#contact" },
];

const contactLinks = [
  { label: "이메일", href: ENV.EMAIL ? `mailto:${ENV.EMAIL}` : "", external: false },
  { label: "GitHub", href: ENV.URL_GITHUB, external: true },
  { label: "LinkedIn", href: ENV.URL_LINKEDIN, external: true },
  { label: "블로그", href: ENV.URL_BLOG, external: true },
].filter((link) => Boolean(link.href));

const linkFocus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-soft)]";

/** 다열 푸터 + 바닥의 거대 이름 워터마크. 어두운 면이라 색을 토큰이 아닌 on-slate 범위로 고정한다. */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="ft on-slate" aria-label="사이트 정보">
      <div className="container grid grid-cols-1 gap-10 pt-16 *:min-w-0 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <p className="text-xl font-bold tracking-[-0.02em]">김기현</p>
          <p className="mt-3 max-w-sm text-base text-pretty">
            롯데호텔 채널시스템과 케이뱅크 관리자 포털의 프론트엔드 공통 개발을
            담당했습니다.
          </p>
        </div>

        <nav aria-label="바로가기">
          <h2 className="text-subtle text-sm font-semibold">바로가기</h2>
          <ul className="mt-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={getAssetPath(link.href)}
                  className={`ft-link ${linkFocus}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {contactLinks.length > 0 ? (
          <nav aria-label="연락 링크">
            <h2 className="text-subtle text-sm font-semibold">연락</h2>
            <ul className="mt-2">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={`ft-link ${linkFocus}`}
                  >
                    {link.label}
                    {link.external ? (
                      <span className="sr-only">(새 창)</span>
                    ) : null}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>

      <p className="text-subtle container mt-10 text-sm">
        <small>© {currentYear} Kihyeon Kim</small>
      </p>

      <p className="ft-giant giant-type" aria-hidden="true">
        Kihyeon Kim
      </p>
    </footer>
  );
}
