// English homepage, programmes and process. Translated from lib/homepage-content.ts,
// lib/programmes.ts and lib/process-steps.ts. Prices stay as {TOKENS}.

import type { Programme } from "@/lib/programmes";
import type { ProcessStep } from "@/lib/process-steps";

export const HOME_META_EN = {
  title: "Home Physiotherapy in Bangkok, Doctor-Planned",
  description:
    "Physiotherapy at home in Bangkok for older adults, after surgery, bedridden patients and stroke. Planned by a rehabilitation doctor. First step 1,500 THB.",
};

export const HERO_EN = {
  h1: "Home physiotherapy in Bangkok, planned by a rehabilitation doctor",
  // Live Thai hero is three points, then the area line, then the offer.
  points: [
    "A rehabilitation doctor sets the goals for every case",
    "They review and adjust the plan with the physiotherapist through the programme",
    "The team reports progress during the programme, so the family can see changes they can point to",
  ],
  body: [
    "We visit homes in 22 provinces, including Bangkok and nearby provinces.",
    "Let a physician assess before you decide. There is no commitment to buy a programme afterwards.",
    "",
  ],
  ctaPrimary: "Book a first session",
  ctaLine: "Message the team on LINE",
  caption:
    "Sample image used for publicity. Not an actual care provider or patient.",
};

export const TRUST_EN = {
  items: [
    [
      "A medical facility registered with the Ministry of Public Health",
      "Under เวชการคลีนิกเวชกรรม, licence no. 12101007245",
    ],
    ["A rehabilitation doctor plans every case"],
    ["Every physiotherapist and occupational therapist is licensed"],
    ["More than 400 families cared for over 3 years"],
  ],
  reviewLinks: ["Read reviews on Google", "Read reviews on Facebook"],
  families: (n: number, years: number) =>
    `More than ${n} families cared for over ${years} years`,
  licence: (clinic: string, no: string) => `Under ${clinic}, licence no. ${no}`,
  aria: "Why families use CareConnect",
};

export const CONCERNS_EN = {
  heading: "Before choosing home physiotherapy, families often worry about these things",
  cards: [
    {
      q: '"If we start training, how will we know it is actually helping?"',
      a: [
        "Every case starts with goals set with a rehabilitation medicine physician. The goals are things you can see in daily life, such as getting out of bed without help, walking to the bathroom without help, or sitting steadily enough to eat. The aim is not simply to complete 10 sessions. The physician chooses the programme that matches those goals, together with the family, and reviews the result again near the end of the programme.",
      ],
    },
    {
      q: '"Will the exercises suit my parent\'s other conditions?"',
      a: [
        "Each person has different medical factors. Someone with high blood pressure needs the effort of training kept in check. Someone with chronic kidney disease needs work on the larger muscles, to limit loss of muscle. The rehabilitation medicine physician uses these factors to plan before training starts. The physiotherapist then follows a plan made for that person, not a fixed programme.",
      ],
    },
    {
      q: '"If training is not helping, who will notice, and who will change the plan?"',
      a: [
        "After the first session, the physician reviews the physiotherapist's notes, to see whether what was found at home matches the assessment. During the programme, if progress is not what was expected, or a medical problem comes up, the physician talks with the family again and adjusts the plan. Training does not simply continue unchanged with no one reviewing it.",
      ],
    },
    {
      q: '"Who is coming to the house, and can we trust them?"',
      a: [
        "Every physiotherapist and occupational therapist holds a professional licence. We send someone whose experience matches the person's condition, and we can include both a physiotherapist and an occupational therapist in one programme if the person needs both.",
        "The quality-oversight physician also reviews the clinical records, and makes occasional spot-check home visits in Bangkok and nearby provinces.",
      ],
    },
    {
      q: '"What if a health problem comes up during training?"',
      a: [
        "The physiotherapist checks blood pressure, pulse and blood oxygen before every session, and brings medical equipment to the home. If a medical problem comes up during the programme, a physician gives an opinion and the training plan is adjusted.",
      ],
    },
    {
      q: '"I am worried we will have to pay for the whole programme before we know it fits."',
      a: [
        "A physician assesses the person before the family decides to buy a programme. The assessment and first session are {DEPOSIT} THB. If it is not a fit, you can stop, with no commitment.",
        "During the programme you can ask for a different physiotherapist. If training has to stop for a necessary reason, such as a hospital stay, a move, or a health condition that makes training unsuitable, unused sessions are not forfeited.",
        "If the assessment shows that rehabilitation at home is not suitable, we tell the family directly and suggest an option that fits better.",
      ],
    },
  ],
};

