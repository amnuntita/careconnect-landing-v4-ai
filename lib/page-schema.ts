import type { Metadata } from "next";

import { faqAnswerText, fillTokens, type ContentPage, type Faq } from "@/lib/content-blocks";
import { EN_OG_ALT } from "@/lib/i18n/en/ui";
import { pageAlternates, thaiPathFrom, type Locale } from "@/lib/i18n/paths";
import {
  ORGANIZATION_ID,
  PROVINCES_SERVED,
  SAMPLE_PHOTO_CAPTION,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
} from "@/lib/site";

// Metadata and JSON-LD for the draft-generated content pages.

export const pageUrl = (page: ContentPage) => `${SITE_URL}${page.path}`;

// The site-wide OG image (app/opengraph-image.jpg). A page that sets its own
// `openGraph` replaces the file-based image, so pages must list it again.
// Alt text matches app/opengraph-image.alt.txt (stock photo: caption required).
export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 3750,
  height: 1969,
  alt: `CareConnect บริการกายภาพบำบัดที่บ้าน โดยแพทย์และนักกายภาพบำบัดวิชาชีพ — ${SAMPLE_PHOTO_CAPTION}`,
};

export function ogImage(locale: Locale = "th") {
  if (locale === "th") return DEFAULT_OG_IMAGE;
  return { ...DEFAULT_OG_IMAGE, alt: EN_OG_ALT };
}

// Full metadata (Next merges metadata shallowly, so openGraph and twitter must
// be complete here). Pages with an unresolved placeholder are noindex.
export function contentPageMetadata(
  page: ContentPage,
  {
    forceNoindex = false,
    locale = "th",
  }: { forceNoindex?: boolean; locale?: Locale } = {},
): Metadata {
  const title = fillTokens(page.title);
  const description = fillTokens(page.description);
  const image = ogImage(locale);
  // English titles omit the brand. The English layout template appends
  // " | CareConnect". Open Graph repeats the rendered title.
  const ogTitle = locale === "en" ? `${title} | ${SITE_NAME}` : title;
  return {
    title: locale === "en" ? title : { absolute: title },
    description,
    alternates: pageAlternates(thaiPathFrom(page.path), locale),
    openGraph: {
      type: "website",
      url: page.path,
      siteName: SITE_NAME,
      title: ogTitle,
      description,
      locale: locale === "en" ? "en_US" : "th_TH",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description, images: [image] },
    ...(locale === "en"
      ? {
          robots:
            page.hasPlaceholder || forceNoindex
              ? { index: false, follow: true }
              : {
                  index: true,
                  follow: true,
                  googleBot: { index: true, follow: true, "max-image-preview": "large" as const },
                },
        }
      : page.hasPlaceholder || forceNoindex
        ? { robots: { index: false, follow: true } }
        : {}),
  };
}

export function pageFaqs(page: ContentPage): Faq[] {
  return page.blocks.flatMap((b) => (b.t === "faq" ? b.items : []));
}

export function webPageNode(
  page: ContentPage,
  type = "WebPage",
  extra: object = {},
  locale: Locale = "th",
) {
  const url = pageUrl(page);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: fillTokens(page.title),
    description: fillTokens(page.description),
    inLanguage: locale === "en" ? "en" : "th-TH",
    isPartOf: { "@id": WEBSITE_ID },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    ...extra,
  };
}

export function breadcrumbNode(page: ContentPage, locale: Locale = "th") {
  const url = pageUrl(page);
  const home = locale === "en" ? `${SITE_URL}/en` : SITE_URL;
  const items = [
    { name: locale === "en" ? "Home" : "หน้าแรก", item: home },
    ...page.parents.map((p) => ({ name: p.label, item: `${SITE_URL}${p.href}` })),
    { name: fillTokens(page.h1), item: url },
  ];
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, ...it })),
  };
}

export function faqPageNode(page: ContentPage, locale: Locale = "th") {
  const url = pageUrl(page);
  const faqs = pageFaqs(page);
  if (!faqs.length) return null;
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    ...(locale === "en" ? { inLanguage: "en" } : {}),
    isPartOf: { "@id": `${url}#webpage` },
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: fillTokens(faq.q),
      acceptedAnswer: { "@type": "Answer", text: faqAnswerText(faq) },
    })),
  };
}

export function areaServedOf(names: string[] = PROVINCES_SERVED.map((p) => p.name)) {
  return names.map((name) => ({ "@type": "AdministrativeArea", name }));
}

// A Service offered by #organization. No Offer: prices live on the homepage
// Service's single Offer.
export function serviceNode(page: ContentPage, areaNames?: string[], locale: Locale = "th") {
  const url = pageUrl(page);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: fillTokens(page.h1),
    serviceType: fillTokens(page.h1),
    description: fillTokens(page.description),
    ...(locale === "en" ? { inLanguage: "en" } : {}),
    url,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: areaServedOf(areaNames),
    mainEntityOfPage: { "@id": `${url}#webpage` },
  };
}

// Minimal nodes so @id references resolve on this page; the full
// Organization / WebSite nodes are on the homepage.
export function siteStubs() {
  return [
    { "@type": "WebSite", "@id": WEBSITE_ID, name: SITE_NAME, url: SITE_URL },
    { "@type": "Physiotherapy", "@id": ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL },
  ];
}

export function graph(...nodes: (object | null)[]) {
  return { "@context": "https://schema.org", "@graph": nodes.filter(Boolean) };
}
