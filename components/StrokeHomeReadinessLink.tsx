import Link from "next/link";

import { TOOL_META, TOOL_PATH } from "@/lib/stroke-home-readiness";

// Additive crawlable link to the live checklist. Label reuses the tool H1.
// Placed next to the related-articles block; does not change page copy.
export function StrokeHomeReadinessLink() {
  return (
    <nav className="related-articles" aria-label={TOOL_META.h1}>
      <div className="wrap post-wrap">
        <ul>
          <li>
            <Link href={TOOL_PATH}>{TOOL_META.h1}</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
