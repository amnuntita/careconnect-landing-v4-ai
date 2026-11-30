import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumb } from "@/components/Breadcrumb";
import { Footer } from "@/components/Footer";
import { ArrowIcon, LineIcon } from "@/components/Icons";
import { JsonLdScript } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { Navbar } from "@/components/Navbar";
import { StickyCTABar } from "@/components/StickyCTABar";
import { Team } from "@/components/Team";
import { ABOUT_PAGE_EN } from "@/lib/i18n/en/about";
import { STROKE_BLOCKS_EN, STROKE_FAQS_EN, STROKE_META_EN } from "@/lib/i18n/en/stroke";
import { pageAlternates } from "@/lib/i18n/paths";
import { ogImage } from "@/lib/page-schema";
import { DR_JIRAPORN, DR_SUVINAI, physicianJsonLd } from "@/lib/physicians";
import {
  LINE_URL,
  ORGANIZATION_ID,
  REVIEW_LINKS,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
} from "@/lib/site";
import type { StrokeBlock } from "@/lib/stroke-page";
import { sanityFetch } from "@/sanity/lib/fetch";

const PATH = "/en/stroke-rehab-at-home";
const PAGE_URL = `${SITE_URL}${PATH}`;
const LINE_HREF = LINE_URL;

// "ปรับปรุงข้อมูลล่าสุด" date (YYYY-MM-DD). The line and schema lastReviewed
// render only once this is set.
// TODO: supply the publication / last-reviewed date.
const LAST_REVIEWED: string | null = null;

