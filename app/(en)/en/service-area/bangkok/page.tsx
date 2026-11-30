import type { Metadata } from "next";

import { ServiceAreaPage } from "@/components/ServiceAreaPage";
import { BANGKOK_PAGE_EN } from "@/lib/i18n/en/service-areas";
import { contentPageMetadata } from "@/lib/page-schema";

export const metadata: Metadata = contentPageMetadata(BANGKOK_PAGE_EN, { locale: "en" });

export default function Page() {
  return <ServiceAreaPage page={BANGKOK_PAGE_EN} locale="en" provinces={["กรุงเทพมหานคร"]} />;
}
