// English service-area pages. Translated from lib/service-areas.ts.
// Districts and the remaining provinces are rendered by ServiceAreaPage.

import type { ContentPage } from "@/lib/content-blocks";

export const SERVICE_AREA_PAGE_EN: ContentPage = {
  path: "/en/service-area",
  title: "Home physiotherapy service area, 22 provinces | CareConnect",
  description:
    "CareConnect home physiotherapy visits 22 provinces, including all 50 districts of Bangkok (Sukhumvit included), Nonthaburi, Pathum Thani, Nakhon Pathom, Samut Prakan, and Chiang Mai among the other provinces.",
  h1: "Where we visit for home physiotherapy",
  parents: [],
  hasPlaceholder: false,
  blocks: [
    {
      t: "p",
      segs: [
        "Whether the person is in Bangkok or another province, CareConnect can send a physiotherapist and an occupational therapist to the home in 22 provinces. The rehabilitation medicine physician assesses and plans by telemedicine in every area.",
      ],
    },
    {
      t: "p",
      segs: [
        "A therapist's availability differs by area and by period. Before a visit is booked, the team checks the subdistrict or district, so we only confirm a visit when a therapist can actually come.",
      ],
    },
    { t: "h2", text: "Bangkok and Nonthaburi" },
    {
      t: "ul",
      items: [
        [
          "In Bangkok we visit all 50 districts, including neighbourhoods along Sukhumvit. ",
          { text: "Home physiotherapy in Bangkok", href: "/en/service-area/bangkok" },
        ],
        [
          "Nonthaburi, where our office is. ",
          { text: "Home physiotherapy in Nonthaburi", href: "/en/service-area/nonthaburi" },
        ],
      ],
    },
    { t: "h2", text: "Pathum Thani" },
    {
      t: "p",
      segs: [
        "Therapists visit several districts, including Mueang Pathum Thani, Lam Luk Ka, Thanyaburi and Khlong Luang. If you are in another district, message the team on LINE.",
      ],
    },
    { t: "h2", text: "Nakhon Pathom" },
    {
      t: "p",
      segs: [
        "Therapists visit areas including Phutthamonthon and districts close to Bangkok. If you are in another district, message the team on LINE.",
      ],
    },
    { t: "h2", text: "Samut Prakan" },
    {
      t: "p",
      segs: [
        "Therapists visit areas including Mueang Samut Prakan and Bang Phli. If you are in another district, message the team on LINE.",
      ],
    },
    { t: "h2", text: "Other provinces we visit" },
    {
      t: "provinces",
      exclude: ["กรุงเทพมหานคร", "นนทบุรี", "ปทุมธานี", "นครปฐม", "สมุทรปราการ"],
    },
    {
      t: "p",
      segs: [
        "In these provinces, including Chiang Mai, there may be fewer therapist slots than in Bangkok and the nearby provinces. The team always tells you the earliest start date before the booking is confirmed, so the family can plan.",
      ],
    },
    {
      t: "faq",
      heading: "Common questions about the area",
      id: "faq",
      items: [
        {
          q: "My area is not on the list. What should we do?",
          a: [[
            "Send the subdistrict or district to the team on LINE. They will check availability and tell you whether a visit is possible.",
          ]],
        },
        {
          q: "Is there an extra travel charge outside Bangkok?",
          a: [["No. The therapist's travel is included in the fee in every area."]],
        },
        {
          q: "Does the physician have to come to the house?",
          a: [[
            "No. The rehabilitation medicine physician assesses and follows up by telemedicine. The family talks with the physician from home. The home visits are by a physiotherapist or an occupational therapist.",
          ]],
        },
      ],
    },
    {
      t: "p",
      segs: ["Not sure whether your home is in the area we visit? Send us a message."],
    },
    { t: "cta", items: ["form", "line"] },
    { t: "form" },
  ],
};

