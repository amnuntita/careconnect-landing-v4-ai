import type { MetadataRoute } from "next";

import { englishPath, hasEnglishPage, hasHreflangPair, thaiPathFrom } from "@/lib/i18n/paths";
import { SITE_URL } from "@/lib/site";

function absolute(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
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
 * Attach xhtml:link alternates to every translated URL, and append the /en
 * URLs. Blog posts, /privacy and /terms are left unchanged (no en hreflang).
 * English entries copy lastModified / priority from their Thai source.
 */
export function withSitemapLanguages(
  entries: MetadataRoute.Sitemap,
): MetadataRoute.Sitemap {
  const linked: MetadataRoute.Sitemap = entries.map((entry) => {
    const path = thaiPathFrom(entry.url.replace(SITE_URL, "") || "/");
    if (!hasHreflangPair(path)) return entry;
    return { ...entry, alternates: languagesFor(path) };
  });

  const english: MetadataRoute.Sitemap = linked.flatMap((entry) => {
    const path = thaiPathFrom(entry.url.replace(SITE_URL, "") || "/");
    if (!hasEnglishPage(path)) return [];
    // Only expand the Thai URL, not an entry that is already /en.
    if (entry.url.includes("/en")) return [];
    const enUrl = absolute(englishPath(path));
    if (!hasHreflangPair(path)) {
      return [{ ...entry, url: enUrl }];
    }
    return [{ ...entry, url: enUrl, alternates: languagesFor(path) }];
  });

  return [...linked, ...english];
}
