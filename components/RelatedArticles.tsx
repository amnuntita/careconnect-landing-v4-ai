import Link from "next/link";

import { getPublishedTitles } from "@/sanity/lib/posts";

// Additive "บทความที่เกี่ยวข้อง" block. Link text is the post's own H1.
// Renders nothing when none of the slugs are published, so it never 404s.
export async function RelatedArticles({ slugs }: { slugs: readonly string[] }) {
  if (!slugs.length) return null;
  const titles = await getPublishedTitles([...slugs]);
  const items = slugs.flatMap((slug) => {
    const title = titles.get(slug);
    return title ? [{ slug, title }] : [];
  });
  if (!items.length) return null;

  return (
    <section className="related-articles" aria-labelledby="related-articles-heading">
      <div className="wrap post-wrap">
        <h2 id="related-articles-heading" className="h2">
          บทความที่เกี่ยวข้อง
        </h2>
        <ul>
          {items.map((item) => (
            <li key={item.slug}>
              <Link href={`/blog/${item.slug}`}>{item.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
