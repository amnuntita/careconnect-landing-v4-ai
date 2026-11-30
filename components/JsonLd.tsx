import { HOME_SERVICE_EN } from "@/lib/i18n/en/home";
import { EN_PROVINCE_NAME } from "@/lib/i18n/en/places";
import type { Locale } from "@/lib/i18n/paths";
import { formatPrice, PACKAGES } from "@/lib/packages";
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
  locale = "th",
}: {
  pageName: string;
  pageDescription: string;
  // Rendered FAQ items (same array the accordion renders), already filled.
  faqs?: { q: string; a: string[] }[];
  locale?: Locale;
}) {
  const en = locale === "en";
  const pageUrl = en ? `${SITE_URL}/en` : `${SITE_URL}/`;
  const serviceDescription = en ? pageDescription : SERVICE_DESCRIPTION;
  const areas = en
    ? PROVINCES_SERVED.map((p) => ({
        "@type": "AdministrativeArea",
        name: EN_PROVINCE_NAME[p.name] ?? p.name,
      }))
    : areaServed;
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
    description: serviceDescription,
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
    areaServed: areas,
    identifier,
    ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
  };

  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: en ? ["th-TH", "en"] : "th-TH",
    publisher: { "@id": ORGANIZATION_ID },
  };

  const webpage = {
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: pageName,
    description: pageDescription,
    inLanguage: en ? "en" : "th-TH",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
  };

  // One Offer per package. The 1,500 THB deposit (lib/packages DEPOSIT) is
  // part of the package price, not a separate Offer.
  const offers = PACKAGES.map((p) => ({
    "@type": "Offer",
    name: en ? `${HOME_SERVICE_EN.name}, ${p.sessions} sessions` : p.name,
    // Whole-package price only; no per-session price anywhere.
    description: en
      ? `${HOME_SERVICE_EN.name}, ${p.sessions} ${HOME_SERVICE_EN.offerUnit} · ${formatPrice(p.price)} THB`
      : `${p.name} · ${formatPrice(p.price)} บาท / ${p.sessions} ครั้ง`,
    url: en ? `${SITE_URL}/en#pricing` : `${SITE_URL}/#pricing`,
    price: p.price,
    priceCurrency: "THB",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: p.price,
      priceCurrency: "THB",
      referenceQuantity: {
        "@type": "QuantitativeValue",
        value: p.sessions,
        unitText: en ? HOME_SERVICE_EN.offerUnit : "ครั้ง",
      },
    },
  }));

  const service = {
    "@type": "Service",
    "@id": en ? `${SITE_URL}/en#home-physiotherapy` : `${SITE_URL}/#home-physiotherapy`,
    name: en ? HOME_SERVICE_EN.name : "กายภาพบำบัดที่บ้าน",
    serviceType: en ? HOME_SERVICE_EN.serviceType : "กายภาพบำบัดที่บ้าน",
    ...(en ? { inLanguage: "en" } : {}),
    description: serviceDescription,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: areas,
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
                  "@id": `${pageUrl}#faq`,
                  ...(en ? { inLanguage: "en" } : {}),
                  isPartOf: { "@id": `${pageUrl}#webpage` },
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

function personJsonLd(person: Author) {
  return {
    "@type": "Person",
    name: person.name,
    ...(person.credentials ? { jobTitle: person.credentials } : {}),
    ...(person.bio ? { description: person.bio } : {}),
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

// Blog post structured data as a @graph: the BlogPosting plus the page it
// lives on. With a medical reviewer, the page is a MedicalWebPage carrying
// reviewedBy/lastReviewed; otherwise a plain WebPage.
export function BlogPostingJsonLd({
  title,
  description,
  slug,
  datePublished,
  dateModified,
  imageUrl,
  author,
  reviewedBy,
  reviewedAt,
}: {
  title: string;
  description?: string;
  slug: string;
  datePublished: string;
  dateModified?: string;
  imageUrl?: string;
  author?: Author | null;
  reviewedBy?: Author | null;
  reviewedAt?: string | null;
}) {
  const url = `${SITE_URL}/blog/${slug}`;
  const pageId = `${url}#webpage`;
  const articleId = `${url}#article`;

  const organization = {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: LOGO_URL },
  };

  const article = {
    "@type": "BlogPosting",
    "@id": articleId,
    headline: title,
    ...(description ? { description } : {}),
    ...(imageUrl ? { image: imageUrl } : {}),
    datePublished,
    dateModified: dateModified ?? datePublished,
    inLanguage: "th-TH",
    mainEntityOfPage: { "@id": pageId },
    url,
    author: author ? personJsonLd(author) : organization,
    publisher: organization,
  };

  const page = {
    "@type": reviewedBy ? "MedicalWebPage" : "WebPage",
    "@id": pageId,
    url,
    name: title,
    inLanguage: "th-TH",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": articleId },
    ...(reviewedBy ? { reviewedBy: personJsonLd(reviewedBy) } : {}),
    ...(reviewedBy && reviewedAt ? { lastReviewed: reviewedAt } : {}),
  };

  return (
    <JsonLdScript
      data={{ "@context": "https://schema.org", "@graph": [article, page] }}
    />
  );
}