export const metadata: Metadata = {
  title: STROKE_META_EN.title,
  description: STROKE_META_EN.description,
  alternates: pageAlternates("/stroke-rehab-at-home", "en"),
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    title: `${STROKE_META_EN.title} | ${SITE_NAME}`,
    description: STROKE_META_EN.description,
    locale: "en_US",
    images: [ogImage("en")],
  },
  twitter: {
    card: "summary_large_image",
    title: `${STROKE_META_EN.title} | ${SITE_NAME}`,
    description: STROKE_META_EN.description,
    images: [ogImage("en")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

// The guide post lives in Sanity. Link to it only once it's published, so the
// page never points at a 404; its title is the link text. The "post" tag
// revalidates this on publish.
async function postTitle(slug: string): Promise<string | null> {
  try {
    const title = await sanityFetch<string | null>({
      query: `*[_type == "post" && slug.current == $slug][0].title`,
      params: { slug },
      tags: ["post"],
    });
    return title || null;
  } catch {
    return null;
  }
}

function Cta({ items }: { items: { label: string; kind: "form" | "line" }[] }) {
  return (
    <div className="hero-cta-row longform-cta">
      {items.map((item) =>
        item.kind === "line" ? (
          // Ghost style: white on LINE green (#06C755) is only 2.26:1.
          <a key={item.label} className="btn ghost" href={LINE_HREF}>
            <LineIcon /> {item.label}
          </a>
        ) : (
          <a key={item.label} className="btn" href="#form">
            {item.label} <ArrowIcon />
          </a>
        ),
      )}
    </div>
  );
}

function Faq() {
  return (
    <div className="faq-list">
      {STROKE_FAQS_EN.map((faq) => {
        // Draft link targets: the terms link goes to /terms (approved by legal);
        // the reviews link to the Google Business Profile.
        const href = faq.link?.raw.includes("→ /terms")
          ? "/terms"
          : faq.link?.raw.includes("ต้องการ URL")
            ? REVIEW_LINKS.google
            : null;
        return (
          // Native <details>: collapsed by default, but the answer is in the
          // server HTML for crawlers.
          <details key={faq.q} className="faq-item">
            <summary>
              <h3>{faq.q}</h3>
            </summary>
            <div className="faq-answer">
              {faq.a.map((para) => (
                <p key={para}>{para}</p>
              ))}
              {faq.link && href ? (
                <p>
                  {href.startsWith("/") ? (
                    <Link href={href}>{faq.link.label}</Link>
                  ) : (
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      {faq.link.label}
                    </a>
                  )}
                </p>
              ) : null}
            </div>
          </details>
        );
      })}
    </div>
  );
}

// Renders the prose blocks. Team and the lead form are full-width sections,
// so the prose is split into chunks around them.
function renderBlock(block: StrokeBlock, key: number, blogTitle: string | null) {
  switch (block.t) {
    case "h2":
      return (
        <h2 key={key} id={block.id} className="h2">
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 key={key} className="h3">
          {block.text}
        </h3>
      );
    case "h4":
      return <h4 key={key}>{block.text}</h4>;
    case "p":
      return <p key={key}>{block.text}</p>;
    case "lede":
      return (
        <p key={key} className="lede">
          {block.text}
        </p>
      );
    case "offer":
      return (
        <p key={key} className="longform-offer">
          <strong>{block.text}</strong>
        </p>
      );
    case "note":
      return (
        <p key={key} className="small">
          {block.text}
        </p>
      );
    case "flow":
      return (
        <p key={key} className="longform-flow">
          {block.text}
        </p>
      );
    case "ul":
      return (
        <ul key={key}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "cta":
      return <Cta key={key} items={block.items} />;
    case "toc":
      return (
        <nav key={key} className="longform-toc" aria-labelledby="toc-label">
          <p id="toc-label" className="longform-toc__label">
            {block.label}
          </p>
          <ol>
            {block.items.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ol>
        </nav>
      );
    case "table":
      return (
        <div key={key} className="scroll-table" tabIndex={0} role="region" aria-label={block.head.join(" / ")}>
          <table className="data-table">
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row">
                        {cell}
                      </th>
                    ) : (
                      <td key={i}>{cell}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "blogLink":
      // Link text = the post's title (never the whole sentence).
      return blogTitle ? (
        <p key={key}>
          {block.label}{" "}
          <Link href={`/blog/${block.slug}#${block.hash}`}>{blogTitle}</Link>
        </p>
      ) : null;
    case "teamLink":
      return (
        // Link text = the destination page's name (/about, which has the team).
        <p key={key}>
          {block.label}{" "}
          <Link href="/en/about#team">{ABOUT_PAGE_EN.h1}</Link>
        </p>
      );
    case "pageLink":
      return (
        <p key={key}>
          {block.text}
          <Link href={block.href}>{block.label}</Link>
        </p>
      );
    case "faq":
      return <Faq key={key} />;
    case "byline":
      return (
        <div key={key} className="longform-byline small">
          <p>{block.author}</p>
          <p>{block.reviewer}</p>
          {LAST_REVIEWED ? (
            <p>
              {block.updatedLabel} <time dateTime={LAST_REVIEWED}>{LAST_REVIEWED}</time>
            </p>
          ) : null}
        </div>
      );
    case "disclaimer":
      return (
        <p key={key} className="small">
          {block.text}
        </p>
      );
    default:
      return null;
  }
}

function pageJsonLd() {
  const author = {
    ...physicianJsonLd(DR_SUVINAI),
    jobTitle: "Quality-oversight physician",
  };
  const reviewer = {
    ...physicianJsonLd(DR_JIRAPORN),
    jobTitle: "Rehabilitation medicine physician",
  };
  const webpage = {
    "@type": "MedicalWebPage",
    "@id": `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: STROKE_META_EN.title,
    headline: STROKE_META_EN.h1,
    description: STROKE_META_EN.description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    author: { "@id": author["@id"] },
    reviewedBy: { "@id": reviewer["@id"] },
    ...(LAST_REVIEWED ? { lastReviewed: LAST_REVIEWED } : {}),
  };
  const faqPage = {
    "@type": "FAQPage",
    "@id": `${PAGE_URL}#faq`,
    isPartOf: { "@id": `${PAGE_URL}#webpage` },
    inLanguage: "en",
    mainEntity: STROKE_FAQS_EN.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a.join("\n\n") },
    })),
  };
  // Minimal nodes so the @id references resolve on this page; the full
  // Organization/WebSite nodes are on the homepage.
  const website = { "@type": "WebSite", "@id": WEBSITE_ID, name: SITE_NAME, url: SITE_URL };
  const organization = { "@type": "Physiotherapy", "@id": ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL };
  return {
    "@context": "https://schema.org",
    "@graph": [webpage, faqPage, author, reviewer, website, organization],
  };
}

export default async function StrokeRehabPage() {
  const blogTitle = await postTitle("stroke-after-discharge-guide");

  // Split blocks into prose chunks around the full-width Team / form sections.
  const chunks: (StrokeBlock[] | "team" | "form")[] = [[]];
  for (const block of STROKE_BLOCKS_EN) {
    if (block.t === "team" || block.t === "form") {
      chunks.push(block.t, []);
    } else {
      (chunks[chunks.length - 1] as StrokeBlock[]).push(block);
    }
  }

  const ctaBlock = STROKE_BLOCKS_EN.find((b) => b.t === "cta");
  const ctaItems = ctaBlock?.t === "cta" ? ctaBlock.items : [];
  const primary = ctaItems.find((i) => i.kind === "form")?.label ?? "";
  const line = ctaItems.find((i) => i.kind === "line")?.label ?? "";

  let key = 0;
  return (
    <>
      <JsonLdScript data={pageJsonLd()} />
      <Navbar locale="en" />
      <main className="longform-page">
        <article>
          {chunks.map((chunk, i) => {
            // The page copy has its own CQA line, so hide Team's.
            if (chunk === "team")
              return <Team key={i} showHeading={false} showQualityNote={false} locale="en" />;
            if (chunk === "form") return <LeadForm key={i} locale="en" />;
            if (!chunk.length) return null;
            return (
              <div key={i} className="wrap post-wrap post-body longform">
                {i === 0 ? (
                  <>
                    <Breadcrumb
                      items={[
                        { label: "Home", href: "/en" },
                        { label: STROKE_META_EN.h1 },
                      ]}
                    />
                    <h1 className="h1">{STROKE_META_EN.h1}</h1>
                  </>
                ) : null}
                {chunk.map((block) => renderBlock(block, key++, blogTitle))}
              </div>
            );
          })}
        </article>
      </main>
      <Footer locale="en" />
      <StickyCTABar primaryLabel={primary} lineLabel={line} lineHref={LINE_HREF} />
    </>
  );
}
