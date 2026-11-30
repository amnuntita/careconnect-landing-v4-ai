"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { isEnglishPath, switcherHrefs } from "@/lib/i18n/paths";

// Visible TH / EN control. Each link goes to the same page in the other
// language. Pages without an English version (blog, privacy, terms) send EN
// to the English homepage.
export function LanguageSwitcher() {
  const pathname = usePathname() || "/";
  const hrefs = switcherHrefs(pathname);
  const onEnglish = isEnglishPath(pathname);

  return (
    <nav className="lang-switch" aria-label={onEnglish ? "Language" : "ภาษา"}>
      <Link
        href={hrefs.th}
        hrefLang="th"
        lang="th"
        aria-current={onEnglish ? undefined : "page"}
      >
        TH
      </Link>
      <span aria-hidden="true">/</span>
      <Link
        href={hrefs.en}
        hrefLang="en"
        lang="en"
        aria-current={onEnglish ? "page" : undefined}
      >
        EN
      </Link>
    </nav>
  );
}
