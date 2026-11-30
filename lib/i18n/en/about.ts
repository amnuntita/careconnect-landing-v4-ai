// English about page. Translated from lib/about-page.ts.
// The founder's letter keeps the medical reviewer's name in Thai and English.
// The Thai line about the early period after hospital is translated without a slogan.

import type { ContentPage } from "@/lib/content-blocks";

export const ABOUT_PAGE_EN: ContentPage = {
  path: "/en/about",
  title: "About us | CareConnect home physiotherapy",
  description:
    "CareConnect provides home physiotherapy and occupational therapy, planned by a rehabilitation medicine physician. The service operates under the licensed facility {CLINIC_NAME}, licence no. {FACILITY_NO}. Visits include Bangkok and Chiang Mai.",
  h1: "About CareConnect",
  parents: [],
  hasPlaceholder: false,
  blocks: [
    {
      t: "p",
      segs: [
        "CareConnect is a home physiotherapy and occupational therapy service. Every case is planned by a rehabilitation medicine physician. It is operated by {LEGAL_NAME}, under a medical facility registered with the Ministry of Public Health as {CLINIC_NAME}.",
      ],
    },
    {
      t: "p",
      segs: ["We have cared for more than 400 families over 3 years, in 22 provinces."],
    },
    { t: "h2", text: "From the person who started CareConnect" },
    {
      t: "p",
      segs: [
        "As a physician, I have seen how much physiotherapy can matter for a person's daily life. I started CareConnect while working in the rehabilitation department at Grosshadern Hospital in Munich, Germany, and at Astley Ainslie Hospital, an NHS Scotland hospital in Edinburgh, United Kingdom, which focuses on rehabilitation after stroke. I wanted to bring the approach I had learned into rehabilitation services in Thailand.",
      ],
    },
    {
      t: "p",
      segs: [
        "The problem I kept seeing was people going home and not continuing rehabilitation, even though the early period after leaving hospital is an important time, when the body has a greater chance to regain ability than it does later. Talking with families, I heard the same difficulties: they could not manage the trip to hospital, adult children had to work and could not take a whole day off several times a week, and moving someone who could not yet walk was exhausting, not only for the family but for the person, who might wait at the hospital most of the day and train for only a short time. A long stay in a care centre worried some families too, because they would not be nearby, and the person would be in an unfamiliar place.",
      ],
    },
    {
      t: "p",
      segs: [
        "I believe recovery goes better in a place the person knows, and home is that place. In hospital, many people say they want to go home. CareConnect exists so that going home can still mean rehabilitation that continues, and the hope of returning to daily life.",
      ],
    },
    {
      t: "p",
      segs: [
        "CareConnect started from a simple aim: to take careful rehabilitation to the person's home.",
      ],
    },
    {
      t: "p",
      segs: ["นพ.สุวินัย จิระบุญศรี (Dr. Suvinai Jiraboonsri), licence ว.78040"],
      style: "signature",
    },
    {
      t: "p",
      segs: ["Physician responsible for quality of care, and founder of CareConnect"],
      style: "signature",
    },
    { t: "h2", text: "What we hold to" },
    {
      t: "cards",
      items: [
        {
          title: "A physician assesses every case",
          text: "A rehabilitation medicine physician assesses the person, sets goals, and chooses a programme with the family before training starts.",
        },
        {
          title: "Goals you can see",
          text: "We train so the person can get back to things that matter in daily life, such as getting out of bed without help, or walking to the bathroom without help. Completing a set number of sessions is not the goal.",
        },
        {
          title: "We say so if it is not a fit",
          text: "If the assessment shows that rehabilitation at home is not suitable, we tell the family and suggest an option that fits better.",
        },
        {
          title: "The family is part of the team",
          text: "We show the family how to help with practice and care on the days the therapist does not visit.",
        },
      ],
    },
    { t: "h2", text: "Our team", id: "team" },
    { t: "team" },
    { t: "h2", text: "How quality is looked after" },
    {
      t: "p",
      segs: [
        "A rehabilitation medicine physician reviews the physiotherapist's notes after the first session, adjusts the plan when needed, and reviews the result near the end of the programme.",
      ],
    },
    {
      t: "p",
      segs: [
        "The physician responsible for quality of care reviews clinical records, and makes occasional spot-check home visits in Bangkok and nearby provinces.",
      ],
    },
    {
      t: "p",
      segs: ["The physiotherapist checks blood pressure, pulse and blood oxygen before every session."],
    },
    {
      t: "p",
      segs: [
        "Before the service starts, the team explains to the person, or someone acting for them: why the service is being offered, the steps and how long they take, side effects and complications that can occur, other options, what may happen if they do not take up the service, what to do before and after, and the full cost. They sign consent after that explanation.",
      ],
    },
    { t: "h2", text: "The licensed facility" },
    {
      t: "dl",
      items: [
        { label: "Facility name", value: ["{CLINIC_NAME}"] },
        { label: "Medical facility licence no.", value: ["{FACILITY_NO}"] },
        {
          label: "Operated by",
          value: ["{LEGAL_NAME} (company registration no. {COMPANY_NO})"],
        },
        { label: "Address", value: ["{ADDRESS}"] },
        { label: "Telephone", value: [{ text: "{TEL}", href: "tel:{TEL}" }] },
        { label: "Email", value: [{ text: "{EMAIL}", href: "mailto:{EMAIL}" }] },
        { label: "LINE", value: [{ text: "{LINE_ID}", href: "{LINE_URL}" }] },
      ],
    },
    {
      t: "p",
      segs: [
        "Every service is at the person's home. The office is not open for walk-in sessions. The registered address is 32 Rewadee Road, Talat Khwan, Mueang Nonthaburi, Nonthaburi 11000.",
      ],
    },
    {
      t: "closing",
      heading: "Let a physician assess first, then decide",
      cta: ["form", "line"],
    },
  ],
};
