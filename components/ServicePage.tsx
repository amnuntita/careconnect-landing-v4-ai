import { ContentPageView } from "@/components/ContentBlocks";
import { JsonLdScript } from "@/components/JsonLd";
import { RelatedArticles } from "@/components/RelatedArticles";
import { RelatedLinks } from "@/components/RelatedLinks";
import { StrokeHomeReadinessLink } from "@/components/StrokeHomeReadinessLink";
import type { ContentPage } from "@/lib/content-blocks";
import { CONDITION_RELATED_POSTS, PAGE_RELATED_LINKS } from "@/lib/related-posts";
import {
  breadcrumbNode,
  faqPageNode,
  graph,
  pageUrl,
  serviceNode,
  siteStubs,
  webPageNode,
} from "@/lib/page-schema";
import { getPublishedTitles } from "@/sanity/lib/posts";

// Shared layout for the service landing pages (/bedbound-rehab-at-home, …).
// Everything comes from the page data in lib/service-pages.ts: Breadcrumb, one
// H1, hero copy + CTAs, sections in draft order, ProcessDiagram, FAQ (answers
// in the HTML), LeadForm (#form) and the sticky CTA bar. JSON-LD: WebPage
// (or MedicalWebPage), Service, FAQPage (same FAQ data) and BreadcrumbList.
// No Offer.
export async function ServicePage({
  page,
  pageType = "WebPage",
}: {
  page: ContentPage;
  // Condition pages default to WebPage. The elderly service page uses
  // MedicalWebPage, matching /stroke-rehab-at-home.
  pageType?: "WebPage" | "MedicalWebPage";
}) {
  const blogSlugs = page.blocks.flatMap((b) => (b.t === "blogLink" ? [b.slug] : []));
  const published = await getPublishedTitles(blogSlugs);

  const jsonLd = graph(
    webPageNode(page, pageType, { about: { "@id": `${pageUrl(page)}#service` } }),
    serviceNode(page),
    faqPageNode(page),
    breadcrumbNode(page),
    ...siteStubs(),
  );

  const related = CONDITION_RELATED_POSTS[page.path];
  const relatedPages = PAGE_RELATED_LINKS[page.path];
  // Bedbound care overlaps stroke home setup; keep the additive tool link
  // next to the existing related-articles block and leave page copy alone.
  const showStrokeTool = page.path === "/bedbound-rehab-at-home";

  return (
    <ContentPageView
      page={page}
      published={published}
      jsonLd={<JsonLdScript data={jsonLd} />}
      append={
        related || showStrokeTool || relatedPages ? (
          <>
            {related ? <RelatedArticles slugs={related} /> : null}
            {showStrokeTool ? <StrokeHomeReadinessLink /> : null}
            {relatedPages ? <RelatedLinks items={relatedPages} /> : null}
          </>
        ) : undefined
      }
    />
  );
}
