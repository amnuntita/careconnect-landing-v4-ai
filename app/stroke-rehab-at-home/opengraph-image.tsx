import { STROKE_META } from "@/lib/stroke-page";
import { OG_CONTENT_TYPE, OG_SIZE, ogCardImage } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const runtime = "nodejs";

export const alt = STROKE_META.h1;

export default function Image() {
  return ogCardImage(STROKE_META.h1);
}
