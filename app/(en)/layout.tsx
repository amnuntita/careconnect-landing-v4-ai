import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Thai, Sarabun } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";

import { SITE_NAME, SITE_URL } from "@/lib/site";

import "../globals.css";

const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  variable: "--font-heading",
  subsets: ["latin", "thai"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sarabun = Sarabun({
  variable: "--font-body",
  subsets: ["latin", "thai"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_TAGLINE = "CareConnect — Home physiotherapy in Bangkok";
const SITE_DESCRIPTION =
  "Home physiotherapy and occupational therapy in Bangkok, including Sukhumvit, and in Chiang Mai and other provinces CareConnect visits. Planned by a rehabilitation medicine physician.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TAGLINE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_TAGLINE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
  // No robots here. A root `index, follow` is also emitted on 404 responses
  // that render inside this layout. Indexable English pages set their own
  // robots where the Thai pages do; otherwise Next's default (index, follow)
  // applies. Matches the direction of the Thai layout after the SEO fixes.
};

export const viewport: Viewport = {
  themeColor: "#fdfbf5",
  width: "device-width",
  initialScale: 1,
};

export default function EnglishLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSansThai.variable} ${sarabun.variable}`}
    >
      <GoogleTagManager gtmId="GTM-PK9DP4KB" />
      <body>{children}</body>
    </html>
  );
}
