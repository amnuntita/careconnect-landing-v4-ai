// English condition pages. Translated from lib/service-pages.ts.
// Internal links point at /en. Blog links stay on the Thai posts.

import type { ContentPage } from "@/lib/content-blocks";

const DISCLAIMER =
  "This page is general information. It cannot replace an individual assessment by a clinician.";

export const BEDBOUND_PAGE_EN: ContentPage = {
  path: "/en/bedbound-rehab-at-home",
  title: "Home physiotherapy for people who are bed-bound, planned by a physician | CareConnect",
  description:
    "Home physiotherapy for people who are bed-bound in Bangkok and nearby provinces. Practice sitting and transferring, and limit stiff joints and pressure sores, with the family shown how to help. Planned by a rehabilitation medicine physician. Assessment and first session {DEPOSIT} THB.",
  h1: "Home physiotherapy for people who are bed-bound",
  parents: [],
  hasPlaceholder: false,
  blocks: [
    {
      t: "p",
      segs: [
        "Many families ask whether someone who is bed-bound can still do physiotherapy, and what that would involve. They can, and the training does more than many families expect. It is not only a little movement. It is there to limit stiff joints, lower the chance of pressure sores, and practise sitting and transferring, which makes the day easier for the person and for the people caring for them.",
      ],
    },
    {
      t: "p",
      segs: [
        "CareConnect sends a physiotherapist and an occupational therapist to train at home. A rehabilitation medicine physician assesses and plans before training starts. The person does not have to be taken to hospital.",
      ],
    },
    { t: "cta", items: ["form", "line"] },
    { t: "h2", text: "Who it is for" },
    {
      t: "ul",
      items: [
        ["People who stay in bed or move very little, after a stroke, a serious illness, or a long hospital stay"],
        ["People with weak muscles or muscles that are tight, and a risk of stiff joints and muscle wasting"],
        ["People with Parkinson's disease at a stage when they move very little"],
        ["Families who want to learn how to roll, position, and move the person safely"],
      ],
    },
    { t: "h2", text: "What the training covers" },
    {
      t: "ul",
      items: [
        ["Moving the arms, legs and joints, to keep the range of movement and limit stiffness"],
        ["Building strength where muscles are weak"],
        ["Practising rolling, sitting up in bed, and sitting balance at the edge of the bed"],
        ["Practising a transfer from bed to a chair or wheelchair, when the person is ready"],
        ["Easing pain and muscle tightness with ultrasound and packs, as the assessment supports"],
        ["Electrical stimulation for weak muscles, as the assessment supports"],
        ["A chest percussion device to help loosen phlegm, when there is a lot of it"],
        ["Showing the family how to roll, position, reduce the chance of pressure sores, and move the person without pulling the weaker arm"],
      ],
    },
    {
      t: "p",
      segs: [
        "Most people in this group start with the starting-rehabilitation programme. When sitting is steadier, they move on to basic self-care. The physician chooses the programme with the family at the first assessment.",
      ],
    },
    { t: "h2", text: "Why a physician helps plan" },
    {
      t: "p",
      segs: [
        "Most people who are bed-bound have several other conditions. Training has to take account of blood pressure, the heart, kidney disease, swallowing, and the risk of choking. A rehabilitation medicine physician uses these factors to plan before training starts, reviews the plan after the first session, and adjusts it if a medical problem comes up during the programme.",
      ],
    },
    {
      t: "p",
      segs: ["The physiotherapist checks blood pressure, pulse and blood oxygen before every session."],
    },
    { t: "process", heading: "Steps and fees" },
    {
      t: "p",
      segs: [
        "The assessment and first session are {DEPOSIT} THB. If it is a fit, training continues to a 10-session programme. The full programme is {PRICE} THB, including travel and medical equipment. Details are on the ",
        { text: "fees page", href: "/en/pricing" },
        ".",
      ],
    },
    {
      t: "faq",
      heading: "Common questions",
      id: "faq",
      items: [
        {
          q: "They have been bed-bound for a long time. Can they still train?",
          a: [[
            "Yes. The goals depend on the person's condition. For some, the first goal is to sit at the edge of the bed without help. For others, it is to limit stiff joints and make daily care easier. The physician assesses and sets a reasonable goal with the family.",
          ]],
        },
        {
          q: "Can training happen on the bed at home? Do we need a special bed?",
          a: [[
            "Training can use the bed the person already has. The physiotherapist brings the medical equipment, and suggests a change to the bed or extra equipment only when it is needed.",
          ]],
        },
        {
          q: "Does a family member need to be there during the session?",
          a: [[
            "We recommend that the main carer is there, to learn how to help with practice, positioning and moving. That matters on the days the physiotherapist does not visit.",
          ]],
        },
        {
          q: "They already have a pressure sore. Can they still train?",
          a: [[
            "Tell the team at the start. The physician will look at how training should change, and may suggest that the wound is also followed by the treating physician.",
          ]],
        },
        {
          q: "How many times a week?",
          a: [["Usually 3–5 times a week, depending on the person's condition and what suits the family."]],
        },
      ],
    },
    {
      t: "blogLink",
      slug: "bedbound-stroke-care-at-home",
      segs: [
        "Read more (Thai): ",
        {
          text: "Caring at home for someone who is bed-bound",
          href: "/blog/bedbound-stroke-care-at-home",
        },
      ],
    },
    { t: "form" },
    { t: "p", segs: [DISCLAIMER], style: "small" },
  ],
};

