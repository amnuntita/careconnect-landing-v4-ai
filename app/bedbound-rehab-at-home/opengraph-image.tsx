import { OG_CONTENT_TYPE, OG_SIZE, ogCardImage } from "@/lib/og-card";
import { BEDBOUND_PAGE } from "@/lib/service-pages";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const runtime = "nodejs";

export const alt = BEDBOUND_PAGE.h1;

export default function Image() {
  return ogCardImage(BEDBOUND_PAGE.h1);
}
