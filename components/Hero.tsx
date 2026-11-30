import { fillPrices, HERO } from "@/lib/homepage-content";
import { HERO_EN } from "@/lib/i18n/en/home";
import type { Locale } from "@/lib/i18n/paths";
import { LINE_URL } from "@/lib/site";

import { ArrowIcon, LineIcon } from "./Icons";
import { HeroSlideshow } from "./HeroSlideshow";

// §1 of the BOFU homepage draft. The only <h1> on the homepage.
export function Hero({ locale = "th" }: { locale?: Locale } = {}) {
  const hero = locale === "en" ? HERO_EN : HERO;
  const [lede, offer, area] = hero.body.map(fillPrices);
  const points = locale === "en" ? HERO_EN.points : null;
  return (
    <section className="hero" id="top">
      <div className="wrap hero-split">
        <div className="hero-copy">
          <h1 className="h1">{fillPrices(hero.h1)}</h1>

          {points ? (
            <>
              <ul className="hero-points">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="hero-area">{lede}</p>
              <p className="hero-offer-line">{offer}</p>
            </>
          ) : (
            <>
              <p className="lede">{lede}</p>
              <p className="hero-subhead">{offer}</p>
              <p className="hero-area">{area}</p>
            </>
          )}

          {/* The sticky CTA bar stays hidden while these buttons are on screen. */}
          <div className="hero-cta-row" data-sticky-hide>
            <a className="btn" href="#form">
              {hero.ctaPrimary} <ArrowIcon />
            </a>
            <a className="btn ghost" href={LINE_URL}>
              <LineIcon />
              {hero.ctaLine}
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