export const PROCESS_EN = {
  heading: "How the service works",
  subtitle:
    "A physician plans, a physiotherapist trains at home, and they review the result together through the programme.",
  // Swallowing step 2 is an occupational therapist, so this page must not say physiotherapist.
  swallowingSubtitle:
    "A physician plans, a therapist trains at home, and they review the result together through the programme.",
  bracket: "Assessment and first session {DEPOSIT} THB",
  decision: "The family decides here whether to continue",
  legendAria: "Colour by profession",
  legend: [
    { key: "doctor" as const, label: "Physician" },
    { key: "therapist" as const, label: "Physiotherapist" },
    { key: "therapist" as const, label: "Occupational therapist" },
  ],
  loop: "The physician can adjust the plan",
};

export const PROCESS_STEPS_EN: ProcessStep[] = [
  {
    label: "Step 1",
    role: "doctor",
    roleLabel: "Physician",
    location: "By telemedicine",
    title: "Assess and choose a programme",
    description: "The physician talks with the family by video call, and you set goals together.",
  },
  {
    label: "Step 2",
    role: "therapist",
    roleLabel: "Physiotherapist",
    location: "At home",
    title: "Assessment and first session at home",
    description: "{DEPOSIT} THB, then the family decides whether to continue.",
  },
  {
    label: "Step 3",
    role: "doctor",
    roleLabel: "Physician",
    location: null,
    title: "Review and adjust the plan",
    description: "The physician adjusts the plan from what the therapist found at home.",
  },
  {
    label: "Step 4",
    role: "therapist",
    roleLabel: "Therapist",
    location: "At home",
    title: "Ongoing training",
    description: "Training follows the goals, and the family is shown how to keep practising.",
    loop: true,
  },
  {
    label: "Step 5",
    role: "doctor",
    roleLabel: "Physician",
    location: "By video call",
    title: "Review near the end of the programme",
    description:
      "The physician looks at how far the person has come toward the goals, and suggests the next step.",
  },
];

export const PROGRAMMES_SECTION_EN = {
  heading: "Home physiotherapy programmes by goal",
  intro:
    "There is not one course for everyone. People are at different points in recovery, so there are 5 programmes built around goals. Every programme is 10 sessions. A rehabilitation medicine physician helps the family choose the programme that fits, and the plan is adjusted through the programme as the person is reassessed.",
  fitLabel: "A fit for",
  trainLabel: "What the training covers",
  closing:
    "Not sure which programme fits? The physician helps assess and choose, together with the family, at the first assessment.",
  cta: "Book a first session",
};

