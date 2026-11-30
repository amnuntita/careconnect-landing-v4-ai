import { TRUST } from "@/lib/homepage-content";
import { TRUST_EN } from "@/lib/i18n/en/home";
import type { Locale } from "@/lib/i18n/paths";
import { FAMILIES_SERVED, REVIEW_LINKS, YEARS_OF_OPERATION } from "@/lib/site";

import { FacebookIcon, GoogleIcon } from "./Icons";
import { ReviewSlideshow } from "./ReviewSlideshow";

// Small section under the hero: the families-served line from the draft's
// §2 trust strip, with prominent links to the public review pages.
export function ReviewStrip({ locale = "th" }: { locale?: Locale } = {}) {
  const en = locale === "en";
  const title = en
    ? TRUST_EN.families(FAMILIES_SERVED, YEARS_OF_OPERATION)
    : `ดูแลครอบครัวมาแล้วกว่า ${FAMILIES_SERVED} ครอบครัวในช่วง ${YEARS_OF_OPERATION} ปี`;
  // Guard against the draft and lib/site drifting apart (checked at build).
  if (!en && title !== TRUST.items[3][0]) {
    throw new Error(`ReviewStrip families line differs from the draft: ${title}`);
  }
  const links = [
    {
      href: REVIEW_LINKS.google,
      label: en ? TRUST_EN.reviewLinks[0] : TRUST.reviewLinks[0],
      short: en ? "Google reviews" : "รีวิว Google",
      Icon: GoogleIcon,
    },
    {
      href: REVIEW_LINKS.facebook,
      label: en ? TRUST_EN.reviewLinks[1] : TRUST.reviewLinks[1],
      short: en ? "Facebook reviews" : "รีวิว Facebook",
      Icon: FacebookIcon,
    },
  ].filter((l): l is typeof l & { href: string } => Boolean(l.href));

  return (
    <section className="review-strip" aria-label={en ? "Reviews from families" : "รีวิวจากครอบครัวที่ใช้บริการ"}>
      <div className="wrap">
        {/* Two unbreakable halves so narrow screens wrap at a word boundary. */}
        <p className="review-strip-title">
          {en ? (
            <>
              <span>More than {FAMILIES_SERVED} families</span>
              <span> cared for over {YEARS_OF_OPERATION} years</span>
            </>
          ) : (
            <>
              <span>ดูแลครอบครัวมาแล้ว</span>
              <span>{title.slice("ดูแลครอบครัวมาแล้ว".length)}</span>
            </>
          )}
        </p>
        <ReviewSlideshow />
        {links.length ? (
          <ul className="review-links">
            {links.map(({ href, label, short, Icon }) => (
              <li key={href}>
                <a
                  className="review-link"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                >
                  <Icon width={22} height={22} />
                  {/* Short label on phones so both buttons fit on one row. */}
                  <span className="review-link-full">{label}</span>
                  <span className="review-link-short" aria-hidden="true">
                    {short}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
