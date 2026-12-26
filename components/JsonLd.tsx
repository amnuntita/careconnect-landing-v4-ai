import {
  compiledByline,
  faqsFromBody,
  lastReviewedFromPost,
} from "@/lib/blog-jsonld";
import { toIctIso } from "@/lib/format";
import { formatPrice, PACKAGES } from "@/lib/packages";
import { DR_SUVINAI, physicianJsonLd } from "@/lib/physicians";
import {
  ADDRESS,
  ALTERNATE_NAMES,
  CLINIC_NAME,
  COMPANY_REGISTRATION_NUMBER,
  EMAIL,
  FACILITY_REGISTRATION_NUMBER,
  LEGAL_NAME,
  LOGO_URL,
  ORGANIZATION_ID,
  PROVINCES_SERVED,
  SAME_AS,
  SITE_NAME,
  SITE_URL,
  TELEPHONE,
  WEBSITE_ID,
} from "@/lib/site";
import type { Author } from "@/sanity/lib/types";
import type { PortableTextBlock } from "next-sanity";

// The 6 medical posts. how-to-choose-home-physiotherapy stays a plain WebPage.
// A post with a Sanity reviewer uses the reviewer variant instead (below).
const MEDICAL_BLOG_SLUGS = new Set([
  "bedbound-stroke-care-at-home",
  "home-physiotherapy-elderly",
  "ischemic-vs-hemorrhagic-stroke",
  "stroke-after-discharge-guide",
  "stroke-case-review-1",
  "stroke-warning-signs",
]);

const ORGANIZATION_REF = { "@id": ORGANIZATION_ID };

const SERVICE_DESCRIPTION = `บริการกายภาพบำบัดและกิจกรรมบำบัดที่บ้านครอบคลุม ${PROVINCES_SERVED.length} จังหวัดทั่วประเทศ วางแผนรายเคสโดยแพทย์เวชศาสตร์ฟื้นฟู`;

// Renders JSON-LD, escaping "<" so string values can't close the <script>
// tag (per the Next.js JSON-LD guide).
export function JsonLdScript({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const areaServed = PROVINCES_SERVED.map((p) => ({
  "@type": "AdministrativeArea",
  name: p.name,
}));

// Homepage structured data as a single @graph: the business, the website, the
// homepage itself, and the home physiotherapy service with its priced
// packages. No AggregateRating/Review: self-served reviews are ineligible.
export function SiteJsonLd({
  pageName,
  pageDescription,
  faqs = [],
}: {
  pageName: string;
  pageDescription: string;
  // Rendered FAQ items (same array the accordion renders), already filled.
  faqs?: { q: string; a: string[] }[];
}) {
  const identifier = [
    {
      "@type": "PropertyValue",
      name: "เลขทะเบียนนิติบุคคล",
      value: COMPANY_REGISTRATION_NUMBER,
    },
    {
      "@type": "PropertyValue",
      name: `ใบอนุญาตประกอบกิจการสถานพยาบาล (${CLINIC_NAME})`,
      value: FACILITY_REGISTRATION_NUMBER,
    },
  ];

  const organization = {
    // "Physiotherapy" is a schema.org MedicalBusiness subtype. It replaces
    // MedicalBusiness + medicalSpecialty: medicalSpecialty is not a property
    // of MedicalBusiness, and "PhysicalTherapy"/"Rehabilitation" are not
    // MedicalSpecialty values.
    "@type": "Physiotherapy",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: ALTERNATE_NAMES,
    legalName: LEGAL_NAME,
    url: SITE_URL,
    logo: LOGO_URL,
    image: LOGO_URL,
    description: SERVICE_DESCRIPTION,
    telephone: TELEPHONE,
    email: EMAIL,
    // Registered office (HQ). The service area is areaServed, not this.
    address: {
      "@type": "PostalAddress",
      streetAddress: `${ADDRESS.streetAddress} ${ADDRESS.subdistrict}`,
      addressLocality: ADDRESS.district,
      addressRegion: ADDRESS.province,
      postalCode: ADDRESS.postalCode,
      addressCountry: "TH",
    },
    areaServed,
    identifier,
    ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
  };

  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "th-TH",
    publisher: { "@id": ORGANIZATION_ID },
  };

  const webpage = {
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: `${SITE_URL}/`,
    name: pageName,
    description: pageDescription,
    inLanguage: "th-TH",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
  };

  // One Offer per package. The 1,500 THB deposit (lib/packages DEPOSIT) is
  // part of the package price, not a separate Offer.
  const offers = PACKAGES.map((p) => ({
    "@type": "Offer",
    name: p.name,
    // Whole-package price only; no per-session price anywhere.
    description: `${p.name} · ${formatPrice(p.price)} บาท / ${p.sessions} ครั้ง`,
    url: `${SITE_URL}/#pricing`,
    price: p.price,
    priceCurrency: "THB",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: p.price,
      priceCurrency: "THB",
      referenceQuantity: {
        "@type": "QuantitativeValue",
        value: p.sessions,
        unitText: "ครั้ง",
      },
    },
  }));

  const service = {
    "@type": "Service",
    "@id": `${SITE_URL}/#home-physiotherapy`,
    name: "กายภาพบำบัดที่บ้าน",
    serviceType: "กายภาพบำบัดที่บ้าน",
    description: SERVICE_DESCRIPTION,
    provider: { "@id": ORGANIZATION_ID },
    areaServed,
    offers,
  };

  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@graph": [
          organization,
          website,
          webpage,
          service,
          ...(faqs.length
            ? [
                {
                  "@type": "FAQPage",
                  "@id": `${SITE_URL}/#faq`,
                  isPartOf: { "@id": `${SITE_URL}/#webpage` },
                  mainEntity: faqs.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a.join("\n\n") },
                  })),
                },
              ]
            : []),
        ],
      }}
    />
  );
}

