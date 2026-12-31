import { OG_CONTENT_TYPE, OG_SIZE, ogCardImage } from "@/lib/og-card";
import { TOOL_META } from "@/lib/stroke-home-readiness";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const runtime = "nodejs";

export const alt = TOOL_META.h1;

export default function Image() {
  return ogCardImage(TOOL_META.h1);
}
