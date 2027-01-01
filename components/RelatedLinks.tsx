import Link from "next/link";

import type { RelatedLink } from "@/lib/related-posts";
import { getPublishedTitles } from "@/sanity/lib/posts";

// Additive related-links list. Anchor text is the destination H1 or the
// published post title. Unpublished posts are omitted so the page never 404s.
export async function RelatedLinks({
  items,
  heading = false,
}: {
  items: readonly RelatedLink[];
  // Visible heading reuses the existing related-articles label. Lawyer-approved
  // pages pass false and only append link items.
  heading?: boolean;
}) {
  if (!items.length) return null;

  const blogSlugs = items.flatMap((item) => (item.blogSlug ? [item.blogSlug] : []));
  const titles = await getPublishedTitles(blogSlugs);
  const resolved = items.flatMap((item) => {
    if (item.blogSlug) {
      const title = titles.get(item.blogSlug);
      return title ? [{ href: item.href, label: title }] : [];
    }
    return item.label ? [{ href: item.href, label: item.label }] : [];
  });
  if (!resolved.length) return null;

  const list = (
    <ul>
      {resolved.map((item) => (
        <li key={item.href}>
          <Link href={item.href}>{item.label}</Link>
        </li>
      ))}
    </ul>
  );

  if (heading) {
    return (
      <section className="related-articles" aria-labelledby="related-links-heading">
        <div className="wrap post-wrap">
          <h2 id="related-links-heading" className="h2">
            บทความที่เกี่ยวข้อง
          </h2>
          {list}
        </div>
      </section>
    );
  }

  return (
    <nav className="related-articles" aria-label={resolved[0].label}>
      <div className="wrap post-wrap">{list}</div>
    </nav>
  );
}
