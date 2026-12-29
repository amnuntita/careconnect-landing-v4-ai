import Link from "next/link";

import { BANGKOK_PAGE, NONTHABURI_PAGE } from "@/lib/service-areas";
import { TOOL_META, TOOL_PATH } from "@/lib/stroke-home-readiness";
import { sanityFetch } from "@/sanity/lib/fetch";
import { POSTS_QUERY } from "@/sanity/lib/queries";

type LinkPost = { slug: string; title: string };

// Crawlable links from the home page to the two area pages, every
// published post, and the stroke home-readiness checklist. Anchor text is
// the destination's existing H1 / post title. Rendered only on the home
// page: the shared footer also appears on the lawyer-approved pages, which
// cannot gain new strings.
export async function HomeDeepLinks() {
  let posts: LinkPost[] = [];
  try {
    posts = await sanityFetch<LinkPost[]>({
      query: POSTS_QUERY,
      tags: ["post"],
    });
  } catch {
    posts = [];
  }

  return (
    <section className="home-deep-links">
      <div className="wrap">
        <h2 className="h3">พื้นที่ให้บริการ</h2>
        <ul>
          <li>
            <Link href={BANGKOK_PAGE.path}>{BANGKOK_PAGE.h1}</Link>
          </li>
          <li>
            <Link href={NONTHABURI_PAGE.path}>{NONTHABURI_PAGE.h1}</Link>
          </li>
        </ul>
        {posts.length ? (
          <>
            <h2 className="h3">บทความ</h2>
            <ul>
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </li>
              ))}
            </ul>
          </>
        ) : null}
        <ul>
          <li>
            <Link href={TOOL_PATH}>{TOOL_META.h1}</Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