export const BANGKOK_PAGE_EN: ContentPage = {
  path: "/en/service-area/bangkok",
  title: "Home physiotherapy in Bangkok, all 50 districts | CareConnect",
  description:
    "Home physiotherapy in Bangkok, all 50 districts, including Sukhumvit. A physiotherapist comes to the home. Planned by a rehabilitation medicine physician. Travel is included. Assessment and first session {DEPOSIT} THB.",
  h1: "Home physiotherapy in Bangkok",
  parents: [{ label: "Service area", href: "/en/service-area" }],
  hasPlaceholder: false,
  blocks: [
    {
      t: "p",
      segs: [
        "CareConnect visits all 50 districts of Bangkok for physiotherapy and occupational therapy at home, including neighbourhoods along Sukhumvit. Therapists take cases in every zone, and a rehabilitation medicine physician plans every case.",
      ],
    },
    {
      t: "p",
      segs: [
        "For families in Bangkok, taking someone through traffic to hospital several times a week is often why training stops. Training at home makes it easier to keep to the plan.",
      ],
    },
    { t: "cta", items: ["form", "line"] },
    { t: "h2", text: "Districts we visit" },
    { t: "districts" },
    { t: "h2", text: "Choosing a time that works with travel in Bangkok" },
    {
      t: "p",
      segs: [
        "There are three time windows: morning (8:00–12:00), afternoon (12:00–16:00) and evening (16:00–19:00). The team assigns a therapist who takes cases in your zone, so they can arrive on time and use the full hour.",
      ],
    },
    { t: "h2", text: "Services in Bangkok" },
    { t: "services" },
    {
      t: "faq",
      heading: "Common questions",
      id: "faq",
      items: [
        {
          q: "We are in an outer district, such as Nong Chok or Bang Khun Thian. Is there an extra travel charge?",
          a: [["No. Travel is included in the fee in every district."]],
        },
        {
          q: "How long until we can start?",
          a: [[
            "A first assessment can usually be arranged within 24 hours of contacting the team. The first training day can be chosen from the day after tomorrow onward.",
          ]],
        },
        {
          q: "We live in a condominium. Can training happen in the room?",
          a: [[
            "Yes. The physiotherapist adapts the training to the room, and uses the corridor or a shared area when that is suitable and the building allows it.",
          ]],
        },
      ],
    },
    { t: "form" },
  ],
};

export const NONTHABURI_PAGE_EN: ContentPage = {
  path: "/en/service-area/nonthaburi",
  title: "Home physiotherapy in Nonthaburi | CareConnect",
  description:
    "Home physiotherapy in Nonthaburi: Mueang Nonthaburi, Pak Kret, Bang Kruai, Bang Yai and Bang Bua Thong. A physiotherapist comes to the home. Planned by a rehabilitation medicine physician.",
  h1: "Home physiotherapy in Nonthaburi",
  parents: [{ label: "Service area", href: "/en/service-area" }],
  hasPlaceholder: false,
  blocks: [
    {
      t: "p",
      segs: [
        "CareConnect's office is in Mueang Nonthaburi, and we visit homes across Nonthaburi for physiotherapy and occupational therapy. A rehabilitation medicine physician plans every case.",
      ],
    },
    { t: "cta", items: ["form", "line"] },
    { t: "h2", text: "Areas we visit" },
    {
      t: "p",
      segs: [
        "Mueang Nonthaburi, Pak Kret, Bang Kruai, Bang Yai and Bang Bua Thong. For Sai Noi, ask the team on LINE.",
      ],
    },
    { t: "h2", text: "Services in Nonthaburi" },
    { t: "services" },
    {
      t: "faq",
      heading: "Common questions",
      id: "faq",
      items: [
        {
          q: "Can we come to the office for a session?",
          a: [[
            "CareConnect visits the person's home. The office is not open for walk-in sessions. The physiotherapist comes to you.",
          ]],
        },
        {
          q: "Is there an extra travel charge?",
          a: [["No. Travel is included in the fee."]],
        },
        {
          q: "How long until we can start?",
          a: [[
            "A first assessment can usually be arranged within 24 hours of contacting the team. The first training day can be chosen from the day after tomorrow onward.",
          ]],
        },
      ],
    },
    { t: "form" },
  ],
};
