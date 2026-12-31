import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { IBM_Plex_Sans_Thai, Sarabun } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";

import { LeadAttributionCapture } from "@/components/LeadAttributionCapture";
import { PROVINCES_SERVED, SITE_NAME, SITE_URL } from "@/lib/site";

import "./globals.css";

// TODO: brand font LINE Seed Sans TH (SIL OFL). Download the official files
// from https://seed.line.me, drop the .woff2 files in app/fonts/line-seed-sans-th/
// and switch these to next/font/local. Not DB Heavent (web licence unconfirmed).
// Preload only the heading/body faces used for first paint (IBM Plex Sans Thai
// 600 and Sarabun 400). Other weights still load with preload:false so visible
// typography stays the same.
const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  variable: "--font-heading",
  subsets: ["latin", "thai"],
  weight: ["600"],
  display: "swap",
});

const ibmPlexSansThaiUi = IBM_Plex_Sans_Thai({
  subsets: ["latin", "thai"],
  weight: ["500", "700"],
  display: "swap",
  preload: false,
});

const ibmPlexSansThaiRest = IBM_Plex_Sans_Thai({
  subsets: ["latin", "thai"],
  weight: ["400"],
  display: "swap",
  preload: false,
});

const sarabun = Sarabun({
  variable: "--font-body",
  subsets: ["latin", "thai"],
  weight: ["400"],
  display: "swap",
});

const sarabunMedium = Sarabun({
  subsets: ["latin", "thai"],
  weight: ["500"],
  display: "swap",
  preload: false,
});

const sarabunRest = Sarabun({
  subsets: ["latin", "thai"],
  weight: ["600", "700"],
  display: "swap",
  preload: false,
});

const SITE_TAGLINE = "CareConnect — กายภาพบำบัดที่บ้าน";
const SITE_DESCRIPTION = `บริการกายภาพบำบัดและกิจกรรมบำบัดที่บ้านครอบคลุม ${PROVINCES_SERVED.length} จังหวัดทั่วประเทศ ดูแลโดยทีมสหสาขาวิชาชีพ วางแผนรายเคสโดยแพทย์เวชศาสตร์ฟื้นฟู`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TAGLINE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  // No `alternates.canonical` or `openGraph.url` here: they would be inherited
  // by every page that forgets to set its own. Each page sets its canonical.
  //
  // The social share image is app/opengraph-image.jpg (+ .alt.txt); Next.js
  // detects it and emits og:image, and twitter:image is filled from it.
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_TAGLINE,
    description: SITE_DESCRIPTION,
    locale: "th_TH",
  },
  // Only the card type: Next.js fills twitter:title/description/image from
  // each page's openGraph, so pages don't inherit the homepage tagline.
  twitter: {
    card: "summary_large_image",
  },
  // No robots here. 404 responses render inside this layout, and a root
  // `index, follow` was emitted next to the 404 `noindex`. Indexable pages
  // set INDEXABLE_ROBOTS themselves; app/not-found.tsx is noindex only.
};

export const viewport: Viewport = {
  themeColor: "#fdfbf5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${ibmPlexSansThai.variable} ${sarabun.variable} ${ibmPlexSansThaiUi.className} ${ibmPlexSansThaiRest.className} ${sarabunMedium.className} ${sarabunRest.className}`}
    >
      <GoogleTagManager gtmId="GTM-T99F9GMH" />
      <body>
        <Suspense fallback={null}>
          <LeadAttributionCapture />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
