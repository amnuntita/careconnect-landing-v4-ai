import { CLOSING, fillPrices } from "@/lib/homepage-content";
import { CLOSING_EN } from "@/lib/i18n/en/home";
import type { Locale } from "@/lib/i18n/paths";
import { LINE_URL } from "@/lib/site";

import { ArrowIcon, LineIcon } from "./Icons";

// §11 closing copy, directly above the lead form (#form).
export function Closing({ locale = "th" }: { locale?: Locale } = {}) {
  const closing = locale === "en" ? CLOSING_EN : CLOSING;
  return (
    <section id="start" className="closing-section">
      <div className="wrap">
        <h2 className="h2">{closing.heading}</h2>
        <p className="lede" style={{ marginTop: 14 }}>
          {fillPrices(closing.body)}
        </p>
        <div className="hero-cta-row" style={{ marginTop: 20 }}>
          <a className="btn" href="#form">
            {closing.ctaForm} <ArrowIcon />
          </a>
          {/* Ghost style: white on LINE green (#06C755) is only 2.25:1. */}
          <a className="btn ghost" href={LINE_URL}>
            <LineIcon />
            {closing.ctaLine}
          </a>
        </div>
      </div>
    </section>
  );
}
