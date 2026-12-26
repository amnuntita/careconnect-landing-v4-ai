import { NextResponse, type NextRequest } from "next/server";

import { wixRedirectTarget } from "@/lib/redirects";
import { SITE_URL } from "@/lib/site";

// 308 = permanent. Search engines treat it the same as 301 (ranking signals
// pass to the target); unlike 301 it also preserves the request method.
const PERMANENT = 308;

const STROKE_HOST = "stroke.careconnectth.org";

// Exact paths on the old stroke subdomain. Checked before the www rules.
// Any other stroke. path (except /post/*, still pending a target) goes to the
// stroke service page, not the homepage. /blog stays the blog index.
const STROKE_EXACT: Record<string, string> = {
  "/": "/stroke-rehab-at-home",
  "/blog": "/blog",
  "/coming-soon-03": "/stroke-rehab-at-home",
  "/เสียงจากผู้ใช้จริง": "/blog/stroke-case-review-1",
  "/บริการ": "/stroke-rehab-at-home",
};

function stripTrailingSlash(path: string): string {
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

function hostnames(req: NextRequest): string[] {
  return [req.headers.get("x-forwarded-host"), req.headers.get("host"), req.nextUrl.host].flatMap(
    (value) => {
      if (!value) return [];
      return value.split(",").map((part) => part.trim().replace(/:\d+$/, "").toLowerCase());
    },
  );
}

export function proxy(req: NextRequest) {
  const pathname = stripTrailingSlash(req.nextUrl.pathname);

  // Handles Thai/encoded slugs. Crawlers do hit malformed escape sequences,
  // and decodeURIComponent throws on those — fall back to the raw pathname.
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    // keep the raw pathname
  }

  // Stroke subdomain: one hop onto the canonical www URL. A relative redirect
  // would stay on stroke. and loop. Mapped /post/* URLs go to the matching
  // article; any other /post/* still falls back to /blog.
  if (hostnames(req).includes(STROKE_HOST)) {
    const target = STROKE_EXACT[pathname] ?? STROKE_EXACT[decoded];
    if (target) return NextResponse.redirect(new URL(target, SITE_URL), PERMANENT);
    const postTarget = wixRedirectTarget(pathname, decoded);
    if (postTarget) return NextResponse.redirect(new URL(postTarget, SITE_URL), PERMANENT);
    if (pathname.startsWith("/post/") || decoded.startsWith("/post/")) {
      return NextResponse.redirect(new URL("/blog", SITE_URL), PERMANENT);
    }
    return NextResponse.redirect(new URL("/stroke-rehab-at-home", SITE_URL), PERMANENT);
  }

  // 1. Exact old -> new mappings (raw, decoded, encoded, trailing slash).
  // Checked before the generic unmatched-/post/* -> /blog fallback.
  const target = wixRedirectTarget(pathname, decoded);
  if (target) {
    return NextResponse.redirect(new URL(target, req.url), PERMANENT);
  }

  // 2. Unmapped old Wix blog post -> blog index (soft-404 risk: map it above)
  if (decoded.startsWith("/post/")) {
    return NextResponse.redirect(new URL("/blog", req.url), PERMANENT);
  }

  // 3. Unmapped old Wix service page -> homepage (NOT /blog)
  if (decoded.startsWith("/service-page/")) {
    return NextResponse.redirect(new URL("/", req.url), PERMANENT);
  }

  return NextResponse.next();
}

export const config = {
  // Skip static assets, API routes, and files with extensions
  matcher: ["/((?!_next/|api/|images/|.*\\..*).*)"],
};
