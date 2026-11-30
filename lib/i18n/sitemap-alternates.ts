import type { MetadataRoute } from "next";

import {
  englishPath,
  hasEnglishPage,
  hasHreflangPair,
  NOINDEX_EN_PATHS,
  thaiPathFrom,
} from "@/lib/i18n/paths";
import { SITE_URL } from "@/lib/site";

// English pages were added on this branch. Their lastmod is not the Thai page's date.
const EN_LAST_MODIFIED = "2026-11-30";

const NOINDEX_EN = new Set<string>(NOINDEX_EN_PATHS);

function absolute(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

function pathnameOf(url: string): string {
  try {
    const path = new URL(url).pathname;
    return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path || "/";
  } catch {
    return url.startsWith("/") ? url : "/";
  }
}

function isEnglishPathname(pathname: string): boolean {
  return pathname === "/en" || pathname.startsWith("/en/");
}

function languagesFor(thaiPath: string) {
  return {
    languages: {
      th: absolute(thaiPath),
      en: absolute(englishPath(thaiPath)),
      "x-default": absolute(thaiPath),
    },
  };
}

/**
 * Attach xhtml:link alternates to paired URLs, and append indexable /en URLs
 * with their own lastmod. Blog, privacy, terms, and noindex English pages are
 * left without an en alternate.
 */
export function withSitemapLanguages(
  entries: MetadataRoute.Sitemap,
): MetadataRoute.Sitemap {
  const linked: MetadataRoute.Sitemap = entries.map((entry) => {
    const path = thaiPathFrom(pathnameOf(entry.url));
    if (!hasHreflangPair(path) || isEnglishPathname(pathnameOf(entry.url))) return entry;
    return { ...entry, alternates: languagesFor(path) };
  });

  const english: MetadataRoute.Sitemap = linked.flatMap((entry) => {
    const pathname = pathnameOf(entry.url);
    if (isEnglishPathname(pathname)) return [];
    const path = thaiPathFrom(pathname);
    if (!hasEnglishPage(path) || NOINDEX_EN.has(path)) return [];
    const next: MetadataRoute.Sitemap[number] = {
      ...entry,
      url: absolute(englishPath(path)),
      lastModified: EN_LAST_MODIFIED,
    };
    if (hasHreflangPair(path)) next.alternates = languagesFor(path);
    return [next];
  });

  return [...linked, ...english];
}
