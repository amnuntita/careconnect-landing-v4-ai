import type { Locale } from "@/lib/i18n/paths";

// Chrome shared by every English page. Thai chrome stays in the components.

export const EN_CTA = {
  form: "Book a first session",
  line: "Message us on LINE",
} as const;

export const EN_NAV_UI = {
  services: "Services",
  call: "Call us",
  callAria: "Call us",
  menu: "Menu",
  menuAria: "Open menu",
  logoHref: "/en",
};

export const EN_NAV_LINKS = [
  { label: "Fees", href: "/en/pricing" },
  { label: "Service area", href: "/en/service-area" },
  { label: "Articles (Thai)", href: "/blog" },
  { label: "About", href: "/en/about" },
];

// href is the Thai path. Blog destinations stay on the Thai URL.
export const EN_SERVICE_MENU: Record<string, { label: string; areaLabel?: string; href: string }> = {
  "/stroke-rehab-at-home": {
    label: "Stroke",
    href: "/en/stroke-rehab-at-home",
  },
  "/blog/home-physiotherapy-elderly": {
    label: "Older adults (Thai)",
    href: "/blog/home-physiotherapy-elderly",
  },
  "/bedbound-rehab-at-home": {
    label: "People who are bed-bound",
    href: "/en/bedbound-rehab-at-home",
  },
  "/post-surgery-rehab-at-home": {
    label: "After knee or hip surgery",
    href: "/en/post-surgery-rehab-at-home",
  },
  "/parkinsons-rehab-at-home": {
    label: "Parkinson's disease",
    href: "/en/parkinsons-rehab-at-home",
  },
  "/swallowing-therapy-at-home": {
    label: "Swallowing",
    areaLabel: "Swallowing",
    href: "/en/swallowing-therapy-at-home",
  },
  "/cognitive-rehab-at-home": {
    label: "Memory and thinking",
    areaLabel: "Thinking skills",
    href: "/en/cognitive-rehab-at-home",
  },
};

export const EN_FOOTER = {
  blurb:
    "Home physiotherapy and occupational therapy in 22 provinces, including Bangkok and Chiang Mai. Visits are by licensed physiotherapists, with a rehabilitation medicine physician overseeing the plan.",
  contact: "Contact",
  services: "Services",
  info: "Information",
  call: "Call: 02-114-7168",
  line: (id: string) => `LINE ID: ${id} (tap to add)`,
  facebook: "Facebook: CareConnect home physiotherapy",
  email: (email: string) => `Email: ${email}`,
  pricing: "Packages and prices",
  team: "Our team",
  terms: "Terms of service (Thai)",
  privacy: "Privacy policy (Thai)",
  rights: "All rights reserved",
  companyNo: "Company registration no.",
  licence: (clinic: string, no: string) =>
    `${clinic}. Medical facility licence no. ${no}.`,
};

export const EN_OG_ALT =
  "CareConnect home physiotherapy, with a physician and licensed physiotherapists. Sample image used for publicity. Not an actual care provider or patient.";

export function ogLocale(locale: Locale): "th_TH" | "en_US" {
  return locale === "en" ? "en_US" : "th_TH";
}
