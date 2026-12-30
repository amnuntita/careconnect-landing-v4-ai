import { createHash } from "node:crypto";

// Next.js stores fetch tags in the `x-next-cache-tags` header, which only
// accepts Latin-1. A raw slug with a character above U+00FF makes that
// header throw and turns an unknown /blog/<slug> into HTTP 500.
// ASCII slugs keep the existing `post:<slug>` tag so webhook invalidation
// for published posts stays unchanged.
const MAX_TAG_LENGTH = 256;

export function postTag(slug: string): string {
  const raw = `post:${slug}`;
  if (/^[\x20-\x7e]*$/.test(slug) && raw.length <= MAX_TAG_LENGTH) {
    return raw;
  }

  const encoded = `post:${encodeURIComponent(slug)}`;
  if (encoded.length <= MAX_TAG_LENGTH) {
    return encoded;
  }

  return `post:${createHash("sha256").update(slug).digest("hex")}`;
}