export const POST_SURGERY_PAGE_EN: ContentPage = {
  path: "/en/post-surgery-rehab-at-home",
  title: "Home physiotherapy after knee or hip surgery | CareConnect",
  description:
    "Home physiotherapy in Bangkok after knee replacement, hip replacement, or surgery for a broken hip. A physiotherapist trains at home. A rehabilitation medicine physician plans in line with the surgeon's advice.",
  h1: "Home physiotherapy after knee and hip surgery",
  parents: [],
  hasPlaceholder: false,
  blocks: [
    {
      t: "p",
      segs: [
        "After a knee replacement, a hip replacement, or surgery for a broken hip, training matters for walking and daily life again. It is also the time when travelling to hospital is hardest.",
      ],
    },
    {
      t: "p",
      segs: [
        "CareConnect sends a physiotherapist to train at home, in the place the person actually uses every day: stairs, the bathroom, and getting in and out of bed. A rehabilitation medicine physician plans in line with the surgeon's advice.",
      ],
    },
    { t: "cta", items: ["form", "line"] },
    { t: "h2", text: "Who it is for" },
    {
      t: "ul",
      items: [
        ["People who have just had a knee or hip replacement"],
        ["People who have had surgery for a broken hip or a broken leg"],
        ["People who have had other knee surgery, such as a meniscus operation, when the surgeon has allowed training"],
        ["Older adults who are home after surgery and not yet steady on their feet"],
      ],
    },
    { t: "h2", text: "What the training covers" },
    {
      t: "ul",
      items: [
        ["Putting weight through the leg at the level the surgeon has set"],
        ["Increasing the movement of the knee or hip"],
        ["Building strength in the thigh and hip"],
        ["Walking with a walker or a cane, and setting the height of the aid"],
        ["Stairs, sitting and standing, getting off the toilet, and getting in and out of a car"],
        ["Easing pain and swelling with packs and electrical stimulation, as the assessment supports"],
        ["Suggestions for the home to lower the chance of a fall"],
      ],
    },
    { t: "h2", text: "We follow the surgeon's advice" },
    {
      t: "p",
      segs: [
        "Each operation has its own precautions, such as positions to avoid after a hip replacement, or how much weight is allowed. The rehabilitation medicine physician reviews the surgeon's advice before planning. The family should have the hospital summary, or the written advice after surgery, ready for the physician.",
      ],
    },
    { t: "h2", text: "Precautions after hip surgery" },
    {
      t: "p",
      segs: [
        "After a hip replacement, some operations have positions to avoid at first, such as bending the hip too far, crossing the legs, or turning the leg inward. These limits differ by the operation, so they follow what the surgeon has set. The physiotherapist shows how to sit up, get in and out of bed, use the bathroom, and get in and out of a car, in positions that follow those precautions.",
      ],
    },
    {
      t: "p",
      segs: [
        "Small changes at home help. Choose a chair that is not too low and has arms. Use a raised toilet seat. Place a pillow between the legs when lying on the side, if the physician has advised it.",
      ],
    },
    {
      t: "p",
      segs: [
        "For an older adult whose surgery was for a hip broken in a fall, training has two goals at once: walking more steadily, and lowering the chance of another fall. That includes changes at home and balance practice. The family should also watch for new confusion after surgery, and tell a physician if they see it.",
      ],
    },
    { t: "h2", text: "Symptoms that should go back to the surgeon" },
    {
      t: "ul",
      items: [
        ["A calf that is swollen, hot, red, or painful"],
        ["A wound that is red, swollen, discharging, or with a fever"],
        ["Pain that increases suddenly, or a leg that looks out of shape"],
        ["Breathlessness or chest pain: go to hospital immediately"],
      ],
    },
    { t: "process", heading: "Steps and fees" },
    {
      t: "p",
      segs: [
        "Most people in this group use the walking-at-home programme. The assessment and first session are {DEPOSIT} THB. A 10-session programme is {PRICE} THB, including travel and equipment.",
      ],
    },
    { t: "p", segs: [{ text: "See the fees", href: "/en/pricing" }] },
    {
      t: "faq",
      heading: "Common questions",
      id: "faq",
      items: [
        {
          q: "When should home physiotherapy start?",
          a: [[
            "When the surgeon has allowed the person to go home and to train. It is usually better to continue from the hospital training without a long gap.",
          ]],
        },
        {
          q: "How many sessions?",
          a: [[
            "Usually 3–5 times a week. The physician assesses and adjusts this as the person progresses, and within the limits after surgery.",
          ]],
        },
        {
          q: "What should we do on days the physiotherapist does not come?",
          a: [["The physiotherapist sets exercises to continue at home, and shows the family how to check they are being done as shown."]],
        },
      ],
    },
    { t: "form" },
    {
      t: "p",
      segs: ["This page is general information. It cannot replace the surgeon's advice."],
      style: "small",
    },
  ],
};

