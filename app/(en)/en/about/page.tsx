import type { Metadata } from "next";

import { ContentPageView } from "@/components/ContentBlocks";
import { JsonLdScript } from "@/components/JsonLd";
import { ABOUT_PAGE_EN } from "@/lib/i18n/en/about";
import {
  breadcrumbNode,
  contentPageMetadata,
  graph,
  siteStubs,
  webPageNode,
} from "@/lib/page-schema";
import { DR_JIRAPORN, DR_SUVINAI, physicianJsonLd } from "@/lib/physicians";
import { ORGANIZATION_ID } from "@/lib/site";

const PAGE = { ...ABOUT_PAGE_EN, blocks: [...ABOUT_PAGE_EN.blocks, { t: "form" as const }] };

export const metadata: Metadata = contentPageMetadata(PAGE, { locale: "en" });

function jsonLd() {
  const founder = {
    ...physicianJsonLd(DR_SUVINAI),
    jobTitle: "Quality-oversight physician",
  };
  const physician = {
    ...physicianJsonLd(DR_JIRAPORN),
    jobTitle: "Rehabilitation medicine physician at CareConnect",
  };
  return graph(
    webPageNode(
      PAGE,
      "AboutPage",
      {
        about: { "@id": ORGANIZATION_ID },
        mainEntity: { "@id": ORGANIZATION_ID },
        mentions: [{ "@id": founder["@id"] }, { "@id": physician["@id"] }],
      },
      "en",
    ),
    breadcrumbNode(PAGE, "en"),
    ...siteStubs(),
  );
}

export default function AboutPage() {
  return <ContentPageView page={PAGE} locale="en" jsonLd={<JsonLdScript data={jsonLd()} />} />;
}
