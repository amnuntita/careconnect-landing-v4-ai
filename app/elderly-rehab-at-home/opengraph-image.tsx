import { OG_CONTENT_TYPE, OG_SIZE, ogCardImage } from "@/lib/og-card";
import { ELDERLY_PAGE } from "@/lib/service-pages";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const runtime = "nodejs";

export const alt = ELDERLY_PAGE.h1;

export default function Image() {
  return ogCardImage(ELDERLY_PAGE.h1);
}