export const PARKINSONS_PAGE_EN: ContentPage = {
  path: "/en/parkinsons-rehab-at-home",
  title: "Home physiotherapy for Parkinson's disease | CareConnect",
  description:
    "Home physiotherapy in Bangkok for Parkinson's disease. Practice for walking, balance, standing up, and lowering the chance of a fall. Planned by a rehabilitation medicine physician. Assessment and first session {DEPOSIT} THB.",
  h1: "Home physiotherapy for Parkinson's disease",
  parents: [],
  hasPlaceholder: false,
  blocks: [
    {
      t: "p",
      segs: [
        "Parkinson's disease gradually makes movement, walking and balance harder. Physiotherapy does not cure it. It can help the person keep daily activities for longer, and lower the chance of a fall.",
      ],
    },
    {
      t: "p",
      segs: [
        "Training at home suits Parkinson's in particular, because many of the problems happen at home: turning in a narrow room, walking through a doorway, or getting out of bed at night.",
      ],
    },
    { t: "cta", items: ["form", "line"] },
    { t: "h2", text: "What the training covers" },
    {
      t: "ul",
      items: [
        ["Walking with longer steps, and cues such as counting a rhythm or a line on the floor, when the feet freeze"],
        ["Balance, turning, and changing direction"],
        ["Standing up from a chair, getting out of bed, and rolling in bed"],
        ["Larger, clearer movements, when movements have become smaller"],
        ["Stretching, and attention to the posture of the trunk"],
        ["Suggestions for the home, and how to get up after a fall"],
        ["Showing the family how to help with practice and how to encourage movement through the day"],
      ],
    },
    { t: "h2", text: "Planning around the time medication is working" },
    {
      t: "p",
      segs: [
        "Parkinson's symptoms rise and fall with the timing of medication. The rehabilitation medicine physician reviews the medication schedule and helps choose a training time when the person moves more easily that day. The family should have the current medicines, and the times they are taken, ready for the physician.",
      ],
    },
    { t: "process", heading: "Steps and fees" },
    {
      t: "p",
      segs: [
        "The assessment and first session are {DEPOSIT} THB. A 10-session programme is {PRICE} THB, including travel and equipment.",
      ],
    },
    { t: "p", segs: [{ text: "See the fees", href: "/en/pricing" }] },
    {
      t: "faq",
      heading: "Common questions",
      id: "faq",
      items: [
        {
          q: "Will training make it go away?",
          a: [[
            "There is still no cure for Parkinson's disease. The aim of physiotherapy is to help the person keep movement and daily activities. The result differs from person to person.",
          ]],
        },
        {
          q: "How long should training continue?",
          a: [[
            "Because the condition continues, exercise and training are usually kept up over the long term. The physician reviews the result near the end of the programme and suggests what to do next.",
          ]],
        },
        {
          q: "They also have trouble swallowing. What then?",
          a: [[
            "Some people with Parkinson's also have trouble swallowing. Details are on ",
            { text: "swallowing therapy at home", href: "/en/swallowing-therapy-at-home" },
            ".",
          ]],
        },
      ],
    },
    { t: "form" },
    { t: "p", segs: [DISCLAIMER], style: "small" },
  ],
};

