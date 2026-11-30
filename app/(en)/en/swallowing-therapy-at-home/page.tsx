import type { Metadata } from "next";

import { ServicePage } from "@/components/ServicePage";
import { SWALLOWING_PAGE_EN } from "@/lib/i18n/en/service-pages";
import { contentPageMetadata } from "@/lib/page-schema";

export const metadata: Metadata = contentPageMetadata(SWALLOWING_PAGE_EN, { locale: "en" });

export default function Page() {
  return <ServicePage page={SWALLOWING_PAGE_EN} locale="en" />;
}
