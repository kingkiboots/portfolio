import { getAssetPath } from "@/shared/lib/get-asset-path";
import { analyticsConfig } from "@/shared/lib/analytics/config";

// 연락 링크는 바로 위 연락 섹션(id="contact")에 있으므로 푸터에서 되풀이하지 않는다.
const quickLinks = [
  { label: "요약", href: "/#summary" },
  { label: "프로젝트", href: "/#projects" },
  { label: "기술", href: "/#skills" },
  { label: "타임라인", href: "/#timeline" },
];

/** 짧은 푸터: 이름과 한 문장, 바로가기, 저작권 표기 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="ft on-slate"
      aria-label="사이트 정보"
      data-nav-tone="dark"
    >
      <div className="container flex flex-col gap-6 py-10 *:min-w-0 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-lg font-bold tracking-[-0.02em]">김기현</p>
          <p className="mt-1 max-w-sm text-sm text-pretty">
            롯데호텔 채널시스템과 케이뱅크 관리자 포털의 프론트엔드 공통 개발을
            담당했습니다.
          </p>
          <p className="text-subtle mt-3 text-sm">
            <small>© {currentYear} Kihyeon Kim</small>
          </p>
          {/* 분석 도구를 쓸 때만 보인다. 도구 이름과 지역은 설정에서 가져와 교체하면 같이 바뀐다 */}
          {analyticsConfig.enabled ? (
            <p className="text-subtle mt-1 text-xs" data-testid="analytics-notice">
              <small>
                {`방문 통계는 익명 분석 도구 ${analyticsConfig.providerLabel}(${analyticsConfig.providerRegion} 서버)로 수집하며, 개인을 식별하는 정보는 수집하지 않습니다.`}
              </small>
            </p>
          ) : null}
        </div>

        <nav aria-label="바로가기">
          <ul className="flex flex-wrap gap-x-6">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={getAssetPath(link.href)}
                  className="ft-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-soft)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
