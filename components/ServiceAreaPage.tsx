import Link from "next/link";

import { ContentPageView } from "@/components/ContentBlocks";
import { JsonLdScript } from "@/components/JsonLd";
import type { ContentPage } from "@/lib/content-blocks";
import {
  breadcrumbNode,
  faqPageNode,
  graph,
  pageUrl,
  serviceNode,
  siteStubs,
  webPageNode,
} from "@/lib/page-schema";
import { EN_SERVICE_MENU } from "@/lib/i18n/en/ui";
import { EN_BANGKOK_DISTRICT_ZONES, EN_PROVINCE_NAME } from "@/lib/i18n/en/places";
import type { Locale } from "@/lib/i18n/paths";
import { getServiceLinks, SERVICE_LINKS } from "@/lib/service-links";
import { AREA_SERVICE_LABELS, BANGKOK_DISTRICT_ZONES } from "@/lib/service-areas";
import { PROVINCES_SERVED } from "@/lib/site";

// Guard: the draft's "บริการที่ให้…" row must match the service links.
const ROW_LABELS = SERVICE_LINKS.map((l) => l.areaLabel ?? l.label);
if (JSON.stringify(ROW_LABELS) !== JSON.stringify(AREA_SERVICE_LABELS)) {
  throw new Error("AREA_SERVICE_LABELS no longer match SERVICE_LINKS.");
}
// Guard: 50 unique Bangkok districts.
if (new Set(BANGKOK_DISTRICT_ZONES.flatMap((z) => z.districts)).size !== 50) {
  throw new Error("BANGKOK_DISTRICT_ZONES must list the 50 Bangkok districts.");
}

// Shared layout for /service-area and its province pages. "พื้นที่ให้บริการ"
// only: never "สาขา". No LocalBusiness and no address in JSON-LD: these are
// service areas, not branches. `provinces` = areaServed of this page (all
// PROVINCES_SERVED on the hub).
export async function ServiceAreaPage({
  page,
  provinces,
  locale = "th",
}: {
  page: ContentPage;
  provinces?: string[];
  locale?: Locale;
}) {
  const services = await getServiceLinks();
  const areaNames = (provinces ?? PROVINCES_SERVED.map((p) => p.name)).map((name) =>
    locale === "en" ? (EN_PROVINCE_NAME[name] ?? name) : name,
  );
  const zones = locale === "en" ? EN_BANGKOK_DISTRICT_ZONES : BANGKOK_DISTRICT_ZONES;

  const jsonLd = graph(
    webPageNode(page, "WebPage", { about: { "@id": `${pageUrl(page)}#service` } }, locale),
    serviceNode(page, areaNames, locale),
    faqPageNode(page, locale),
    breadcrumbNode(page, locale),
    ...siteStubs(),
  );

  return (
    <ContentPageView
      page={page}
      locale={locale}
      jsonLd={<JsonLdScript data={jsonLd} />}
      custom={(block) => {
        if (block.t === "provinces") {
          return (
            <ul className="chip-list">
              {PROVINCES_SERVED.filter((p) => !block.exclude.includes(p.name)).map((p) => (
                <li key={p.name}>{locale === "en" ? EN_PROVINCE_NAME[p.name] ?? p.name : p.name}</li>
              ))}
            </ul>
          );
        }
        if (block.t === "districts") {
          return (
            <>
              {zones.map((zone) => (
                <div key={zone.zone}>
                  <h3 className="h3">{zone.zone}</h3>
                  <ul className="chip-list">
                    {zone.districts.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </>
          );
        }
        if (block.t === "services") {
          return (
            <ul className="chip-list chip-list--links">
              {services.map((s) => {
                const en = locale === "en" ? EN_SERVICE_MENU[s.href] : undefined;
                const label = en?.areaLabel ?? en?.label ?? s.areaLabel ?? s.label;
                const href = en?.href ?? s.href;
                return (
                  <li key={s.href}>
                    {/* A blog post that isn't published yet stays plain text. */}
                    {s.live ? <Link href={href}>{label}</Link> : label}
                  </li>
                );
              })}
            </ul>
          );
        }
        return undefined;
      }}
    />
  );
}
