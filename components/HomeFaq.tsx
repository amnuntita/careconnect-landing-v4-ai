import Link from "next/link";

import { FAQ_SECTION, fillPrices, HOME_FAQS } from "@/lib/homepage-content";
import { FAQ_SECTION_EN, HOME_FAQS_EN } from "@/lib/i18n/en/home";
import type { Locale } from "@/lib/i18n/paths";

// Render an answer paragraph, linking `link.text` where it occurs.
function answer(text: string, link?: { text: string; href: string }) {
  const i = link ? text.lastIndexOf(link.text) : -1;
  if (!link || i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <Link href={link.href}>{link.text}</Link>
      {text.slice(i + link.text.length)}
    </>
  );
}

// §9 FAQ. Native <details>: collapsed, but every answer is in the server
// HTML. The FAQPage JSON-LD (SiteJsonLd) is built from the same HOME_FAQS.
export function HomeFaq({ locale = "th" }: { locale?: Locale } = {}) {
  const heading = locale === "en" ? FAQ_SECTION_EN.heading : FAQ_SECTION.heading;
  const faqs = locale === "en" ? HOME_FAQS_EN : HOME_FAQS;
  return (
    <section id="faq">
      {/* Full-width wrap like the other sections, so the heading lines up with
          them; the list itself is capped in CSS (#faq .faq-list). */}
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2">{heading}</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.q} className="faq-item">
              <summary>
                <h3>{faq.q}</h3>
              </summary>
              <div className="faq-answer">
                {faq.a.map((para) => (
                  <p key={para}>{answer(fillPrices(para), faq.link)}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
