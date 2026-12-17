import type { Metadata } from "next";
import Link from "next/link";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SITE_NAME } from "@/lib/site";

const TITLE = "ไม่พบหน้าที่ต้องการ";
const PAGE_TITLE = `${TITLE} | ${SITE_NAME}`;

// Next.js injects exactly one `<meta name="robots" content="noindex">` on a
// 404. Setting robots here as well emitted a second tag, so this metadata
// only replaces the homepage title and description the root layout would
// otherwise leave on the page.
export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: TITLE,
  openGraph: {
    title: PAGE_TITLE,
    description: TITLE,
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: TITLE,
  },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <section>
          <div className="wrap">
            <h1 className="h1">{TITLE}</h1>
            <p className="lede">
              <Link href="/">กลับหน้าแรก</Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
