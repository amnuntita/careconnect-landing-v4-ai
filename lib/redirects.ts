// Old Wix URL -> new URL. Checked by proxy.ts before any prefix fallback.
//
// Keys are paths as they appeared on the Wix site (Thai slugs may be written
// decoded; proxy.ts matches both the raw and decoded request path). Values
// are paths on this site.
//
// TODO: fill in the old Wix blog URLs, from the old Wix sitemap
// (the /sitemap.xml index links to its blog-posts sitemap) or Search Console → Pages / Links, each mapped
// to its matching /blog/<slug>. Unmapped /post/* URLs fall back to /blog,
// which Google treats as a soft 404, so every post with traffic or
// backlinks should have an exact entry here.
export const WIX_REDIRECTS: Record<string, string> = {
  "/home": "/",
  "/coming-soon-03": "/stroke-rehab-at-home",
  // Old reviews page. The live case-review post is the replacement.
  "/เสียงจากผู้ใช้จริง": "/blog/stroke-case-review-1",
  "/บริการ": "/stroke-rehab-at-home",
  "/service-page/psychiatry-consultation": "/",
  "/service-page/psychology-consultation": "/",

  // Renamed blog posts (same permanent 308 as the Wix entries).
  "/blog/golden-period": "/blog/stroke-after-discharge-guide",
  // Briefly live after launch; the replacement article is stroke-case-review-1.
  "/blog/stroke-case-review-0": "/blog/stroke-case-review-1",

  // Old Wix blog posts with a matching article. Checked before the /post/*
  // fallback to /blog. proxy.ts matches the decoded Thai path, the
  // percent-encoded path, and both with and without a trailing slash.
  "/post/เป็น-stroke-มานาน-ยังมีโอกาสหายหรือกลับมาเดินได้อีกครั้งมั้ย":
    "/blog/stroke-after-discharge-guide",
  "/post/แจกลิสต์อุปกรณ์ง่ายๆ-ที่ฝึกทำกายภาพที่บ้านได้ด้วยตัวเอง":
    "/blog/stroke-case-review-1",

  // Template (one line per old post):
  // "/post/<old-wix-slug>": "/blog/<new-sanity-slug>",
};

function addPathVariants(path: string, target: string, into: Record<string, string>) {
  const decoded = (() => {
    try {
      return decodeURIComponent(path);
    } catch {
      return path;
    }
  })();
  const encoded = encodeURI(decoded);
  for (const key of [path, decoded, encoded]) {
    into[key] = target;
    if (key.length > 1 && !key.endsWith("/")) into[`${key}/`] = target;
  }
}

// Lookup table with encoded / decoded / trailing-slash variants of every key.
export const WIX_REDIRECT_LOOKUP: Record<string, string> = (() => {
  const lookup: Record<string, string> = {};
  for (const [path, target] of Object.entries(WIX_REDIRECTS)) {
    addPathVariants(path, target, lookup);
  }
  return lookup;
})();

export function wixRedirectTarget(pathname: string, decoded: string): string | undefined {
  return (
    WIX_REDIRECT_LOOKUP[pathname] ??
    WIX_REDIRECT_LOOKUP[decoded] ??
    WIX_REDIRECTS[pathname] ??
    WIX_REDIRECTS[decoded]
  );
}
