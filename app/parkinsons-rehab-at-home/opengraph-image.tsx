import { OG_CONTENT_TYPE, OG_SIZE, ogCardImage } from "@/lib/og-card";
import { PARKINSONS_PAGE } from "@/lib/service-pages";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const runtime = "nodejs";

export const alt = PARKINSONS_PAGE.h1;

export default function Image() {
  return ogCardImage(PARKINSONS_PAGE.h1);
}
