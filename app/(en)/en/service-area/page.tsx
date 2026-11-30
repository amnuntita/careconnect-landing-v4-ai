import type { Metadata } from "next";

import { ServiceAreaPage } from "@/components/ServiceAreaPage";
import { SERVICE_AREA_PAGE_EN } from "@/lib/i18n/en/service-areas";
import { contentPageMetadata } from "@/lib/page-schema";
import { PROVINCES_SERVED } from "@/lib/site";

export const metadata: Metadata = contentPageMetadata(SERVICE_AREA_PAGE_EN, { locale: "en" });

export default function Page() {
  return (
    <ServiceAreaPage
      page={SERVICE_AREA_PAGE_EN}
      locale="en"
      provinces={PROVINCES_SERVED.map((p) => p.name)}
    />
  );
}
