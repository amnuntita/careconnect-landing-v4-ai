import { BANGKOK_PAGE, NONTHABURI_PAGE } from "@/lib/service-areas";
import {
  ELDERLY_PAGE,
  PARKINSONS_PAGE,
  POST_SURGERY_PAGE,
} from "@/lib/service-pages";
import { TOOL_META, TOOL_PATH } from "@/lib/stroke-home-readiness";

// Posts linked from the pillar and condition pages under "บทความที่เกี่ยวข้อง".
// Anchor text is each post's own H1 (fetched from Sanity), never new copy.
// Slugs with no published post are omitted at render time.

// Extra related destinations. Link text is the target H1, or a published
// post title fetched at render time. Existing related-article lists stay
// unchanged; these items are appended beside them.
export type RelatedLink = {
  href: string;
  // Used when the destination is not a Sanity post.
  label?: string;
  // When set, the link is omitted unless that post is published, and the
  // post title becomes the anchor text.
  blogSlug?: string;
};

// Stroke posts, including the case review. Used on /stroke-rehab-at-home.
// Kept first so existing related-article links stay in the same order.
export const STROKE_RELATED_POSTS = [
  "stroke-warning-signs",
  "ischemic-vs-hemorrhagic-stroke",
  "stroke-after-discharge-guide",
  "bedbound-stroke-care-at-home",
  "stroke-case-review-1",
] as const;

// A published post is treated as stroke-related when its slug contains
// "stroke". That matches the current catalogue and the upcoming slugs
// (stroke-walking-training-at-home, stroke-daily-living-ot-at-home,
// stroke-recovery-timeline) without pulling in general physio posts.
export function isStrokePostSlug(slug: string): boolean {
  return slug.toLowerCase().includes("stroke");
}

// Curated stroke links first, then any other published stroke posts
// (newest first). Unpublished slugs never appear here because the caller
// passes only slugs that Sanity returned as published.
export function withPublishedStrokePosts(
  publishedSlugsNewestFirst: readonly string[],
): string[] {
  const pinned = new Set<string>(STROKE_RELATED_POSTS);
  const extras = publishedSlugsNewestFirst.filter(
    (slug) => isStrokePostSlug(slug) && !pinned.has(slug),
  );
  return [...STROKE_RELATED_POSTS, ...extras];
}

// Condition page → published posts whose topic matches that page.
// post-surgery and cognitive have no condition-specific post; they link the
// buyer's guide. parkinsons links the elderly home-physiotherapy post.
// swallowing links the stroke-symptom and elderly posts: the page's own title
// already names Stroke and elderly.
export const CONDITION_RELATED_POSTS: Record<string, readonly string[]> = {
  "/bedbound-rehab-at-home": ["bedbound-stroke-care-at-home"],
  "/elderly-rehab-at-home": ["home-physiotherapy-elderly"],
  "/post-surgery-rehab-at-home": ["how-to-choose-home-physiotherapy"],
  "/parkinsons-rehab-at-home": ["home-physiotherapy-elderly"],
  "/cognitive-rehab-at-home": ["how-to-choose-home-physiotherapy"],
  "/swallowing-therapy-at-home": ["stroke-warning-signs", "home-physiotherapy-elderly"],
};

// Service, tool, and area pages linked from the related-links area.
// Labels reuse each destination's existing H1.
export const PAGE_RELATED_LINKS: Record<string, readonly RelatedLink[]> = {
  "/parkinsons-rehab-at-home": [
    { href: ELDERLY_PAGE.path, label: ELDERLY_PAGE.h1 },
  ],
  "/post-surgery-rehab-at-home": [
    { href: ELDERLY_PAGE.path, label: ELDERLY_PAGE.h1 },
  ],
  "/stroke-rehab-at-home": [
    { href: BANGKOK_PAGE.path, label: BANGKOK_PAGE.h1 },
    { href: NONTHABURI_PAGE.path, label: NONTHABURI_PAGE.h1 },
  ],
  "/elderly-rehab-at-home": [
    { href: PARKINSONS_PAGE.path, label: PARKINSONS_PAGE.h1 },
    { href: POST_SURGERY_PAGE.path, label: POST_SURGERY_PAGE.h1 },
  ],
  [TOOL_PATH]: [
    {
      href: "/blog/stroke-after-discharge-guide",
      blogSlug: "stroke-after-discharge-guide",
    },
    {
      href: "/blog/stroke-family-exercises-at-home",
      blogSlug: "stroke-family-exercises-at-home",
    },
  ],
};

// Related links rendered by the blog template after the article body.
// Kept out of Sanity so the frozen post text stays unchanged.
export const BLOG_RELATED_LINKS: Record<string, readonly RelatedLink[]> = {
  "stroke-family-exercises-at-home": [
    { href: TOOL_PATH, label: TOOL_META.h1 },
    {
      href: "/blog/stroke-arm-hand-recovery",
      blogSlug: "stroke-arm-hand-recovery",
    },
    { href: ELDERLY_PAGE.path, label: ELDERLY_PAGE.h1 },
  ],
  "stroke-arm-hand-recovery": [
    {
      href: "/blog/stroke-family-exercises-at-home",
      blogSlug: "stroke-family-exercises-at-home",
    },
    { href: TOOL_PATH, label: TOOL_META.h1 },
  ],
  "home-physiotherapy-what-to-expect": [
    { href: ELDERLY_PAGE.path, label: ELDERLY_PAGE.h1 },
  ],
};
