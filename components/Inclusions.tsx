import Link from "next/link";
import type { ComponentType, SVGProps } from "react";

import { fillPrices, INCLUSIONS } from "@/lib/homepage-content";
import { INCLUSIONS_EN } from "@/lib/i18n/en/home";
import type { Locale } from "@/lib/i18n/paths";

import {
  ActivityIcon,
  ArrowIcon,
  StethoscopeIcon,
  UsersIcon,
  WalkerIcon,
  WalletIcon,
} from "./Icons";

// One icon per inclusion group, in the draft's order.
const GROUP_ICONS: ComponentType<SVGProps<SVGSVGElement>>[] = [
  StethoscopeIcon, // จากแพทย์เวชศาสตร์ฟื้นฟู
  WalkerIcon, // จากนักกายภาพบำบัดหรือนักกิจกรรมบำบัด
  ActivityIcon, // อุปกรณ์ทางการแพทย์ที่นำไปที่บ้าน
  UsersIcon, // สำหรับครอบครัว
  WalletIcon, // ความยืดหยุ่น
];

// The five "what's included" groups. Shared by homepage §6 and /pricing, so
// the copy exists once (INCLUSIONS in lib/homepage-content.ts).
export function InclusionGroups({ locale = "th" }: { locale?: Locale } = {}) {
  const groups = locale === "en" ? INCLUSIONS_EN.groups : INCLUSIONS.groups;
  return (
    <ul className="inclusion-grid">
      {groups.map((g, i) => {
        const Icon = GROUP_ICONS[i];
        return (
          <li className="inclusion-card" key={g.title}>
            <span className="inclusion-icon" aria-hidden="true">
              <Icon />
            </span>
            <h3 className="inclusion-title">{g.title}</h3>
            <ul className="inclusion-list">
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}

// §6. The inclusion cards are the prominent element; the price is a normal
// sentence read from lib/packages.ts (via fillPrices), not a headline number,
// and there is no per-session price.
export function Inclusions({
  locale = "th",
  variant = "full",
}: {
  locale?: Locale;
  variant?: "full" | "live";
} = {}) {
  if (locale === "en" && variant === "live") {
    return (
      <section id="pricing" className="cream">
        <div className="wrap">
          <h2 className="h2">Course details and fees</h2>
          <h3 className="h3">What the programme includes</h3>
          <ul>
            <li>A rehabilitation doctor plans, reviews and assesses through the programme</li>
            <li>A physiotherapist visits the home 10 times, 60 minutes each</li>
            <li>Medical equipment used during training, at no extra charge</li>
            <li>A programme to continue at home, and the family is shown how to help</li>
            <li>Payment can be split, you can change physiotherapist, and unused sessions are not forfeited</li>
          </ul>
          <h3 className="h3">Fees</h3>
          <p>First visit: the physician&apos;s assessment plus training at home. No commitment to buy a programme. 1,500 THB.</p>
          <p>If you continue: 9 more sessions, which can be split into 3 payments of 4,800 THB. 14,400 THB.</p>
          <p>The full programme, 10 sessions: 15,900 THB.</p>
          <p>Travel and equipment are included. There is no other charge.</p>
          <p>
            <Link href="/en/pricing">See the fees</Link>, payment and refunds.
          </p>
        </div>
      </section>
    );
  }
  const s = locale === "en" ? INCLUSIONS_EN : INCLUSIONS;
  return (
    <section id="pricing" className="cream">
      <div className="wrap">
        <div className="section-head">
          <div>
            <h2 className="h2">{s.heading}</h2>
            <p className="lede" style={{ marginTop: 14 }}>
              {s.intro}
            </p>
          </div>
        </div>

        <InclusionGroups locale={locale} />

        <p className="inclusion-callout">{s.callout}</p>

        <div className="price-block">
          <p className="price-line">{fillPrices(s.price)}</p>
          <p className="price-link">
            <Link href={s.pricingLink.href}>{s.pricingLink.text}</Link>
            {s.pricingLink.rest}
          </p>
          <p className="price-note">{s.priceNote}</p>

          <h3 className="h3 first-step-heading">{s.firstStepHeading}</h3>
          <div className="first-step">
            <p>{fillPrices(s.firstStepIntro)}</p>
            <ul>
              {s.firstStepItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>{fillPrices(s.balance)}</p>
          </div>

          <div className="hero-cta-row">
            <a className="btn" href="#form">
              {s.cta} <ArrowIcon />
            </a>
          </div>

          <div className="coverage-note">
            <h3 className="coverage-heading">{s.coverageHeading}</h3>
            <p>{s.coverage}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