// Short #organization stub. The home page owns the full Physiotherapy node;
// retyping it as Organization here clashes with that node.
function organizationStub() {
  return {
    "@type": "Physiotherapy",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_URL,
  };
}

function websiteStub() {
  return { "@type": "WebSite", "@id": WEBSITE_ID, name: SITE_NAME, url: SITE_URL };
}

// Reviewer node for a NEW post that carries Sanity reviewedBy. Dr. Suvinai
// uses the canonical Person already on the site (แพทย์ผู้ดูแลคุณภาพ, not a
// rehabilitation-specialist title). Old posts do not pass reviewedBy.
function reviewerNode(person: Author, pageUrl: string) {
  const isSuvinai =
    person.licenseNumber === DR_SUVINAI.license || person.name.includes(DR_SUVINAI.name);
  if (isSuvinai) return physicianJsonLd(DR_SUVINAI);
  return {
    "@type": "Person" as const,
    "@id": `${pageUrl}#reviewer`,
    name: person.name,
    ...(person.credentials ? { jobTitle: person.credentials } : {}),
    ...(person.licenseNumber
      ? {
          hasCredential: {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "license",
            identifier: person.licenseNumber,
          },
        }
      : {}),
  };
}

// Blog post structured data. Author and publisher are always the organization.
// The 6 medical slugs are MedicalWebPage with no reviewer. The buyer's guide
// is a plain WebPage. A post that has a Sanity reviewer, or a visible
// "เรียบเรียงโดย" compiler line (new articles), keeps reviewedBy /
// lastReviewed on a MedicalWebPage. FAQPage is emitted only when the body
// has a คำถามที่พบบ่อย section. Old posts without that byline stay unchanged.
// image and citation are omitted until a post has a real cover and linked
// references.
export function BlogPostingJsonLd({
  title,
  description,
  slug,
  datePublished,
  dateModified,
  imageUrl,
  reviewedBy,
  reviewedAt,
  body,
}: {
  title: string;
  description?: string;
  slug: string;
  datePublished: string;
  dateModified?: string;
  imageUrl?: string;
  reviewedBy?: Author | null;
  reviewedAt?: string | null;
  body?: PortableTextBlock[];
}) {
  const url = `${SITE_URL}/blog/${slug}`;
  const pageId = `${url}#webpage`;
  const articleId = `${url}#article`;
  const byline = compiledByline(body);
  const bylineIsSuvinai = Boolean(byline?.includes(DR_SUVINAI.name));
  const reviewer = reviewedBy
    ? reviewerNode(reviewedBy, url)
    : bylineIsSuvinai
      ? physicianJsonLd(DR_SUVINAI)
      : null;
  const lastReviewed = reviewer
    ? lastReviewedFromPost({ reviewedAt, body })
    : null;
  const medical = Boolean(reviewer) || MEDICAL_BLOG_SLUGS.has(slug);
  const faqs = faqsFromBody(body);

  const article = {
    "@type": "BlogPosting",
    "@id": articleId,
    headline: title,
    ...(description ? { description } : {}),
    inLanguage: "th-TH",
    url,
    mainEntityOfPage: { "@id": pageId },
    datePublished: toIctIso(datePublished),
    dateModified: toIctIso(dateModified ?? datePublished),
    ...(imageUrl ? { image: [imageUrl] } : {}),
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
    isPartOf: { "@id": `${SITE_URL}/blog#blog` },
  };

  const page = {
    "@type": medical ? ["WebPage", "MedicalWebPage"] : "WebPage",
    "@id": pageId,
    url,
    name: title,
    inLanguage: "th-TH",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": articleId },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    ...(imageUrl
      ? { primaryImageOfPage: { "@type": "ImageObject", url: imageUrl } }
      : {}),
    ...(reviewer ? { reviewedBy: { "@id": reviewer["@id"] } } : {}),
    ...(reviewer && lastReviewed ? { lastReviewed } : {}),
  };

  const faqPage = faqs.length
    ? {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        isPartOf: { "@id": pageId },
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      }
    : null;

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "หน้าแรก", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "บทความและความรู้",
        item: `${SITE_URL}/blog`,
      },
      { "@type": "ListItem", position: 3, name: title },
    ],
  };

  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@graph": [
          article,
          page,
          ...(faqPage ? [faqPage] : []),
          websiteStub(),
          breadcrumb,
          organizationStub(),
          ...(reviewer ? [reviewer] : []),
        ],
      }}
    />
  );
}