export const PROGRAMMES_EN: Programme[] = [
  {
    n: 1,
    name: "Starting rehabilitation",
    summary: "Build strength and ease stiff joints",
    suitableFor: [
      "People who are bed-bound or move very little, and are at risk of stiff joints and muscle wasting",
      "People with weak muscles or muscles that are tight",
      "People with Parkinson's disease",
      "People who need to keep joint flexibility and the ability to do basic daily tasks",
    ],
    training: [
      "Move the arms, legs and joints, to keep movement and limit stiffness",
      "Build strength where muscles are weak",
      "Ease pain and muscle tightness with ultrasound and hot or cold packs",
      "Electrical stimulation for weak muscles, when the assessment supports it",
      "Practise rolling, transferring, and sitting up in bed",
      "Practise sitting balance and reaching for objects",
      "Show the carer how to continue at home, to prepare for the next step",
    ],
    icon: "bed",
  },
  {
    n: 2,
    name: "Basic self-care",
    summary: "Getting up, sitting, transferring, and basic daily tasks",
    suitableFor: [
      "People who cannot yet fully transfer from bed to chair, or sit up, on their own",
      "People who can sit, but still need help to eat, dress, or move",
      "People whose arm or hand is weak enough to affect self-care",
    ],
    training: [
      "Practise sitting balance, sitting up, and transferring between bed and chair",
      "Practise basic tasks such as eating and dressing",
      "Practise using the arm and hand to pick up things needed in daily life",
      "Show the carer how to position and help in a suitable way",
      "Summarise progress and set a plan for what to practise next",
    ],
    icon: "sitStand",
  },
  {
    n: 3,
    name: "Walking at home",
    summary: "Standing, balance, and walking in the real home",
    suitableFor: [
      "People who are starting to stand or take steps, but still need someone to hold them, have poor balance, or are at risk of falling",
      "People whose walking has changed, such as dragging a leg, a knee that locks back, or uneven weight",
      "People who need to practise a walking aid, such as a cane or a walker",
      "People who need to practise walking in the real home, including stairs",
    ],
    training: [
      "Assess muscle strength, balance, how weight is taken, and the way the person walks",
      "Build muscle strength, and ease tightness where muscles are stiff",
      "Practise standing up, standing balance, and shifting weight from side to side",
      "Practise a walking aid that matches the person's ability",
      "Practise step control, turning, moving around obstacles, and stairs, as the person is ready",
      "Electrical stimulation for weak leg muscles, when the assessment supports it",
    ],
    icon: "walk",
  },
  {
    n: 4,
    name: "Further self-care",
    summary: "Getting back to daily tasks with more ease",
    suitableFor: [
      "People who can already do basic tasks, but slowly, or still with help",
      "People who are limited in using the arm and hand, such as gripping, using a spoon, or fastening buttons",
      "People who want to practise tasks at home, such as simple food preparation, organising things, or light housework",
      "People who want more confidence and less reliance on a carer",
    ],
    training: [
      "Practise control of the arm, hand and fingers, so gripping and using tools is easier",
      "Practise personal tasks such as using a spoon, dressing, buttons, and hygiene",
      "Practise tasks with several steps, such as simple food preparation and organising things",
      "Practise planning and ordering the steps of an activity",
      "Suggest equipment and changes at home so tasks are easier and the risk is lower",
      "Set a way for the carer to practise with the person, and adjust activities as ability changes",
    ],
    icon: "hand",
  },
  {
    n: 5,
    name: "Thinking skills for daily life",
    summary: "Memory, attention and planning",
    suitableFor: [
      "People after a stroke who have trouble with memory and thinking, such as forgetting easily, shorter attention, slower thinking, or difficulty planning daily tasks",
      "Older adults who are starting to forget, lose attention, or become confused more easily",
      "Older adults who want to keep practising memory, attention and thinking",
    ],
    training: [
      "Assess memory, attention, planning and problem-solving",
      "Practise with familiar activities, such as remembering objects, following steps, and ordering the day's tasks",
      "Practise decisions and handling everyday situations",
      "Suggest memory aids and ways to order what needs doing each day",
      "Set practice to continue at home, matched to the person's ability",
    ],
    icon: "brain",
  },
];

export const INCLUSIONS_EN = {
  heading: "What every programme includes",
  intro: "Training at home. No travel, no waiting room, and no one at home has to take a day off to go with them.",
  groups: [
    {
      title: "From the rehabilitation medicine physician",
      items: [
        "Assessment, goals, and choosing a programme with the family by telemedicine, before training starts",
        "A review of the notes after the first session, and a plan adjusted to what the home is actually like",
        "A talk with the family to adjust the plan when there is a medical problem, or progress is not as expected",
        "A review of the result, and a suggestion for what comes next, near the end of the programme",
        "A medical certificate can be issued",
      ],
    },
    {
      title: "From the physiotherapist or occupational therapist",
      items: [
        "10 home visits, 60 minutes each, with one person for the whole hour",
        "Blood pressure, pulse and blood oxygen checked before every session",
        "A therapist whose experience matches the person's condition",
        "Physiotherapy and occupational therapy can be combined in one programme if the person needs both",
      ],
    },
    {
      title: "Medical equipment brought to the home",
      items: [
        "Blood pressure monitor, fingertip oxygen meter, electrical stimulator, chest percussion device, portable ultrasound, and hot or cold packs",
        "Used when the physician and therapist judge them necessary, at no extra charge",
      ],
    },
    {
      title: "For the family",
      items: [
        "A programme to continue at home on days the therapist does not visit",
        "The family is shown how to help with practice and how to move the person safely",
      ],
    },
    {
      title: "Flexibility",
      items: [
        "Payment can be split",
        "You can ask for a different therapist",
        "Unused sessions are not forfeited if training has to stop for a necessary reason",
      ],
    },
  ],
  callout: "The therapist visits 10 times. The person can keep practising every day.",
  price: "Every programme is {PRICE} THB",
  pricingLink: {
    text: "See the fees",
    rest: ", payment, and refunds",
    href: "/en/pricing",
  },
  priceNote:
    "The price includes everything above and the therapist's travel. There is no other charge unless it has been explained and the family has agreed first.",
  firstStepHeading: "Before you buy a programme, a physician can assess first",
  firstStepIntro: "The assessment and first session are {DEPOSIT} THB. That includes",
  firstStepItems: [
    "An assessment by a rehabilitation medicine physician by telemedicine, and choosing a programme with the family",
    "An assessment and first session with a physiotherapist at home (10–15 minutes of assessment, then 60 minutes of training)",
  ],
  balance:
    "If it is a fit, the remaining {BALANCE} THB is paid so training can continue to 10 sessions. If it is not a fit, you can stop after the first session. There is no commitment.",
  cta: "Book a first session",
  coverageHeading: "About health cover",
  coverage:
    "CareConnect is a private service. Universal Coverage, Social Security and civil-servant benefits generally do not cover home physiotherapy from a private provider. Families who want to use a benefit should ask their hospital first. For private health insurance, the team can explain which documents are used for a claim before the service starts.",
};

