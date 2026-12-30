import type { MetadataRoute } from "next";

import { ABOUT_PAGE } from "@/lib/about-page";
import type { ContentPage } from "@/lib/content-blocks";
import { PRICING_PAGE } from "@/lib/pricing-page";
import {
  BANGKOK_PAGE,
  NONTHABURI_PAGE,
  SERVICE_AREA_PAGE,
} from "@/lib/service-areas";
import {
  BEDBOUND_PAGE,
  COGNITIVE_PAGE,
  ELDERLY_PAGE,
  PARKINSONS_PAGE,
  POST_SURGERY_PAGE,
  SWALLOWING_PAGE,
} from "@/lib/service-pages";
import { SITE_URL } from "@/lib/site";
import { sanityFetch } from "@/sanity/lib/fetch";
import { POST_SLUGS_QUERY } from "@/sanity/lib/queries";
import type { PostSlug } from "@/sanity/lib/types";

// Last meaningful content edit. Not `new Date()`: a build-time stamp made
// every static URL share one lastmod. Pages whose visible content changes on
// this branch (S9, 29 Nov 2026) use that date. The others are the git dates
// of each page's content file.
const BRANCH_CONTENT_DATE = "2026-11-29T00:00:00.000Z";

// Draft-generated pages. Publish gate: a page that still has an unresolved
// placeholder is noindex (lib/page-schema.ts) and must not be listed here.
const CONTENT_PAGES: { page: ContentPage; priority: number; lastModified: string }[] = [
  { page: PRICING_PAGE, priority: 0.9, lastModified: "2026-10-03T13:54:16.000Z" },
  { page: BEDBOUND_PAGE, priority: 0.8, lastModified: BRANCH_CONTENT_DATE },
  { page: ELDERLY_PAGE, priority: 0.8, lastModified: "2026-12-26T00:00:00.000Z" },
  { page: POST_SURGERY_PAGE, priority: 0.8, lastModified: BRANCH_CONTENT_DATE },
  { page: PARKINSONS_PAGE, priority: 0.8, lastModified: BRANCH_CONTENT_DATE },
  { page: COGNITIVE_PAGE, priority: 0.8, lastModified: BRANCH_CONTENT_DATE },
  { page: SWALLOWING_PAGE, priority: 0.8, lastModified: BRANCH_CONTENT_DATE },
  { page: SERVICE_AREA_PAGE, priority: 0.7, lastModified: "2026-10-03T13:54:16.000Z" },
  { page: BANGKOK_PAGE, priority: 0.7, lastModified: BRANCH_CONTENT_DATE },
  { page: NONTHABURI_PAGE, priority: 0.7, lastModified: BRANCH_CONTENT_DATE },
  { page: ABOUT_PAGE, priority: 0.6, lastModified: "2026-10-03T13:41:59.000Z" },
];

// Used only when Sanity returns no posts. The blog index file's own git date.
const BLOG_INDEX_FALLBACK_LASTMOD = "2026-10-03T13:56:43.000Z";

// sitemap.ts is a cached Route Handler. Tag the Sanity query so the publish
// webhook can refresh it, and revalidate hourly if that webhook never arrives.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Let a Sanity failure throw so hourly revalidation keeps the last sitemap
  // that still listed the blog posts.
  const posts =
    (await sanityFetch<PostSlug[] | null>({
      query: POST_SLUGS_QUERY,
      tags: ["post"],
    })) ?? [];

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post._updatedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const newestPost = posts.reduce(
    (latest, post) => (post._updatedAt > latest ? post._updatedAt : latest),
    "",
  );

  const contentEntries: MetadataRoute.Sitemap = CONTENT_PAGES.filter(
    ({ page }) => !page.hasPlaceholder,
  ).map(({ page, priority, lastModified }) => ({
    url: `${SITE_URL}${page.path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: BRANCH_CONTENT_DATE,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/stroke-rehab-at-home`,
      lastModified: BRANCH_CONTENT_DATE,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/tools/stroke-home-readiness`,
      lastModified: "2026-12-26T00:00:00.000Z",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: newestPost || BLOG_INDEX_FALLBACK_LASTMOD,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...contentEntries,
    // Approved by legal (launch round).
    {
      url: `${SITE_URL}/privacy`,
      lastModified: "2026-10-05T14:21:41.000Z",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: "2026-10-05T14:22:28.000Z",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...postEntries,
  ];
}
