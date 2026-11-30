import type { Metadata } from "next";

import { BlogHighlights } from "@/components/BlogHighlights";
import { ConcernCards } from "@/components/ConcernCards";
import { Closing } from "@/components/Closing";
import { ConditionLinks } from "@/components/ConditionLinks";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HomeFaq } from "@/components/HomeFaq";
import { SiteJsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { Navbar } from "@/components/Navbar";
import { Inclusions } from "@/components/Inclusions";
import { ProcessDiagram } from "@/components/ProcessDiagram";
import { Programmes } from "@/components/Programmes";
import { StickyCTABar } from "@/components/StickyCTABar";
import { Team } from "@/components/Team";
import { TrustStrip } from "@/components/TrustStrip";
import { HOME_FAQS_EN, HOME_META_EN, HERO_EN } from "@/lib/i18n/en/home";
import { pageAlternates } from "@/lib/i18n/paths";
import { fillPrices } from "@/lib/homepage-content";
import { ogImage } from "@/lib/page-schema";
import { LINE_URL, SITE_NAME } from "@/lib/site";

const TITLE = HOME_META_EN.title;
const DESCRIPTION = HOME_META_EN.description;
const OG_TITLE = `${TITLE} | ${SITE_NAME}`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: pageAlternates("/", "en"),
  openGraph: {
    type: "website",
    url: "/en",
    siteName: SITE_NAME,
    title: OG_TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    images: [ogImage("en")],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: DESCRIPTION,
    images: [ogImage("en")],
  },
};

export default function EnglishHome() {
  return (
    <>
      <SiteJsonLd
        locale="en"
        pageName={TITLE}
        pageDescription={DESCRIPTION}
        faqs={HOME_FAQS_EN.map((f) => ({ q: f.q, a: f.a.map(fillPrices) }))}
      />
      <Navbar locale="en" />
      <main>
        <Hero locale="en" />
        <TrustStrip locale="en" />
        <ConcernCards locale="en" />
        <ProcessDiagram locale="en" />
        <Programmes locale="en" />
        <Inclusions locale="en" />
        <ConditionLinks locale="en" />
        <Team locale="en" />
        <HomeFaq locale="en" />
        <BlogHighlights locale="en" />
        <Closing locale="en" />
        <LeadForm locale="en" />
      </main>
      <Footer locale="en" />
      <StickyCTABar
        primaryLabel={HERO_EN.ctaPrimary}
        lineLabel={HERO_EN.ctaLine}
        lineHref={LINE_URL}
      />
    </>
  );
}
