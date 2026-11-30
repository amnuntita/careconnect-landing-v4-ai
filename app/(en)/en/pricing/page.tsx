import type { Metadata } from "next";

import { ContentPageView } from "@/components/ContentBlocks";
import { InclusionGroups } from "@/components/Inclusions";
import { JsonLdScript } from "@/components/JsonLd";
import { PRICING_PAGE_EN } from "@/lib/i18n/en/pricing";
import {
  breadcrumbNode,
  contentPageMetadata,
  faqPageNode,
  graph,
  siteStubs,
  webPageNode,
} from "@/lib/page-schema";
import { SITE_URL } from "@/lib/site";

const PAGE = PRICING_PAGE_EN;

export const metadata: Metadata = contentPageMetadata(PAGE, { locale: "en" });

const HOME_SERVICE_ID = `${SITE_URL}/en#home-physiotherapy`;

function jsonLd() {
  return graph(
    webPageNode(PAGE, "WebPage", { about: { "@id": HOME_SERVICE_ID } }, "en"),
    faqPageNode(PAGE, "en"),
    breadcrumbNode(PAGE, "en"),
    ...siteStubs(),
  );
}

export default function PricingPage() {
  return (
    <ContentPageView
      page={PAGE}
      locale="en"
      jsonLd={<JsonLdScript data={jsonLd()} />}
      custom={(block) =>
        block.t === "inclusions" ? (
          <section className="cream content-inclusions">
            <div className="wrap">
              <InclusionGroups locale="en" />
            </div>
          </section>
        ) : undefined
      }
    />
  );
}
