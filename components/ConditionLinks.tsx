import Link from "next/link";

import { CONDITION_LINKS } from "@/lib/homepage-content";
import { CONDITION_LINKS_EN } from "@/lib/i18n/en/home";
import type { Locale } from "@/lib/i18n/paths";
import { getPublishedSlugs } from "@/sanity/lib/posts";

const BLOG_PREFIX = "/blog/";

// §7 compact row of condition links. A /blog/ destination is linked only if
// that post is published in Sanity; items without a page (e.g. swallowing)
// are plain text. Never renders a link to a missing post.
export async function ConditionLinks({ locale = "th" }: { locale?: Locale } = {}) {
  const links = locale === "en" ? CONDITION_LINKS_EN : CONDITION_LINKS;
  const blogSlugs = links.items
    .map((i) => i.href)
    .filter((h): h is string => Boolean(h?.startsWith(BLOG_PREFIX)))
    .map((h) => h.slice(BLOG_PREFIX.length));
  const published = await getPublishedSlugs(blogSlugs);

  return (
    <section id="conditions" className="conditions-row-section">
      <div className="wrap">
        <h2 className="h3 conditions-row-heading">{links.heading}</h2>
        <ul className="conditions-row">
          {links.items.map(({ label, href }) => {
            const live =
              href &&
              (!href.startsWith(BLOG_PREFIX) ||
                published.has(href.slice(BLOG_PREFIX.length)));
            return (
              <li key={label}>
                {live ? (
                  <Link href={href} className="condition-chip condition-chip--link">
                    {label}
                  </Link>
                ) : (
                  <span className="condition-chip">{label}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
