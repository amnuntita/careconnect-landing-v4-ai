// Posts linked from the pillar and condition pages under "บทความที่เกี่ยวข้อง".
// Anchor text is each post's own H1 (fetched from Sanity), never new copy.
// Slugs with no published post are omitted at render time.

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
