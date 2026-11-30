// English pricing page. Translated from lib/pricing-page.ts.
// Prices are the same tokens as the Thai page.

import type { ContentPage } from "@/lib/content-blocks";

export const PRICING_PAGE_EN: ContentPage = {
  path: "/en/pricing",
  title: "Home physiotherapy fees in Bangkok | CareConnect",
  description:
    "Home physiotherapy fees. A physician's assessment and the first session are {DEPOSIT} THB. A 10-session programme is {PRICE} THB, including travel and equipment. Payment can be split. Refund terms are on this page.",
  h1: "Home physiotherapy fees",
  parents: [],
  hasPlaceholder: false,
  blocks: [
    {
      t: "p",
      segs: [
        "Cost is something many families want to know before they decide, so this page sets it out. The price is the same for every programme, and we explain what is included before every payment.",
      ],
    },
    { t: "h2", text: "Start with the first session. You do not have to decide on the whole programme — {DEPOSIT} THB" },
    {
      t: "p",
      segs: [
        "Many families are not yet sure that rehabilitation at home will fit. You can start with an assessment and a first session, which includes",
      ],
    },
    {
      t: "ul",
      items: [
        ["An assessment by a rehabilitation medicine physician by telemedicine, and choosing a programme with the family"],
        ["An assessment and first session with a physiotherapist at home (10–15 minutes of assessment, then 60 minutes of training)"],
      ],
    },
    {
      t: "p",
      segs: [
        "If it does not feel right, you can stop after the first session. There is no commitment to buy a programme.",
      ],
    },
    { t: "cta", items: ["form"] },
    { t: "h2", text: "Home rehabilitation programme, 10 sessions — {PRICE} THB" },
    {
      t: "p",
      segs: [
        "Whichever programme the physician chooses, the price is the same for all 5: Starting rehabilitation, Basic self-care, Walking at home, Further self-care, and Thinking skills for daily life. That includes the swallowing and phlegm-clearing course (details on ",
        { text: "swallowing therapy at home", href: "/en/swallowing-therapy-at-home" },
        ").",
      ],
    },
    {
      t: "p",
      segs: [
        "The programme does not expire, but we recommend keeping the sessions close together, because continuity matters for rehabilitation.",
      ],
    },
    { t: "inclusions" },
    { t: "h2", text: "How payment works" },
    {
      t: "ul",
      items: [
        ["Pay {DEPOSIT} THB before the assessment and first session"],
        [
          "If you decide to continue, pay the remaining {BALANCE} THB. It can be split into 3 instalments of {INSTALMENT} THB, paid before sessions 2, 5 and 8, or paid by credit-card instalments under the bank's terms",
        ],
        ["Each payment comes with a receipt that states the service, the number of sessions, the amount, and the balance"],
        ["A visit is confirmed once payment has been received"],
      ],
    },
    { t: "h2", text: "You know the price from the start" },
    {
      t: "p",
      segs: [
        "The price you see already includes: the assessment by a physician in rehabilitation medicine, the therapist's travel, and the medical equipment used during training.",
      ],
    },
    {
      t: "p",
      segs: [
        "There is only one case where an extra charge can apply. If a visit is cancelled at short notice without a necessary reason, or the person misses the appointment, more than twice within 12 months, then from the third time there may be a travel charge of 500 THB, and only if the therapist has already set out.",
      ],
    },
    {
      t: "p",
      segs: ["Any other charge is made only after we have explained it and the family has agreed."],
    },
    { t: "h2", text: "If the programme has to stop part-way" },
    {
      t: "p",
      segs: ["We know that unexpected things happen. Unused sessions are not forfeited."],
    },
    {
      t: "p",
      segs: [
        "If there is a necessary reason, such as a hospital stay, a move, or a health condition that makes further training unsuitable, we refund the unused part. We deduct only the sessions that were actually provided.",
      ],
    },
    { t: "h2", text: "Medical certificates and insurance claims" },
    { t: "p", segs: ["A medical certificate can be issued, at no extra charge."] },
    {
      t: "p",
      segs: [
        "If the family wants to claim on private health insurance, tell the team before the service starts. The team will say which documents are needed.",
      ],
    },
    {
      t: "p",
      segs: [
        "Universal Coverage, Social Security and civil-servant benefits generally do not yet cover home physiotherapy from a private provider. Ask the hospital first, in case there is follow-up rehabilitation in the system the benefit can be used for.",
      ],
    },
    {
      t: "faq",
      heading: "Common questions about fees",
      id: "faq",
      items: [
        {
          q: "Why a programme of 10 sessions, rather than paying per session?",
          a: [[
            "Because the direction of rehabilitation is clearer when training continues. A 10-session programme lets the physician set goals, follow them, and review the result along the way. The family can still start with the first session, and can stop part-way under the terms above.",
          ]],
        },
        {
          q: "Does this price include travel?",
          a: [["Yes. There is no extra travel charge."]],
        },
        {
          q: "Do we have to buy extra equipment?",
          a: [[
            "No. The physiotherapist brings the medical equipment. The family only prepares personal items the person already uses, such as a cane, a walker, or a support belt.",
          ]],
        },
        {
          q: "Can we continue after 10 sessions?",
          a: [[
            "Yes. Near the end of the programme the physician reviews the result and suggests whether to continue, to reduce the frequency, or to move to a service that fits better. Another 10 sessions are the same fee, {PRICE} THB. If you want to plan more than 30 sessions, contact the team to ask about the fee.",
          ]],
        },
        {
          q: "Does the programme expire?",
          a: [[
            "No. It can be used until the 10 sessions are done. We still recommend keeping the sessions close together, because a long gap slows progress.",
          ]],
        },
      ],
    },
    {
      t: "p",
      segs: [
        "Still have a question about cost? Message the team on LINE, or start with the first assessment.",
      ],
    },
    { t: "cta", items: ["form", "line"] },
    { t: "form" },
  ],
};
