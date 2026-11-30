import type { Metadata } from "next";

import { ServicePage } from "@/components/ServicePage";
import { POST_SURGERY_PAGE_EN } from "@/lib/i18n/en/service-pages";
import { contentPageMetadata } from "@/lib/page-schema";

export const metadata: Metadata = contentPageMetadata(POST_SURGERY_PAGE_EN, { locale: "en" });

export default function Page() {
  return <ServicePage page={POST_SURGERY_PAGE_EN} locale="en" />;
}
