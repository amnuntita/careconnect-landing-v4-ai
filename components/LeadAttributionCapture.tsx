"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

import { captureLeadAttribution } from "@/lib/lead-attribution";

// Invisible: stores this tab's campaign query params (and an external
// referrer) so a later lead submission can still send the landing values.
export function LeadAttributionCapture() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();

  useEffect(() => {
    captureLeadAttribution();
  }, [pathname, search]);

  return null;
}
