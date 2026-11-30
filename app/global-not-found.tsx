import type { Metadata } from "next";
import Link from "next/link";
import { IBM_Plex_Sans_Thai, Sarabun } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";

import { SITE_NAME } from "@/lib/site";

import "./globals.css";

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

const TITLE = "Page not found";
const PAGE_TITLE = `${TITLE} | ${SITE_NAME}`;

// This file is not app/not-found.tsx. That file, on the seo-fixes branch, sets
// the title only and does not set robots, because Next injects one noindex on
// a 404. This page follows the same rule: title and the share tags, no robots.
export const metadata: Metadata = {
  metadataBase: new URL("https://www.careconnectth.org"),
  title: { absolute: PAGE_TITLE },
  description: TITLE,
  openGraph: {
    title: PAGE_TITLE,
    description: TITLE,
    siteName: SITE_NAME,
    images: ["/opengraph-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: TITLE,
    images: ["/opengraph-image.jpg"],
  },
};

export default function GlobalNotFound() {
  return (
    <html lang="th" className={`${ibmPlexSansThai.variable} ${sarabun.variable}`}>
      <head>
        <style>{`.only-en,.only-th{display:none}html.is-en .only-en{display:block}html:not(.is-en) .only-th{display:block}`}</style>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'var p=location.pathname;var en=p==="/en"||p.indexOf("/en/")===0;if(en){document.documentElement.lang="en";document.documentElement.classList.add("is-en")}',
          }}
        />
      </head>
      <GoogleTagManager gtmId="GTM-PK9DP4KB" />
      <body>
        <main>
          <section className="only-en">
            <div className="wrap">
              <h1 className="h1">Page not found</h1>
              <p className="lede">
                <Link href="/en">Back to the English home page</Link>
              </p>
            </div>
          </section>
          <section className="only-th">
            <div className="wrap">
              <h1 className="h1">ไม่พบหน้าที่ต้องการ</h1>
              <p className="lede">
                <Link href="/">กลับหน้าแรก</Link>
              </p>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
