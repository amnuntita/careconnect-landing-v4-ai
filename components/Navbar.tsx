import Image from "next/image";
import Link from "next/link";

import { EN_NAV_LINKS, EN_NAV_UI, EN_SERVICE_MENU } from "@/lib/i18n/en/ui";
import type { Locale } from "@/lib/i18n/paths";
import { getServiceLinks, NAV_LINKS } from "@/lib/service-links";

import { ChevronDownIcon, MenuIcon, PhoneIcon } from "./Icons";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { NavMenuCloser } from "./NavMenuCloser";

// Desktop (≥1024px): "บริการ" dropdown + top-level links.
// Mobile: one "เมนู" panel listing everything. Both are native <details>, so
// they work without JS; NavMenuCloser adds Escape / click-outside.
export async function Navbar({ locale = "th" }: { locale?: Locale } = {}) {
  // "ผู้สูงอายุ" points at a Sanity post: shown only once it's published.
  const live = (await getServiceLinks()).filter((l) => l.live);
  const services =
    locale === "en"
      ? live.map((s) => {
          const en = EN_SERVICE_MENU[s.href];
          return { href: en?.href ?? s.href, label: en?.label ?? s.label };
        })
      : live;
  const navLinks = locale === "en" ? EN_NAV_LINKS : NAV_LINKS;
  const ui =
    locale === "en"
      ? EN_NAV_UI
      : { services: "บริการ", call: "โทรติดต่อ", callAria: "โทรหาเรา", menu: "เมนู", menuAria: "เปิดเมนู", logoHref: "/" };

  return (
    <header className="nav">
      <div className="wrap inner">
        <Link href={ui.logoHref} className="logo" aria-label="CareConnect">
          <Image
            src="/images/CareConnect Logo.png"
            alt="CareConnect"
            width={2000}
            height={2000}
            priority
            className="brand-logo"
          />
        </Link>

        <nav aria-label={locale === "en" ? "Main" : "เมนูหลัก"} className="nav-desktop">
          <details className="nav-dropdown" data-nav-menu>
            <summary className="nav-text-link">
              {ui.services} <ChevronDownIcon />
            </summary>
            <ul className="nav-dropdown-panel">
              {services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </details>
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="nav-text-link">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <LanguageSwitcher />
          <a href="tel:021147168" className="icon-btn" aria-label={ui.callAria}>
            <PhoneIcon />
            <span>{ui.call}</span>
          </a>
          <details className="nav-mobile" data-nav-menu>
            <summary className="icon-btn nav-mobile-toggle" aria-label={ui.menuAria}>
              <MenuIcon />
              <span>{ui.menu}</span>
            </summary>
            <nav aria-label={locale === "en" ? "Main" : "เมนูหลัก"} className="nav-mobile-panel">
              <p className="nav-mobile-heading">{ui.services}</p>
              <ul>
                {services.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href}>{s.label}</Link>
                  </li>
                ))}
              </ul>
              <ul className="nav-mobile-top">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
      <NavMenuCloser />
    </header>
  );
}