// Homepage block matches the live short course summary, not the full groups.
export const INCLUSIONS_HOME_EN = {
  heading: "Course details and fees",
  includedLabel: "Included in the programme",
  summary: [
    "A rehabilitation doctor plans, reviews and assesses through the programme",
    "A therapist visits the home 10 times, 60 minutes each",
    "Medical equipment used during training, at no extra charge",
    "A home programme, and the family is shown how to help",
    "Payment can be split, you can change therapist, and unused sessions are not forfeited",
  ],
  priceLabel: "Fees",
  priceRows: [
    {
      label: "First visit: physician assessment + home session",
      note: "No commitment to buy a programme afterwards",
      amount: "{DEPOSIT}",
    },
    {
      label: "If training continues: 9 more sessions",
      note: "Can be split into 3 payments of {INSTALMENT} THB",
      amount: "{BALANCE}",
    },
  ],
  priceTotal: { label: "Full programme, 10 sessions", amount: "{PRICE}" },
  priceIncludes:
    "No other charges apply, apart from the short-notice fee explained on our pricing page.",
  pricingLink: {
    text: "See the fees",
    rest: ", payment and refunds",
    href: "/en/pricing",
  },
};

export const CONDITION_LINKS_EN = {
  heading: "People we see",
  items: [
    { label: "People after a stroke", href: "/en/stroke-rehab-at-home" },
    {
      label: "Older adults with weakness or a risk of falls",
      href: "/blog/home-physiotherapy-elderly",
    },
    { label: "People after hip or knee surgery", href: "/en/post-surgery-rehab-at-home" },
    { label: "People with Parkinson's disease", href: "/en/parkinsons-rehab-at-home" },
    { label: "People who are bed-bound", href: "/en/bedbound-rehab-at-home" },
    { label: "People with swallowing difficulty", href: "/en/swallowing-therapy-at-home" },
    { label: "Memory or attention", href: "/en/cognitive-rehab-at-home" },
  ],
};

export const TEAM_COPY_EN = {
  heading: "Our physicians and home physiotherapists",
  ptHeading: "Physiotherapists",
  quality:
    "CareConnect physiotherapists and occupational therapists are reviewed regularly by the Care Quality Assurance team.",
  licencePrefix: "Licence",
  hoursPrefix: "Available",
  years: (n: number) => `${n} years in practice`,
  areaAria: "Areas visited",
  doctors: {
    "dr-jiraporn": {
      name: "พญ.จิราภรณ์ ตั้งกฤษณขจร (Dr. Jiraporn Tangkritsanakajon)",
      title: "Rehabilitation medicine physician at CareConnect",
      hours: "Monday–Friday, 15:00–18:00",
      jobTitle: "Rehabilitation medicine physician at CareConnect",
      details: [
        "Doctor of Medicine, Srinakharinwirot University (SWU)",
        "Rehabilitation medicine, Chulalongkorn University",
        "Currently works at Queen Savang Vadhana Memorial Hospital, Si Racha",
      ],
    },
    "dr-suvinai": {
      name: "นพ.สุวินัย จิระบุญศรี (Dr. Suvinai Jiraboonsri)",
      title: "Quality-oversight physician: Dr. Suvinai Jiraboonsri",
      hours: "Monday–Friday, 9:00–19:00",
      jobTitle: "Quality-oversight physician",
      details: [] as string[],
    },
  },
  pts: {
    "ศิริภรณ์ สมบูรณ์": {
      name: "ศิริภรณ์ สมบูรณ์ (Siriporn Somboon)",
      provinces: ["Bangkok and nearby provinces"],
    },
    "มีน พรหมมนตรี": {
      name: "มีน พรหมมนตรี (Mean Phrommontri)",
      provinces: ["Bangkok", "Nonthaburi"],
    },
    "จิรวัฒน์ ดวงอินทร์": {
      name: "จิรวัฒน์ ดวงอินทร์ (Jirawat Duang-in)",
      provinces: ["Nakhon Ratchasima"],
    },
    "ชัยอนันต์ บังจันทร์": {
      name: "ชัยอนันต์ บังจันทร์ (Chaianan Bangchan)",
      provinces: ["Chonburi"],
    },
  },
};