export const COGNITIVE_PAGE_EN: ContentPage = {
  path: "/en/cognitive-rehab-at-home",
  title: "Memory and thinking-skills practice at home | CareConnect",
  description:
    "Thinking-skills practice at home in Bangkok for memory, attention and planning, after a stroke and for older adults. An occupational therapist visits. Planned by a rehabilitation medicine physician.",
  h1: "Memory and thinking skills at home",
  parents: [],
  hasPlaceholder: false,
  blocks: [
    {
      t: "p",
      segs: [
        "After a stroke, or as people get older, some start to forget more easily, lose attention, think more slowly, or find tasks with several steps harder. These problems affect daily life as much as trouble with movement.",
      ],
    },
    {
      t: "p",
      segs: [
        "CareConnect has a programme for thinking skills in daily life. An occupational therapist comes to the home and practises with the real activities the person does every day.",
      ],
    },
    { t: "cta", items: ["form", "line"] },
    { t: "h2", text: "Who it is for" },
    {
      t: "ul",
      items: [
        ["People after a stroke who have trouble with memory and thinking, such as forgetting easily, shorter attention, slower thinking, or difficulty planning daily tasks"],
        ["Older adults who are starting to forget, lose attention, or become confused more easily"],
        ["Older adults who want to keep practising memory, attention and thinking"],
      ],
    },
    { t: "h2", text: "What the training covers" },
    {
      t: "ul",
      items: [
        ["Assessment of memory, attention, planning and problem-solving"],
        ["Practice with familiar activities, such as remembering objects, following steps, and ordering the day's tasks"],
        ["Practice with decisions and everyday situations"],
        ["Memory aids, such as a daily schedule, reminder notes, and a pill box"],
        ["Practice to continue at home, matched to the person's ability"],
        ["Suggestions for the family on how to communicate and help without doing everything for the person"],
      ],
    },
    { t: "h2", text: "What occupational therapy is" },
    {
      t: "p",
      segs: [
        "Occupational therapy is the profession that helps people return to activities that matter in daily life: looking after themselves, using the hands, and thinking skills. An occupational therapist leads this programme, and also the self-care programmes and swallowing therapy.",
      ],
    },
    { t: "h2", text: "What this programme does not do" },
    {
      t: "p",
      segs: [
        "This programme is not a diagnosis or a treatment for dementia. If memory or thinking gets worse quickly, see a physician to look for a cause first.",
      ],
    },
    {
      t: "p",
      segs: [
        "If confusion starts suddenly, together with unclear speech, a drooping face, or weakness in an arm or leg, that may be a stroke. Call 1669 immediately.",
      ],
    },
    { t: "process", heading: "Steps and fees" },
    {
      t: "p",
      segs: [
        "The assessment and first session are {DEPOSIT} THB. A 10-session programme is {PRICE} THB, including travel and equipment.",
      ],
    },
    { t: "p", segs: [{ text: "See the fees", href: "/en/pricing" }] },
    {
      t: "faq",
      heading: "Common questions",
      id: "faq",
      items: [
        {
          q: "Will memory go back to how it was?",
          a: [[
            "The result depends on the person and on the cause. The aim of training is to help the person do more daily tasks themselves, and to have ways of dealing with memory problems that work in the home.",
          ]],
        },
        {
          q: "Do they need to see a neurologist first?",
          a: [[
            "If the cause of the memory problem has not been looked into, the rehabilitation medicine physician may suggest further checks before training, or alongside it.",
          ]],
        },
        {
          q: "Can this be combined with physiotherapy?",
          a: [[
            "Yes. The physician can include both a physiotherapist and an occupational therapist in one programme if the person needs both.",
          ]],
        },
      ],
    },
    { t: "form" },
    { t: "p", segs: [DISCLAIMER], style: "small" },
  ],
};

