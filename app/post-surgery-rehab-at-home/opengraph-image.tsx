import { OG_CONTENT_TYPE, OG_SIZE, ogCardImage } from "@/lib/og-card";
import { POST_SURGERY_PAGE } from "@/lib/service-pages";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const runtime = "nodejs";

export const alt = POST_SURGERY_PAGE.h1;

export default function Image() {
  return ogCardImage(POST_SURGERY_PAGE.h1);
}
