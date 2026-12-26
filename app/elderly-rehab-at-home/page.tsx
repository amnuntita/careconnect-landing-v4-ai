import type { Metadata } from "next";

import { ServicePage } from "@/components/ServicePage";
import { contentPageMetadata } from "@/lib/page-schema";
import { ELDERLY_PAGE } from "@/lib/service-pages";

export const metadata: Metadata = contentPageMetadata(ELDERLY_PAGE);

export default function Page() {
  return <ServicePage page={ELDERLY_PAGE} pageType="MedicalWebPage" />;
}
