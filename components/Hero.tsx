import { fillPrices, HERO, HERO_OFFER, HERO_POINTS } from "@/lib/homepage-content";
import { DEPOSIT, formatPrice } from "@/lib/packages";
import { HERO_EN } from "@/lib/i18n/en/home";
import type { Locale } from "@/lib/i18n/paths";
import { LINE_URL } from "@/lib/site";

import { ArrowIcon, CheckIcon, LineIcon } from "./Icons";
import { HeroSlideshow } from "./HeroSlideshow";

// §1 of the BOFU homepage draft. The only <h1> on the homepage.
export function Hero({ locale = "th" }: { locale?: Locale } = {}) {
  const en = locale === "en";
  const points = en ? HERO_EN.points : HERO_POINTS;
  const area = en ? HERO_EN.body[0] : fillPrices(HERO.body[2]);
  const offer = en ? HERO_EN.body[1] : HERO_OFFER.line;
  return (
    <section className="hero" id="top">
      <div className="wrap hero-split">
        <div className="hero-copy">
          <h1 className="h1">{en ? HERO_EN.h1 : fillPrices(HERO.h1)}</h1>

          <ul className="hero-points">
            {points.map((point) => (
              <li key={point}>
                <span className="hero-point-icon" aria-hidden="true">
                  <CheckIcon />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <p className="hero-area">{area}</p>

          <p className="hero-offer-line">{offer}</p>

          {/* The sticky CTA bar stays hidden while these buttons are on screen. */}
          <div className="hero-cta-row" data-sticky-hide>
            <a className="btn" href="#form">
              {en ? HERO_EN.ctaPrimary : HERO.ctaPrimary}
              <span className="btn-price">
                {en ? `${formatPrice(DEPOSIT)} THB` : fillPrices(HERO_OFFER.ctaPrice)}
              </span>
              <ArrowIcon />
            </a>
            <a className="btn ghost" href={LINE_URL}>
              <LineIcon />
              {en ? HERO_EN.ctaLine : HERO.ctaLine}
            </a>
          </div>
        </div>

        {/* Real CareConnect home visits, published with written consent, so no
            sample-photo caption (that applies to the stock OG image only). */}
        <div className="hero-art">
          <HeroSlideshow />
        </div>
      </div>
    </section>
  );
}
