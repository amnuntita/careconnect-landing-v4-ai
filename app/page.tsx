import type { Metadata } from "next";

import { BlogHighlights } from "@/components/BlogHighlights";
// import { ConcernCards } from "@/components/ConcernCards";
import { HomeDeepLinks } from "@/components/HomeDeepLinks";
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
import { ReviewStrip } from "@/components/ReviewStrip";
import { StickyCTABar } from "@/components/StickyCTABar";
import { Team } from "@/components/Team";
import { fillPrices, HERO, HERO_OFFER, HOME_FAQS, HOME_META } from "@/lib/homepage-content";
import { INDEXABLE_ROBOTS } from "@/lib/page-schema";
import { LINE_URL, SITE_NAME } from "@/lib/site";

// Meta title from the BOFU homepage draft (v4); description from batch-2 §B.
const TITLE = HOME_META.title;
const DESCRIPTION = fillPrices(HOME_META.description);

export const metadata: Metadata = {
  // `absolute` skips the layout's "%s | CareConnect" template (brand is already in the title).
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  // Metadata merges shallowly, so openGraph/twitter must be complete here.
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    locale: "th_TH",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: INDEXABLE_ROBOTS,
};

export default function Home() {
  return (
    <>
      <SiteJsonLd
        pageName={TITLE}
        pageDescription={DESCRIPTION}
        faqs={HOME_FAQS.map((f) => ({ q: f.q, a: f.a.map(fillPrices) }))}
      />
      <Navbar />
      <main>
        <Hero />
        <ReviewStrip />
        {/* Hidden for now; restore by uncommenting (and its import). */}
        {/* <ConcernCards /> */}
        <ProcessDiagram />
        <Programmes />
        <Inclusions />
        <ConditionLinks />
        <Team />
        <HomeFaq />
        <BlogHighlights />
        <LeadForm />
        <HomeDeepLinks />
      </main>
      <Footer />
      {/* Hides over the lead form and the footer, on every viewport. */}
      <StickyCTABar
        primaryLabel={`${HERO.ctaPrimary} ${fillPrices(HERO_OFFER.ctaPrice)}`}
        lineLabel={HERO.ctaLine}
        lineHref={LINE_URL}
      />
    </>
  );
}