export const SWALLOWING_PAGE_EN: ContentPage = {
  path: "/en/swallowing-therapy-at-home",
  title: "Swallowing therapy at home for stroke and older adults | CareConnect",
  description:
    "A home course for swallowing and clearing phlegm, with an occupational therapist, for people after a stroke, people with Parkinson's disease, and older adults who have trouble swallowing or choke often. Planned by a rehabilitation medicine physician. In Bangkok and other provinces we visit.",
  h1: "Swallowing therapy at home",
  parents: [],
  hasPlaceholder: false,
  blocks: [
    {
      t: "p",
      segs: [
        "Trouble swallowing is common after a stroke, in Parkinson's disease, and in older adults. The concern is food or drink going into the lungs, which can lead to a lung infection.",
      ],
    },
    {
      t: "p",
      segs: [
        "CareConnect has a course for swallowing and clearing phlegm. An occupational therapist comes to the home, and shows the family how to help with feeding and positioning.",
      ],
    },
    { t: "cta", items: ["form", "line"] },
    { t: "h2", text: "Signs that swallowing may be a problem" },
    {
      t: "ul",
      items: [
        ["Coughing or choking while eating or drinking"],
        ["A voice that changes, becomes hoarse, or sounds wet after swallowing"],
        ["Food left in the mouth, or meals that take much longer than usual"],
        ["Repeated fever or lung infection without a clear cause"],
        ["Weight loss, or eating less"],
      ],
    },
    { t: "h2", text: "What the training covers" },
    {
      t: "ul",
      items: [
        ["Movement of the lips, tongue, and the muscles used for swallowing"],
        ["Positions and swallowing techniques that lower the chance of choking"],
        ["Coughing and clearing phlegm"],
        ["A chest percussion device to help loosen phlegm, when there is a lot of it"],
        ["Showing the family how to position the person during and after meals, how to change the thickness of food as the physician has advised, and what signs of choking to watch for"],
      ],
    },
    { t: "h2", text: "An assessment always comes first" },
    {
      t: "p",
      segs: [
        "Swallowing problems vary a great deal. Some people need further tests at hospital first. The rehabilitation medicine physician assesses and considers the advice from the hospital that has treated the person. The family should have the hospital summary and the advice about food ready for the physician.",
      ],
    },
    { t: "h2", text: "When to go to hospital immediately" },
    {
      t: "ul",
      items: [
        ["Choking with difficulty breathing, a cough that will not stop, or blue lips: call 1669"],
        ["Fever, breathlessness, or phlegm that has changed colour: see a physician promptly"],
      ],
    },
    { t: "process", heading: "Steps and fees" },
    {
      t: "p",
      segs: [
        "The swallowing course uses the same price as the other programmes. The assessment and first session are {DEPOSIT} THB. A 10-session programme is {PRICE} THB, including travel and equipment.",
      ],
    },
    { t: "p", segs: [{ text: "See the fees", href: "/en/pricing" }] },
    {
      t: "faq",
      heading: "Common questions",
      id: "faq",
      items: [
        {
          q: "They have a feeding tube. Can they still practise swallowing?",
          a: [[
            "It depends on the physician's assessment. Some people start by practising the muscles used for swallowing before they return to eating by mouth. A change in how they are fed has to be made with the physician who is looking after them.",
          ]],
        },
        {
          q: "What should the family prepare?",
          a: [["The hospital summary, the advice on how thick food should be, and the list of current medicines."]],
        },
        {
          q: "Can this be combined with physiotherapy?",
          a: [[
            "Yes. The physician can include both an occupational therapist and a physiotherapist in one programme if the person needs both.",
          ]],
        },
      ],
    },
    { t: "form" },
    { t: "p", segs: [DISCLAIMER], style: "small" },
  ],
};
