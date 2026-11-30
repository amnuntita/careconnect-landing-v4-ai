// English stroke page. Translated from lib/stroke-page.ts.
// Prices are 1,500 and 15,900 THB. The Thai "นาทีทอง" line is not carried over as a slogan.

import type { StrokeBlock, StrokeFaq } from "@/lib/stroke-page";

export const STROKE_META_EN = {
  title: "Stroke rehabilitation at home in Bangkok, after leaving hospital | CareConnect",
  description:
    "Home physiotherapy in Bangkok after a stroke, for weakness or paralysis, once the person has left hospital. Compares home, hospital, clinic and a rehabilitation centre, and how to choose what fits each person.",
  h1: "Stroke rehabilitation at home",
};

export const STROKE_BLOCKS_EN: StrokeBlock[] = [
  {
    t: "lede",
    text: "After a stroke, physiotherapy once the person has left hospital is an important part of regaining movement and daily activities, as far as is possible for that person. Families often ask whether to take them to a hospital, a clinic, a rehabilitation centre, or to rehabilitate at home. People differ, so the choice should look at what the person can do, the goals, how hard travel is, the support the family can give, and how complex the medical situation is.",
  },
  {
    t: "p",
    text: "For someone with weakness, paralysis, or weakness on one side who finds travel difficult, CareConnect provides physiotherapy at home, from sitting practice and transfers through to walking practice, with a physiotherapist and an occupational therapist, and an assessment and plan from a rehabilitation medicine physician, so the training has a goal and can be adjusted as the person changes.",
  },
  { t: "offer", text: "Start with a physician's assessment and a first home session, 1,500 THB" },
  {
    t: "cta",
    items: [
      { label: "Start with an assessment and first session, 1,500 THB", kind: "form" },
      { label: "Message the CareConnect team on LINE", kind: "line" },
    ],
  },
  { t: "note", text: "No commitment to buy a programme after the first assessment." },
  {
    t: "toc",
    label: "On this page",
    items: [
      { label: "Options after leaving hospital", id: "options" },
      { label: "Who home rehabilitation can suit", id: "who-fits" },
      { label: "Who may be better suited to a hospital or centre", id: "not-suitable" },
      { label: "How PT, OT, and speech or swallowing practice differ", id: "pt-ot" },
      { label: "When to start, and how often", id: "when-to-start" },
      { label: "How CareConnect home rehabilitation works", id: "how-it-works" },
      { label: "Fees", id: "cost" },
      { label: "Common questions", id: "faq" },
    ],
  },
  { t: "h2", id: "options", text: "What are the options for stroke rehabilitation after leaving hospital?" },
  {
    t: "p",
    text: "Once the acute illness has settled and the person has left hospital, rehabilitation can happen in several places: a hospital, a clinic, a rehabilitation centre, or at home.",
  },
  {
    t: "p",
    text: "The point is not to rank the options against each other. It is to choose the one that fits that person's limits, so training can continue, the effect can be seen in daily life, and they can get back to everyday activities.",
  },
  {
    t: "table",
    head: ["Option", "Who it can suit", "What it offers", "What to weigh"],
    rows: [
      [
        "Public hospital",
        "People who can travel, have someone to take them, and have health cover that includes it",
        "Lower cost, and several professions on the team",
        "Appointments and frequency depend on that hospital's system",
      ],
      [
        "Physiotherapy clinic",
        "People who can travel and want more flexibility in booking",
        "More choice of time and place",
        "Travel is required, and the family usually pays",
      ],
      [
        "At home",
        "People who find travel difficult, or who need to practise in the place they actually live",
        "No travel, practice in the real home, and the family can take part",
        "Someone has to judge first whether the condition is suitable for care at home",
      ],
      [
        "Rehabilitation centre or inpatient hospital",
        "People who need close care, and whose family cannot provide that at home",
        "Access to a team of several professions and closer supervision",
        "A stay in a facility, with its own admission criteria and fees",
      ],
      [
        "Care home for older adults",
        "Families who need help with everyday care",
        "Help with daily tasks and safety",
        "The amount of rehabilitation varies a great deal from place to place",
      ],
    ],
  },
  {
    t: "p",
    text: "Current guidance on stroke rehabilitation supports choosing the setting from the person's needs, goals and ability, including travel and the support the family can give.",
  },
  { t: "h3", text: "If the person can travel, and someone can take them regularly" },
  {
    t: "p",
    text: "A public hospital or a nearby physiotherapy clinic may be a suitable option, especially if the person can keep attending.",
  },
  {
    t: "p",
    text: "Families with health cover should ask their hospital first what rehabilitation is available after discharge, because that can reduce the cost a great deal.",
  },
  { t: "h3", text: "If travel is still difficult" },
  {
    t: "p",
    text: "Some people cannot yet walk on their own, need help to get into a car, or find that every trip out of the house takes several people and a lot of time.",
  },
  {
    t: "p",
    text: "When travel gets in the way, rehabilitation at home can make it easier to keep training going. The physiotherapist can also see what actually happens in daily life, such as",
  },
  {
    t: "ul",
    items: [
      "Getting out of bed",
      "Walking to the bathroom",
      "Stairs",
      "Moving from bed to a chair",
      "Using a walker or a cane inside the house",
      "Where furniture sits, and whether that raises the chance of a fall",
    ],
  },
  {
    t: "p",
    text: "The family can also learn how to help the person practise on days the physiotherapist does not visit.",
  },
  { t: "h3", text: "If the person needs intensive, complex rehabilitation" },
  {
    t: "p",
    text: "Some people are better suited to inpatient rehabilitation, especially when they need close care from several professions, or a high intensity of training.",
  },
  {
    t: "p",
    text: "The choice should be made for that person, from their medical needs and how complex the illness is.",
  },
  { t: "h3", text: "What about a care home?" },
  {
    t: "p",
    text: "Care homes differ in how much physiotherapy they provide. Some have a physiotherapist and a rehabilitation team. Others focus on help with daily tasks.",
  },
  {
    t: "p",
    text: "If someone after a stroke still has goals for recovery, ask clearly whether",
  },
  {
    t: "ul",
    items: [
      "There is a physiotherapist, an occupational therapist, or another profession",
      "How often training happens",
      "Whether rehabilitation goals are set",
      "Whether progress is reviewed",
    ],
  },
  {
    t: "p",
    text: "Help with daily tasks is not the same as physiotherapy with a specific training goal. Families should ask about these points before a move, so the chance to rehabilitate is not missed.",
  },
  { t: "h2", id: "who-fits", text: "Who can home stroke rehabilitation suit?" },
  {
    t: "p",
    text: "Rehabilitation at home can be a suitable option if the person's medical condition is stable and one of the following applies",
  },
  {
    t: "ul",
    items: [
      "Travel to a hospital or clinic is difficult",
      "They still need help to get up, stand, walk, or transfer",
      "Getting in and out of a car is a heavy burden for them and the family",
      "They need to practise activities that actually happen at home",
      "The family or carer wants to learn how to help with practice",
      "They want a service that can set rehabilitation goals and follow the result",
    ],
  },
  {
    t: "p",
    text: "An important part of training at home is that the physiotherapist sees the real environment.",
  },
  {
    t: "p",
    text: 'For example, a goal of "I want to walk better" can become a clearer goal: "walk from the bed to the bathroom at home using a walker, with one person helping."',
  },
  {
    t: "p",
    text: "When the goal is clear, the choice of what to practise, and the change the family can see, become clearer too.",
  },
  { t: "h2", id: "not-suitable", text: "Who may not be suited to rehabilitation at home?" },
  { t: "p", text: "Rehabilitation at home does not suit everyone." },
  {
    t: "p",
    text: "If the medical condition is not yet stable, there are complications that need close monitoring, or the person needs intensive care from a team of several professions, a hospital or a rehabilitation centre may fit better.",
  },
  {
    t: "p",
    text: "During the assessment, if the CareConnect team finds that the person should be cared for in a medical facility, or should see a physician in another field, the team will suggest that the family be referred to a service that fits. If there are other conditions that do not need a hospital stay, CareConnect's rehabilitation medicine physicians can help assess and plan care at home, with the person's safety in mind.",
  },
  {
    t: "p",
    text: "If the assessment shows that rehabilitation at home is not suitable, we tell the family directly and suggest an option that fits better.",
  },
  { t: "h2", id: "pt-ot", text: "How do PT, OT, and speech or swallowing practice differ?" },
  {
    t: "p",
    text: "Rehabilitation after a stroke is not only physiotherapy. A stroke can affect movement, use of the hands, communication, swallowing, thinking, and the ability to do daily tasks.",
  },
  { t: "p", text: "Each person may need a different profession." },
  { t: "h3", text: "Physiotherapy (PT)" },
  { t: "p", text: "Focuses on movement, such as" },
  {
    t: "ul",
    items: [
      "Rolling and getting out of bed",
      "Standing",
      "Balance",
      "Strength",
      "Walking",
      "Stairs",
      "Using a walking aid",
    ],
  },
  {
    t: "p",
    text: "For someone with a movement problem, PT is often an important part of rehabilitation.",
  },
  { t: "h3", text: "Occupational therapy (OT)" },
  { t: "p", text: "Focuses on getting back to activities that daily life needs, such as" },
  {
    t: "ul",
    items: [
      "Using the arm and hand",
      "Picking things up",
      "Eating",
      "Dressing",
      "Bathing",
      "Using the toilet",
      "Activities inside the home",
    ],
  },
  {
    t: "p",
    text: "An occupational therapist can also help assess and adapt activities or the home to the person's ability.",
  },
  { t: "h3", text: "Speech, language and swallowing rehabilitation" },
  {
    t: "p",
    text: "A stroke can make speech unclear, communication difficult, language hard to understand, or swallowing a problem.",
  },
  {
    t: "p",
    text: "This group should be assessed by someone with the knowledge and skill that matches the problem, especially if swallowing difficulty is suspected, because it can affect the safety of eating and drinking.",
  },
  {
    t: "p",
    text: "NICE guidance says stroke rehabilitation should involve several professions, and cover physiotherapy, occupational therapy, and speech and language rehabilitation, according to what each person needs. When choosing a place, families should ask about training across those professions, so one area is not left out.",
  },
  { t: "h3", text: "The rehabilitation medicine physician" },
  { t: "p", text: "A rehabilitation medicine physician looks across the whole of rehabilitation, for example" },
  {
    t: "ul",
    items: [
      "Assessing problems that affect recovery",
      "Helping set rehabilitation goals",
      "Planning treatment with the team",
      "Assessing complications such as stiffness or pain",
      "Judging when the plan should change, or when to refer on",
    ],
  },
  {
    t: "p",
    text: "Talking with a rehabilitation medicine physician before treatment helps rehabilitation stay organised, with results that can be looked at, and with training across the areas the person's medical needs call for. At CareConnect, every person is assessed, and a plan is made for them, by a rehabilitation medicine physician before physiotherapy and occupational therapy, so training follows that person's own capacity.",
  },
  { t: "h3", text: "Do acupuncture or massage help after a stroke?" },
  { t: "h4", text: "Acupuncture" },
  {
    t: "p",
    text: "There is research on acupuncture as an added treatment after stroke. It should not replace rehabilitation that practises the abilities and activities the person wants to return to.",
  },
  {
    t: "p",
    text: "If acupuncture is used, it should be treated as an addition, and it should not reduce the rehabilitation training that is needed.",
  },
  { t: "h4", text: "Massage" },
  {
    t: "p",
    text: "Massage may help some people feel more relaxed, or ease a feeling of tightness. It is not the main treatment for walking, using the arm, or doing daily tasks again.",
  },
  {
    t: "p",
    text: "The core of rehabilitation after a stroke is still practice that is tied to the person's goals, repeated at a suitable level, and adjusted to their ability.",
  },
  {
    t: "pageLink",
    text: "Read more about swallowing therapy at home on ",
    label: "swallowing therapy at home",
    href: "/en/swallowing-therapy-at-home",
  },
  { t: "h2", id: "when-to-start", text: "When should rehabilitation after a stroke start?" },
  {
    t: "p",
    text: "In general, rehabilitation should start when the person is ready and it is medically safe. It should not be delayed without a reason.",
  },
  {
    t: "p",
    text: "More of the change often happens in the first months after a stroke, and suitable rehabilitation from early on matters.",
  },
  {
    t: "p",
    text: "Passing the 6-month point does not mean the person has no further chance of improving.",
  },
  {
    t: "p",
    text: "Someone whose stroke was a long time ago may still benefit from rehabilitation, if there is a goal that can still be worked on, or if ability has dropped and they need to work on it again.",
  },
  {
    t: "p",
    text: "Canadian Stroke Best Practices says that people who need further rehabilitation can be considered for it at any point in recovery, if there is still a goal and they meet suitable treatment criteria.",
  },
  { t: "h3", text: "How many physiotherapy sessions a week?" },
  {
    t: "p",
    text: "Practising more often can help, but there is no single frequency that fits every person.",
  },
  { t: "p", text: "Frequency and intensity should be judged from" },
  {
    t: "ul",
    items: [
      "How severe the condition is",
      "The rehabilitation goals",
      "How much training the person can tolerate",
      "Fatigue",
      "Other medical problems",
      "How much the person can continue alone, or with the family",
    ],
  },
  {
    t: "p",
    text: "International guidance supports rehabilitation at a frequency and intensity that matches the person's needs. We usually suggest 3–5 times a week.",
  },
  {
    t: "p",
    text: "The frequency should start from an assessment, and only then is it set how often the person should have physiotherapy, and what to practise on days the physiotherapist is not there.",
  },
  { t: "h2", id: "how-it-works", text: "What is CareConnect stroke rehabilitation at home like?" },
  {
    t: "p",
    text: "Rehabilitation at home should not be only sending a physiotherapist for separate sessions, with no shared goal.",
  },
  {
    t: "p",
    text: "CareConnect is set up so a rehabilitation medicine physician helps plan, and the home physiotherapist applies that plan to the person's ability and the real home.",
  },
  { t: "p", text: "There are 5 main steps." },
  {
    t: "flow",
    text: "Physician assessment → set goals → the physiotherapist visits → follow and adjust the plan → review the result again",
  },
  { t: "h3", text: "1. Before starting — assessment by a rehabilitation medicine physician" },
  {
    t: "p",
    text: "The physician assesses by telemedicine, takes the history, the problems in daily life, and the goals of the person and the family.",
  },
  {
    t: "p",
    text: 'Rather than a broad aim such as "I want to walk better", the physicians try to set a goal that training can use, such as',
  },
  {
    t: "ul",
    items: [
      "Getting out of bed with less help",
      "Walking to the bathroom without help",
      "Walking without a tripod cane",
      "Sitting more steadily to eat",
      "Using the hand more to pick things up",
    ],
  },
  {
    t: "p",
    text: "These goals set the direction of training so it can be carried out, and so the change is easier to see.",
  },
  { t: "h3", text: "2. The physiotherapist assesses and trains at home" },
  {
    t: "p",
    text: "At the first visit, the physiotherapist or occupational therapist assesses movement and ability in the real situation, such as",
  },
  {
    t: "ul",
    items: [
      "Rolling",
      "Sitting",
      "Standing up",
      "Balance",
      "Transferring",
      "Walking",
      "Using a walking aid",
      "Limits of the home itself",
    ],
  },
  {
    t: "p",
    text: "Training then starts, following the rehabilitation medicine physician's plan and what the assessment found.",
  },
  { t: "h3", text: "3. The team reviews what the home assessment found" },
  {
    t: "p",
    text: "Notes from the visit show things a conversation may not fully capture, such as how much help the person actually needs, or what limits the home has.",
  },
  {
    t: "p",
    text: "If the new information changes the goals or the approach, the physicians can adjust the plan.",
  },
  { t: "h3", text: "4. During the programme — follow progress and adjust the plan" },
  {
    t: "p",
    text: "Physiotherapy after a stroke should be reviewed from time to time, so the plan can follow how the person is changing.",
  },
  {
    t: "p",
    text: "If the person is changing quickly, the difficulty of the training can be increased.",
  },
  {
    t: "p",
    text: "If progress is not as expected, or a medical problem comes up, the team can review the information, and the physician can talk with the family again by telemedicine about whether to adjust the plan or refer on.",
  },
  { t: "h3", text: "5. Near the end of the programme — review the result again" },
  {
    t: "p",
    text: "The physician looks at how far the person has come toward the goals that were set, and plans the next step with the family.",
  },
  {
    t: "ul",
    items: [
      "Some people are suited to continuing",
      "Some can reduce the frequency and have the family help more",
      "Some may need another profession, or a referral to a service that fits better",
    ],
  },
  { t: "h2", id: "difference", text: "How is CareConnect different from calling a physiotherapist to the house?" },
  { t: "h3", text: "The rehabilitation goal is specific" },
  {
    t: "p",
    text: "The goal for someone training with CareConnect is not to complete 10 sessions, or to do physiotherapy for 3 months.",
  },
  {
    t: "p",
    text: "It is a daily activity the person can actually do, such as looking after themselves, brushing their teeth, dressing, or walking without someone holding them. The rehabilitation medicine physician sets that goal with the family from the start, so physiotherapy does not continue with no destination.",
  },
  { t: "h3", text: "A rehabilitation medicine physician helps plan" },
  {
    t: "p",
    text: "The physician helps look at the whole picture and helps set the direction. The physiotherapist does not work apart from the person's medical information. The plan can take account of things that are specific to that person, such as how hard training should be for someone with high blood pressure, or working the larger muscles first for someone with chronic kidney disease, to limit loss of muscle. Those factors need a rehabilitation medicine physician who looks at several aspects together, so the plan can be detailed and matched to that person's body and medical situation.",
  },
  { t: "h3", text: "The plan is reviewed and adjusted" },
  {
    t: "p",
    text: "When the person's ability changes, or progress is not as expected, the information can be reviewed instead of continuing the same programme automatically.",
  },
  { t: "h3", text: "The therapist's experience matches the problem" },
  {
    t: "p",
    text: "CareConnect chooses physiotherapists and occupational therapists whose experience matches the person's condition. For a walking problem, we send a physiotherapist with experience in walking practice.",
  },
  {
    t: "p",
    text: "We can also combine a physiotherapist and an occupational therapist in one programme, so the person can work on more than one area without searching for several therapists.",
  },
  {
    t: "p",
    text: "CareConnect physiotherapists hold a licence from the Physical Therapy Council. Occupational therapists are registered as art-of-healing practitioners in occupational therapy with the Bureau of Sanatorium and Art of Healing, Ministry of Public Health. Everyone is reviewed regularly by the Care Quality Assurance team.",
  },
  { t: "h2", id: "start", text: "You can start without buying a programme immediately" },
  {
    t: "p",
    text: "We know that many families have not used home physiotherapy before, and may not yet be sure it fits the person or the family.",
  },
  { t: "p", text: "CareConnect suggests starting with the first step:" },
  { t: "offer", text: "Assessment and first session — 1,500 THB" },
  { t: "p", text: "That includes" },
  {
    t: "ul",
    items: [
      "An assessment by a rehabilitation medicine physician by telemedicine",
      "Initial goals and an outline of rehabilitation",
      "An assessment and first session with a physiotherapist at home (10–15 minutes of assessment, then 60 minutes of training)",
    ],
  },
  { t: "p", text: "After that, the family decides whether to continue with CareConnect." },
  {
    t: "p",
    text: "If it is not a fit, you do not have to buy a programme. There is no commitment.",
  },
  {
    t: "cta",
    items: [
      { label: "Start with an assessment and first session, 1,500 THB", kind: "form" },
      { label: "Message the team on LINE", kind: "line" },
    ],
  },
  { t: "h2", id: "cost", text: "Fees for rehabilitation at home" },
  { t: "h3", text: "10-session rehabilitation programme — 15,900 THB" },
  { t: "p", text: "Includes" },
  {
    t: "ul",
    items: [
      "10 home visits by a physiotherapist",
      "Assessment and planning by a rehabilitation medicine physician by telemedicine, before the programme",
      "Another physician's assessment near the end of the programme",
      "A review of the plan during the programme if there is a medical problem, or progress is not toward the goals",
    ],
  },
  { t: "h3", text: "Start with 1,500 THB" },
  { t: "p", text: "Covers the physician's assessment and the first home session." },
  {
    t: "p",
    text: "If you want to continue, the remaining 14,400 THB is paid so the service can run to 10 sessions. Payment can be split under the service terms.",
  },
  {
    t: "p",
    text: "If the assessment shows it is not suitable, you can stop after the first session. There is no commitment to buy a programme.",
  },
  { t: "h2", id: "coverage", text: "Can we use Universal Coverage, Social Security, or civil-servant benefits?" },
  {
    t: "p",
    text: "What a benefit covers, and the form of rehabilitation, depends on the benefit system, the hospital, and what is available in that area.",
  },
  {
    t: "p",
    text: "If you want to use a government benefit, ask the hospital first whether there is rehabilitation after discharge, a home visit, or a referral in the area.",
  },
  {
    t: "p",
    text: "CareConnect is a private service. If you want to know whether a benefit, health insurance, or a claim can be used in a particular case, ask the team before the service starts.",
  },
  {
    t: "blogLink",
    label: "Read more (Thai) about health cover after a stroke",
    slug: "stroke-after-discharge-guide",
    hash: "cost",
  },
  { t: "h2", id: "our-team", text: "Our team" },
  { t: "team" },
  { t: "h3", text: "Rehabilitation medicine physician" },
  { t: "p", text: "Assesses, sets goals, and follows the rehabilitation as a whole." },
  { t: "h3", text: "Physiotherapist" },
  { t: "p", text: "Assesses and trains movement, balance, standing, walking, and related activities." },
  { t: "h3", text: "Occupational therapist" },
  { t: "p", text: "Sees people who need work on the hands and daily tasks, following the care plan." },
  { t: "teamLink", label: "See the CareConnect team" },
  { t: "h2", id: "faq", text: "Common questions about stroke rehabilitation at home" },
  { t: "faq" },
  { t: "h2", id: "next-step", text: "If you are not yet sure which kind of rehabilitation to choose" },
  { t: "p", text: "The family does not have to decide to buy a programme at the first step." },
  {
    t: "p",
    text: "You can start with an assessment by a rehabilitation medicine physician, and a first home assessment and session by a physiotherapist, for 1,500 THB.",
  },
  {
    t: "p",
    text: "After the real situation has been seen, and the rehabilitation goal is clear, you can decide whether to",
  },
  {
    t: "ul",
    items: [
      "Continue training at home",
      "Use the service alongside a hospital or clinic",
      "Or move to another form of rehabilitation that fits better",
    ],
  },
  {
    t: "p",
    text: "The goal is not to fill the time or to add sessions for their own sake. It is to choose a form of rehabilitation that fits the person and that can actually be kept up.",
  },
  {
    t: "cta",
    items: [
      { label: "Start with an assessment and first session, 1,500 THB", kind: "form" },
      { label: "Send your details and the team will call back", kind: "form" },
      { label: "Message us on LINE", kind: "line" },
    ],
  },
  { t: "form" },
  { t: "h2", id: "references", text: "Medical references" },
  {
    t: "ul",
    items: [
      "NICE Guideline NG236 — Stroke rehabilitation in adults (2023). Guidance covering rehabilitation by several professions, training intensity, goal setting, family involvement, and planning after leaving hospital.",
      "Canadian Stroke Best Practices — Outpatient and Community-Based Rehabilitation. Covers outpatient rehabilitation, rehabilitation at home, care by several professions, treatment frequency, and considering a return to rehabilitation later.",
    ],
  },
  {
    t: "byline",
    author: "Written by: นพ.สุวินัย จิระบุญศรี (Dr. Suvinai Jiraboonsri), licence ว.78040",
    reviewer:
      "Medical review by: พญ.จิราภรณ์ ตั้งกฤษณขจร (Dr. Jiraporn Tangkritsanakajon), licence ว.56081, rehabilitation medicine physician",
    updatedLabel: "Last updated:",
  },
  {
    t: "disclaimer",
    text: "This page is general information about rehabilitation after a stroke. It cannot replace an individual assessment or advice from a clinician.",
  },
];

