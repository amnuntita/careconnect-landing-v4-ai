// English labels for the booking form. The submitted values stay the Thai
// strings in lib/lead-options.ts, which the API and the Google Sheet expect.

import {
  CONDITION_OPTIONS,
  CONTACT_OPTIONS,
  MOBILITY_OPTIONS,
  ONSET_OPTIONS,
  TIME_OPTIONS,
} from "@/lib/lead-options";

export const EN_CONDITION: Record<(typeof CONDITION_OPTIONS)[number], string> = {
  "โรคหลอดเลือดสมอง (อัมพฤกษ์ อัมพาต)": "Stroke (weakness or paralysis)",
  "ผู้สูงอายุอ่อนแรงหรือเสี่ยงล้ม": "Older adult with weakness or a risk of falls",
  "หลังผ่าตัดสะโพกหรือข้อเข่า": "After hip or knee surgery",
  "โรคพาร์กินสัน": "Parkinson's disease",
  "ผู้ป่วยติดเตียง": "Person who is bed-bound",
  "ปัญหาการกลืนหรือสำลัก": "Swallowing difficulty or choking",
  "ปัญหาความจำหรือสมาธิ": "Memory or attention",
  "อื่น ๆ": "Something else",
};

export const EN_MOBILITY: Record<(typeof MOBILITY_OPTIONS)[number], string> = {
  "นอนติดเตียง": "Stays in bed",
  "นั่งได้ แต่ย้ายตัวเองยังไม่ได้": "Can sit, but cannot transfer without help",
  "ยืนหรือเดินได้บ้าง แต่ต้องมีคนพยุง": "Can stand or walk a little, with someone holding on",
  "เดินได้เอง แต่ยังไม่คล่อง": "Walks without help, but not yet steadily",
  "ไม่แน่ใจ": "Not sure",
};

export const EN_ONSET: Record<(typeof ONSET_OPTIONS)[number], string> = {
  "น้อยกว่า 1 เดือน": "Less than 1 month",
  "1–6 เดือน": "1–6 months",
  "มากกว่า 6 เดือน": "More than 6 months",
  "ไม่แน่ใจ": "Not sure",
};

export const EN_TIME: Record<(typeof TIME_OPTIONS)[number], string> = {
  "เช้า (8:00–12:00)": "Morning (8:00–12:00)",
  "บ่าย (12:00–16:00)": "Afternoon (12:00–16:00)",
  "เย็น (16:00–19:00)": "Evening (16:00–19:00)",
};

export const EN_CONTACT: Record<(typeof CONTACT_OPTIONS)[number], string> = {
  โทรศัพท์: "Phone",
  LINE: "LINE",
};

export const LEAD_EN = {
  eyebrow: "Book an assessment and first session",
  heading: "Book a first session",
  lede: (price: string) =>
    `An assessment by a rehabilitation medicine physician and a first session at home, ${price} THB. No commitment to buy a programme afterwards.`,
  desc: "Choose a day and time. The team will call back to take payment and confirm the booking.",
  step1: "1. About the person",
  condition: "What is the person's condition?",
  choose: "— Choose —",
  mobility: "How much can they move at the moment? (optional)",
  onset: "How long has this been going on? (optional)",
  step2: "2. Place and day of the first session",
  province: "Province",
  chooseProvince: "— Choose a province —",
  otherHelp: "The team will tell you whether we can visit your area.",
  district: "District",
  districtPlaceholder: "e.g. Bang Na",
  date: "Preferred day for the first session",
  time: "Time of day",
  scheduleHelp:
    "The team will contact you to take payment, confirm the day, and arrange the physician's assessment before the first session.",
  step3: "3. Contact details",
  name: "Contact name",
  namePlaceholder: "Your name",
  tel: "Phone number",
  contactPref: "How should we call you back? (optional)",
  note: "Anything else about the condition (optional)",
  notePlaceholder: "e.g. weakness on one side after a stroke 3 months ago, practising walking with a walker",
  summaryTitle: "Booking request",
  summaryWhen: (date: string, time: string) => `First session: ${date}, ${time}`,
  summaryWhere: (district: string, province: string) => `Place: ${district}, ${province}`,
  check: "Please check the form and complete the required fields.",
  errCondition: "Please choose the person's condition.",
  errProvince: "Please choose a province.",
  errDistrict: "Please enter the district.",
  errDate: "Please choose a day for the first session.",
  errDateMin: (date: string) => `Please choose a day from ${date} onward.`,
  errTime: "Please choose a time of day.",
  errName: "Please enter a contact name.",
  errTel: "Please enter a phone number.",
  errTelBad: "That phone number does not look right (e.g. 08X-XXX-XXXX).",
  sending: "Sending…",
  submit: "Request a first session",
  notePay: (hours: string) =>
    `No payment now. The team will contact you within ${hours} hours with how to pay. The booking is confirmed once payment is received.`,
  system: "Something went wrong. Please call",
  systemOr: "or",
  systemLine: (id: string) => `message us on LINE ${id}`,
  success: "We have received your booking request",
  successLine: (price: string) =>
    `The team will contact you within 24 hours with how to pay ${price} THB. The booking is confirmed once payment is received.`,
  next: "What happens next",
  next1: "The team contacts you to take payment for the assessment and first session, confirms the day, and arranges the physician's assessment.",
  next2: "A rehabilitation medicine physician assesses by telemedicine and chooses a programme with the family.",
  next3: "The physiotherapist comes for the assessment and first session at home, on the day you booked.",
  prepare:
    "While you wait, if you have them, prepare the hospital summary and the list of current medicines, so the physician can assess in more detail.",
  lineFollow: "Add us on LINE to follow the booking",
  again: "Fill in the form again",
};
