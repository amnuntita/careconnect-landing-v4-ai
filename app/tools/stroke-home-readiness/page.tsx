import type { Metadata } from "next";

import { Breadcrumb } from "@/components/Breadcrumb";
import { Footer } from "@/components/Footer";
import { JsonLdScript } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { RelatedLinks } from "@/components/RelatedLinks";
import { StrokeHomeReadinessTool } from "@/components/StrokeHomeReadinessTool";
import { generatedOgImage, INDEXABLE_ROBOTS } from "@/lib/page-schema";
import { PAGE_RELATED_LINKS } from "@/lib/related-posts";
import { MEDICAL_DISCLAIMER, ORGANIZATION_ID, SITE_NAME, SITE_URL, WEBSITE_ID } from "@/lib/site";
import { TOOL_META, TOOL_PATH } from "@/lib/stroke-home-readiness";

import "./tool.css";

const PAGE_URL = `${SITE_URL}${TOOL_PATH}`;
const OG_IMAGE = generatedOgImage(TOOL_PATH, TOOL_META.h1);

export const metadata: Metadata = {
  title: { absolute: TOOL_META.title },
  description: TOOL_META.description,
  alternates: { canonical: TOOL_PATH },
  openGraph: {
    type: "website",
    url: TOOL_PATH,
    siteName: SITE_NAME,
    title: TOOL_META.title,
    description: TOOL_META.description,
    locale: "th_TH",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TOOL_META.title,
    description: TOOL_META.description,
    images: [OG_IMAGE],
  },
  robots: INDEXABLE_ROBOTS,
};

function pageJsonLd() {
  const webpage = {
    "@type": "WebPage",
    "@id": `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: TOOL_META.title,
    description: TOOL_META.description,
    inLanguage: "th-TH",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    mainEntity: { "@id": `${PAGE_URL}#app` },
  };
  const app = {
    "@type": "WebApplication",
    "@id": `${PAGE_URL}#app`,
    name: `${TOOL_META.h1} + ${TOOL_META.h1Sub}`,
    url: PAGE_URL,
    description: TOOL_META.description,
    applicationCategory: "HealthApplication",
    operatingSystem: "Any",
    inLanguage: "th-TH",
    isAccessibleForFree: true,
    browserRequirements: "Requires JavaScript",
    publisher: { "@id": ORGANIZATION_ID },
  };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${PAGE_URL}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "หน้าแรก", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: TOOL_META.h1, item: PAGE_URL },
    ],
  };
  const website = { "@type": "WebSite", "@id": WEBSITE_ID, name: SITE_NAME, url: SITE_URL };
  const organization = {
    "@type": "Physiotherapy",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_URL,
  };
  return {
    "@context": "https://schema.org",
    "@graph": [webpage, app, breadcrumb, website, organization],
  };
}

export default async function StrokeHomeReadinessPage() {
  return (
    <>
      <JsonLdScript data={pageJsonLd()} />
      <Navbar />
      <main className="shr-page">
        <div className="wrap post-wrap">
          <Breadcrumb
            items={[
              { label: "หน้าแรก", href: "/" },
              { label: TOOL_META.h1 },
            ]}
          />
          <header className="shr-intro">
            <h1 className="h1">{TOOL_META.h1}</h1>
            <p className="h1-sub">{TOOL_META.h1Sub}</p>
            <p className="lede">
              เลือกคำตอบทีละข้อแล้วกดถัดไป ตอบครบแล้วจะเห็นคะแนนความพร้อม
              และคัดลอกสรุปส่งในกลุ่ม LINE ได้ครับ
            </p>
          </header>
          <StrokeHomeReadinessTool pageUrl={PAGE_URL} disclaimer={MEDICAL_DISCLAIMER} />
        </div>
        <RelatedLinks items={PAGE_RELATED_LINKS[TOOL_PATH] ?? []} heading />
      </main>
      <Footer />
    </>
  );
}
