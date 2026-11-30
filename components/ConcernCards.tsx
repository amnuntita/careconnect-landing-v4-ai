import { CONCERNS, fillPrices } from "@/lib/homepage-content";
import { CONCERNS_EN } from "@/lib/i18n/en/home";
import type { Locale } from "@/lib/i18n/paths";

// §3: the six questions families ask, each answered. Plain server-rendered
// text so search engines and AI crawlers read every answer.
export function ConcernCards({ locale = "th" }: { locale?: Locale } = {}) {
  const concerns = locale === "en" ? CONCERNS_EN : CONCERNS;
  return (
    <section id="concerns" className="cream">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2">{concerns.heading}</h2>
        </div>
        <ul className="concern-grid">
          {concerns.cards.map((card) => (
            <li className="concern-card" key={card.q}>
              <h3 className="concern-q">{card.q}</h3>
              {card.a.map((para) => (
                <p key={para}>{fillPrices(para)}</p>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
