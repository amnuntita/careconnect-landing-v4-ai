// Public locale paths. Thai stays unprefixed. English lives under /en.
// This file is imported by client components, so it must not touch env or Sanity.

export type Locale = "th" | "en";

/** Thai paths that have an English page. Blog, privacy and terms do not. */
export const TRANSLATED_PATHS = [
  "/",
  "/about",
  "/pricing",
  "/service-area",
  "/service-area/bangkok",
  "/service-area/nonthaburi",
  "/stroke-rehab-at-home",
  "/bedbound-rehab-at-home",
  "/post-surgery-rehab-at-home",
  "/parkinsons-rehab-at-home",
  "/cognitive-rehab-at-home",
  "/swallowing-therapy-at-home",
] as const;

const TRANSLATED = new Set<string>(TRANSLATED_PATHS);

export function hasEnglishPage(thaiPath: string): boolean {
  return TRANSLATED.has(thaiPath);
}

export function englishPath(thaiPath: string): string {
  return thaiPath === "/" ? "/en" : `/en${thaiPath}`;
}

/** Strip an /en prefix back to the Thai path. Other paths are returned as-is. */
export function thaiPathFrom(path: string): string {
  if (path === "/en") return "/";
  if (path.startsWith("/en/")) return path.slice(3);
  return path;
}

export function isEnglishPath(path: string): boolean {
  return path === "/en" || path.startsWith("/en/");
}

/**
 * Where the TH and EN switcher should point.
 * A page with no English counterpart sends EN to the English homepage.
 */
export function switcherHrefs(pathname: string): { th: string; en: string } {
  const path = pathname || "/";
  const thai = isEnglishPath(path) ? thaiPathFrom(path) : path;
  return {
    th: thai,
    en: hasEnglishPage(thai) ? englishPath(thai) : "/en",
  };
}

type Alternates = {
  canonical: string;
  languages?: Record<string, string>;
};

/** Self-referencing canonical, plus th / en / x-default when an English page exists. */
export function pageAlternates(thaiPath: string, locale: Locale): Alternates {
  const canonical = locale === "en" ? englishPath(thaiPath) : thaiPath;
  if (!hasEnglishPage(thaiPath)) return { canonical };
  return {
    canonical,
    languages: {
      th: thaiPath,
      en: englishPath(thaiPath),
      "x-default": thaiPath,
    },
  };
}
