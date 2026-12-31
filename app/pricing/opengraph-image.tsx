import { OG_CONTENT_TYPE, OG_SIZE, ogCardImage } from "@/lib/og-card";
import { PRICING_PAGE } from "@/lib/pricing-page";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const runtime = "nodejs";

export const alt = PRICING_PAGE.h1;

export default function Image() {
  return ogCardImage(PRICING_PAGE.h1);
}
