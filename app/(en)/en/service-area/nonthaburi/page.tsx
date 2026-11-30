import type { Metadata } from "next";

import { ServiceAreaPage } from "@/components/ServiceAreaPage";
import { NONTHABURI_PAGE_EN } from "@/lib/i18n/en/service-areas";
import { contentPageMetadata } from "@/lib/page-schema";

export const metadata: Metadata = contentPageMetadata(NONTHABURI_PAGE_EN, {
  locale: "en",
  forceNoindex: true,
});

export default function Page() {
  return <ServiceAreaPage page={NONTHABURI_PAGE_EN} locale="en" provinces={["นนทบุรี"]} />;
}
