import Link from "next/link";
import { CommonImage } from "@/shared/ui/CommonImage";
import { getCompanySummaryCards } from "../model/company-summary";
import { compactLinkClass } from "./link-styles";

/**
 * 회사 프로젝트 요약 카드. 히어로 바로 다음에 놓아, 첫 화면 다음 스크롤에서
 * 회사·기간·역할·결과를 바로 읽을 수 있게 한다. 정적 카드라 모션이 없다.
 */
export function CompanySummarySection() {
  const cards = getCompanySummaryCards();
  if (cards.length === 0) return null;

  return (
    <section
      id="company-projects"
      className="cs"
      aria-labelledby="company-projects-heading"
    >
      <div className="cs-inner">
        <h2 id="company-projects-heading" className="cs-heading">
          회사 프로젝트
        </h2>
        <ul className="cs-grid">
          {cards.map((card) => (
            <li key={card.slug} className="cs-card">
              <div className="cs-thumb" aria-hidden={card.image ? undefined : true}>
                {card.image ? (
                  <CommonImage
                    src={card.image}
                    alt={`${card.title} 화면`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="cs-thumb-name">{card.company}</span>
                )}
              </div>
              <div className="cs-body">
                <p className="cs-company">{card.company}</p>
                <h3 className="cs-title">{card.title}</h3>
                <dl className="cs-meta">
                  <div>
                    <dt>기간</dt>
                    <dd>{card.period}</dd>
                  </div>
                  {card.roleParts.length > 0 ? (
                    <div>
                      <dt>역할</dt>
                      <dd>{card.roleParts.join(" · ")}</dd>
                    </div>
                  ) : null}
                </dl>
                <ul className="cs-results">
                  {card.resultLines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <Link href={card.href} className={`${compactLinkClass} cs-link`}>
                  {card.linkLabel}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