export const FAQ_SECTION_EN = {
  heading: "Common questions about home physiotherapy",
};

export const HOME_FAQS_EN: { q: string; a: string[]; link?: { text: string; href: string } }[] = [
  {
    q: "How soon can we start?",
    a: [
      "A first assessment can usually be arranged within 24 hours of contacting the team, depending on the area and the therapists' schedule at the time.",
    ],
  },
  {
    q: "After training, how will we know it has actually helped?",
    a: [
      "Every case starts with goals set with a rehabilitation medicine physician. The goals are things the family can point to in daily life, such as getting out of bed without help, walking to the bathroom without help, or sitting steadily enough to eat. It is not only about completing 10 sessions. The physician chooses the programme that matches those goals, together with the family, and reviews the result again near the end of the programme.",
    ],
  },
  {
    q: "Who comes to the home, and can we trust them?",
    a: [
      "Every physiotherapist and occupational therapist holds a professional licence. We send someone whose experience matches the person's condition, and we can include both a physiotherapist and an occupational therapist in one programme if the person needs both.",
      "The quality-oversight physician also reviews the clinical records, and makes occasional spot-check home visits in Bangkok and nearby provinces.",
    ],
  },
  {
    q: "What if a health problem comes up during training?",
    a: [
      "The physiotherapist checks blood pressure, pulse and blood oxygen before every session, and brings medical equipment to the home. If a medical problem comes up during the programme, a physician gives an opinion and the training plan is adjusted.",
    ],
  },
  {
    q: "What happens at the first session?",
    a: [
      "Before the service starts, the team explains the steps and the person, or someone acting for them, signs a consent form. The physiotherapist then assesses for about 10–15 minutes and trains for another 60 minutes. Because paperwork is done at the first visit, the family should allow about an hour and a half. Later visits take 1 hour.",
    ],
  },
  {
    q: "What should we prepare at home?",
    a: [
      "The family only needs the personal equipment the person already uses, such as a walker, a cane, a wheelchair, or a support belt. The physiotherapist brings the medical equipment.",
    ],
  },
  {
    q: "How many times a week should we train?",
    a: [
      "3–5 times a week is the usual suggestion, depending on the goals, the person's condition, and what suits the family. The physician and physiotherapist recommend a frequency after the assessment.",
    ],
  },
  {
    q: "Can we postpone or cancel a visit?",
    a: [
      "You can postpone a visit by telling us at least 1 day before the appointment. If a health problem comes up suddenly, you can cancel on the day by telling us at least 1 hour before. If a visit is cancelled at short notice without a necessary reason, or the person misses the appointment, more than twice, then from the third time there may be a travel charge of 500 THB, and only if the therapist has already set out.",
    ],
  },
  {
    q: "Can we use Universal Coverage or Social Security?",
    a: [
      "They generally do not cover home physiotherapy from a private provider. Families who want to use a benefit should ask their hospital first.",
    ],
  },
];

export const BLOG_SECTION_EN = {
  heading: "Articles",
  subtitle: "By Dr. Suvinai, the company's physician",
  all: "All articles (Thai)",
};

export const CLOSING_EN = {
  heading: "Let a physician assess first, then decide",
  body: "An assessment by a rehabilitation medicine physician and a first session at home are {DEPOSIT} THB. If it is not a fit, you can stop, with no commitment.",
  ctaForm: "Send your details and the team will call back",
  ctaLine: "Message us on LINE",
};

export const HOME_SERVICE_EN = {
  name: "Home physiotherapy",
  serviceType: "Home physiotherapy",
  offerUnit: "sessions",
};
