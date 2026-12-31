import { OG_CONTENT_TYPE, OG_SIZE, ogCardImage } from "@/lib/og-card";
import { SWALLOWING_PAGE } from "@/lib/service-pages";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const runtime = "nodejs";

export const alt = SWALLOWING_PAGE.h1;

export default function Image() {
  return ogCardImage(SWALLOWING_PAGE.h1);
}