// /blog index: CollectionPage + Blog + BreadcrumbList. blogPost follows the
// card list (same query, same order). No reviewer, rating, or Person node.
export function BlogIndexJsonLd({
  name,
  description,
  posts,
}: {
  name: string;
  description: string;
  posts: { title: string; slug: string; publishedAt: string; _updatedAt: string }[];
}) {
  const blogId = `${SITE_URL}/blog#blog`;
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            "@id": `${SITE_URL}/blog#webpage`,
            url: `${SITE_URL}/blog`,
            name,
            description,
            inLanguage: "th-TH",
            isPartOf: { "@id": WEBSITE_ID },
            breadcrumb: { "@id": `${SITE_URL}/blog#breadcrumb` },
            mainEntity: { "@id": blogId },
          },
          {
            "@type": "Blog",
            "@id": blogId,
            url: `${SITE_URL}/blog`,
            name: "บทความและความรู้ CareConnect",
            inLanguage: "th-TH",
            publisher: ORGANIZATION_REF,
            blogPost: posts.map((post) => ({
              "@type": "BlogPosting",
              "@id": `${SITE_URL}/blog/${post.slug}#article`,
              url: `${SITE_URL}/blog/${post.slug}`,
              headline: post.title,
              datePublished: toIctIso(post.publishedAt),
              dateModified: toIctIso(post._updatedAt),
              author: ORGANIZATION_REF,
            })),
          },
          {
            "@type": "BreadcrumbList",
            "@id": `${SITE_URL}/blog#breadcrumb`,
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "หน้าแรก", item: SITE_URL },
              {
                "@type": "ListItem",
                position: 2,
                name: "บทความและความรู้",
                item: `${SITE_URL}/blog`,
              },
            ],
          },
          websiteStub(),
          organizationStub(),
        ],
      }}
    />
  );
}