export const STROKE_FAQS_EN: StrokeFaq[] = [
  {
    q: "How soon after leaving hospital can home rehabilitation start?",
    a: [
      "It can start when the person's medical condition is stable.",
      "In general, rehabilitation should not stop without a reason after leaving hospital, because continuity of training matters for the result.",
      "If you are not sure the person is ready, a physician can assess before you start.",
    ],
  },
  {
    q: "The stroke was more than 6 months or a year ago. Can they still do physiotherapy?",
    a: [
      "Yes.",
      "More of the change often happens early after a stroke, but that does not mean there is no further change possible after 6 months.",
      "What matters is looking at the person's current limits, their goals, and whether ability can still improve. The physician helps assess this in detail.",
    ],
  },
  {
    q: "How many times a week should they train?",
    a: [
      "It depends on the person. We usually suggest 3–5 times a week.",
      "Frequency should be judged from the goals, severity, how much training they can tolerate, and how much they can continue alone or with the family.",
      "After the assessment, the team suggests a pattern and frequency that fits that person.",
    ],
  },
  {
    q: "Can someone who is bed-bound do physiotherapy at home?",
    a: [
      "Some people can, and may benefit from an assessment of movement, positioning, transfers, and what activities they can do.",
      '"Bed-bound" covers many levels, and the reasons someone cannot get up differ, so it should be assessed first which problems can be worked on, and whether there are medical precautions.',
    ],
  },
  {
    q: "The arm is not moving at all. Should they do physiotherapy?",
    a: [
      "They should be assessed first. The plan does not depend only on whether the arm moves.",
      "A physiotherapist or the rehabilitation team looks at muscle control, the joints, stiffness, sensation, pain, and other abilities together, before deciding what is suitable to practise.",
    ],
  },
  {
    q: "If they cannot speak, or have trouble swallowing, can a physiotherapist help?",
    a: [
      "Tell the team before you start. Problems with language, speech and swallowing may need assessment by someone with skill in that area.",
      "Swallowing in particular should not be approached by changing food or trying exercises without a suitable assessment.",
      "CareConnect has a swallowing course for swallowing and clearing phlegm, provided by an occupational therapist who works on that problem.",
    ],
  },
  {
    q: "What happens at the first physiotherapy session?",
    a: [
      "Before the service starts, the team explains the steps and the person, or someone acting for them, signs a consent form.",
      "The physiotherapist starts with an assessment, such as joint movement, strength, balance, standing up, transferring, or walking, depending on what the person can do. This takes about 10–15 minutes.",
      "Training that matches the assessment and the goals then runs for a full 60 minutes, such as moving joints, resisted muscle work, sitting or standing balance, and walking.",
      "Because the first visit includes paperwork and the assessment, the family should allow about an hour and a half. Later visits take 1 hour, which is the training time.",
    ],
  },
  {
    q: "What equipment do we need at home?",
    a: [
      "The family should usually prepare the personal equipment the person already uses, such as a walker, a cane, a wheelchair, or a support they already have.",
      "The physiotherapist brings what the assessment and the plan need. If something specific is required, the team tells the family in advance.",
    ],
  },
  {
    q: "Does a family member need to be there?",
    a: [
      "If possible, it helps a great deal if a carer or family member joins some of the session, especially when the person needs help through the day. The physiotherapist shows the family how to move or help.",
      "The family then understands what to help with, what to let the person try, and which activities can be continued in a suitable way.",
    ],
  },
  {
    q: "Which areas do you visit?",
    a: [
      "CareConnect currently visits 22 provinces, including Bangkok, nearby provinces, and Chiang Mai among the other provinces.",
      "A therapist's area can differ from one period to the next. You can send the subdistrict or district on LINE and the team will check before a visit is booked.",
    ],
  },
  {
    q: "Are the physiotherapists licensed?",
    a: [
      "Yes. Physiotherapists and occupational therapists who work with CareConnect hold the licence required by law, and CareConnect is registered as a medical facility (under the facility name เวชการคลีนิกเวชกรรม) with the Ministry of Public Health.",
    ],
  },
  {
    q: "If the physiotherapist and the person do not get on, can we change?",
    a: [
      "Yes. The relationship and communication between the person, the family and the therapist affect whether training continues. If it is not a fit, tell the team and a change can be considered.",
    ],
  },
  {
    q: "If we have to stop part-way, do we lose all the money?",
    a: [
      "If there is a necessary reason, such as a hospital stay, a move, or a health condition that makes further training unsuitable, CareConnect refunds the unused part of the service. Only the service already provided is charged, under the company's terms.",
    ],
  },
  {
    q: "Can we postpone or cancel a visit?",
    a: [
      "You can postpone a visit by telling us at least 1 day before the appointment.",
      "If a health problem comes up suddenly, you can cancel on the day by telling us at least 1 hour before.",
      "If a visit is cancelled at short notice without a necessary reason, or the person misses the appointment, more than twice, then from the third time there may be a travel charge of 500 THB, and only if the therapist has already set out.",
    ],
    link: {
      label: "Read the full terms on postponing a visit and refunds (Thai)",
      raw: "[อ่านเงื่อนไขการเลื่อนนัดและการคืนเงินฉบับเต็ม] → /terms (รอการตรวจสอบทางกฎหมายก่อนเปิดใช้งาน)",
    },
  },
  {
    q: "Are there reviews from families who have used the service?",
    a: ["Yes. You can read what families have written about CareConnect on Google and Facebook."],
    link: {
      label: "Read reviews from families",
      raw: "[อ่านรีวิวจากผู้ใช้บริการ] → ต้องการ URL",
    },
  },
];
