// Posts linked from the pillar and condition pages under "บทความที่เกี่ยวข้อง".
// Anchor text is each post's own H1 (fetched from Sanity), never new copy.
// Slugs with no published post are omitted at render time.

// Stroke posts, including the case review. Used on /stroke-rehab-at-home.
export const STROKE_RELATED_POSTS = [
  "stroke-warning-signs",
  "ischemic-vs-hemorrhagic-stroke",
  "stroke-after-discharge-guide",
  "bedbound-stroke-care-at-home",
  "stroke-case-review-1",
] as const;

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
