// Copy and planning math for /tools/stroke-home-readiness.
// Prices come from lib/packages.ts so they cannot drift from the rest of the site.
// Visible copy never uses มัดจำ, per-session list prices, or old offers.

import { DEPOSIT, formatPrice, MAIN_PACKAGE } from "@/lib/packages";

export const TOOL_PATH = "/tools/stroke-home-readiness";

export const TOOL_META = {
  title: "เช็กลิสต์เตรียมบ้านรับผู้ป่วย Stroke + ประเมินแผนกายภาพเบื้องต้น | CareConnect",
  description:
    "เช็กลิสต์เตรียมบ้านหลังผู้ป่วย Stroke กลับจากโรงพยาบาล พร้อมคะแนนความพร้อม คำแนะนำสั้น ๆ คัดลอกสรุปส่งกลุ่ม LINE และประเมินค่าใช้จ่ายกายภาพที่บ้านเบื้องต้น",
  h1: "เช็กลิสต์เตรียมบ้านรับผู้ป่วย Stroke",
  h1Sub: "ประเมินแผนกายภาพเบื้องต้น",
} as const;

export const FIRST_SESSION_PRICE = DEPOSIT;
export const COURSE_PRICE = MAIN_PACKAGE.price;
export const COURSE_SESSIONS = MAIN_PACKAGE.sessions;
export const COURSE_PRICE_LABEL = formatPrice(COURSE_PRICE);
export const FIRST_SESSION_PRICE_LABEL = formatPrice(FIRST_SESSION_PRICE);

export type ChecklistItem = {
  id: string;
  label: string;
  tip: string;
};

export type ChecklistGroup = {
  id: string;
  title: string;
  items: ChecklistItem[];
};

export const CHECKLIST_GROUPS: ChecklistGroup[] = [
  {
    id: "bedroom",
    title: "ห้องนอนและเตียง",
    items: [
      {
        id: "bed-height",
        label: "เตียงสูงพอให้คนไข้นั่งห้อยขาแล้วเท้าแตะพื้นได้ โดยไม่ต้องกระโดดลง",
        tip: "ลองให้นั่งที่ขอบเตียงดูว่าเท้าวางพื้นได้หรือยัง ถ้าเตียงสูงไป ใช้ที่วางเท้าหรือปรับความสูงก่อนก็ช่วยได้ครับ",
      },
      {
        id: "bed-space",
        label: "มีที่ว่างข้างเตียงให้คนช่วยพยุงลุกนั่งได้ โดยไม่ต้องเบียดกับตู้หรือผนัง",
        tip: "เลื่อนของข้างเตียงออกสักนิด ให้คนช่วยยืนได้มั่นคงทั้งสองฝั่งถ้าทำได้",
      },
      {
        id: "night-light",
        label: "มีไฟส่องทางจากเตียงไปห้องน้ำตอนกลางคืน เปิดได้โดยไม่ต้องคลำหาสวิตช์",
        tip: "วางโคมไฟเล็กหรือไฟทางเดินไว้ใกล้มือ จะได้ลุกไปห้องน้ำตอนดึกได้โดยไม่ต้องเดินในความมืด",
      },
      {
        id: "bedside-reach",
        label: "น้ำดื่ม แว่น และของใช้ประจำวันวางในระยะที่เอื้อมถึงจากเตียง",
        tip: "จัดของที่ใช้บ่อยไว้บนโต๊ะข้างเตียง ลดการเอื้อมไกลหรือก้มเก็บของจากพื้น",
      },
    ],
  },
  {
    id: "bathroom",
    title: "ห้องน้ำและทางเดิน",
    items: [
      {
        id: "bath-floor",
        label: "พื้นห้องน้ำแห้ง ไม่มีน้ำขัง และมีจุดยึดที่มั่นคงถ้าคนไข้ต้องเกาะ",
        tip: "เช็ดพื้นหลังอาบน้ำทุกครั้ง และดูว่ามีราวจับหรือขอบที่จับได้จริง ไม่ใช่ราวผ้าหรือชั้นวางของ",
      },
      {
        id: "clear-path",
        label: "ทางเดินจากห้องนอนไปห้องน้ำโล่ง ไม่มีสายไฟ พรมผืนเล็ก หรือของวางเกะกะ",
        tip: "เก็บสายชาร์จและพรมผืนเล็กออกจากทางที่ใช้บ่อยก่อนเป็นอันดับแรก",
      },
      {
        id: "bath-seat",
        label: "มีเก้าอี้นั่งอาบน้ำ หรือที่นั่งที่มั่นคง ถ้าคนไข้ยังยืนอาบน้ำนานไม่ได้",
        tip: "ถ้ายังยืนนานไม่ไหว ที่นั่งอาบน้ำช่วยให้ครอบครัวช่วยได้โดยไม่ต้องประคองทั้งตัว",
      },
    ],
  },
  {
    id: "transfer",
    title: "การเคลื่อนย้ายและคนดูแล",
    items: [
      {
        id: "transfer-helper",
        label: "มีคนที่บ้านอย่างน้อยหนึ่งคนที่รู้วิธีช่วยย้ายตัวจากเตียงไปเก้าอี้",
        tip: "ซ้อมวิธีย้ายตัวช้า ๆ กับคนในบ้านก่อนวันกลับ จะได้ไม่ต้องคิดตอนเหนื่อยหรือรีบ",
      },
      {
        id: "stable-chair",
        label: "มีเก้าอี้มีพนักพิงและที่วางแขน สำหรับนั่งพักหรือนั่งกินข้าว",
        tip: "เก้าอี้ที่มีที่วางแขนช่วยให้ลุกนั่งได้มั่นคงกว่าเก้าอี้เตี้ยหรือเก้าอี้มีล้อ",
      },
      {
        id: "meds-contacts",
        label: "เบอร์ติดต่อฉุกเฉิน รายการยา และนัดแพทย์ อยู่ที่คนในบ้านหาเจอได้ง่าย",
        tip: "จดรายการยา ขนาดยา และเบอร์โรงพยาบาลไว้ที่เดียวกัน เช่น ตู้เย็นหรือกลุ่ม LINE ครอบครัว",
      },
    ],
  },
  {
    id: "practice",
    title: "การเตรียมฝึกต่อเนื่อง",
    items: [
      {
        id: "practice-space",
        label: "มีมุมโล่งในบ้านพอให้ฝึกนั่ง ยืน หรือเดินระยะสั้นได้",
        tip: "ไม่ต้องจัดห้องใหม่ทั้งหลัง เลือกมุมหนึ่งที่โล่งและมีที่เกาะได้ก็พอสำหรับเริ่มฝึก",
      },
      {
        id: "family-goal",
        label: "ครอบครัวคุยกันแล้วว่าเป้าหมายช่วงนี้คืออะไร เช่น ลุกนั่งเอง หรือเดินไปห้องน้ำได้",
        tip: "ตั้งเป้าสั้น ๆ ข้อเดียวก่อน เช่น ลุกจากเตียงไปนั่งเก้าอี้ได้ การฝึกจะตามเป้านี้ได้ง่ายขึ้นครับ",
      },
    ],
  },
];

export const CHECKLIST_ITEMS = CHECKLIST_GROUPS.flatMap((group) => group.items);
export const CHECKLIST_TOTAL = CHECKLIST_ITEMS.length;

export type ChecklistStep = ChecklistItem & {
  groupId: string;
  groupTitle: string;
};

export const CHECKLIST_STEPS: ChecklistStep[] = CHECKLIST_GROUPS.flatMap((group) =>
  group.items.map((item) => ({
    ...item,
    groupId: group.id,
    groupTitle: group.title,
  })),
);

export const FREQUENCY_OPTIONS = [2, 3, 5] as const;
export type SessionsPerWeek = (typeof FREQUENCY_OPTIONS)[number];

export type PlanKind = "first" | "course";

export function weeksForCourse(sessionsPerWeek: SessionsPerWeek): number {
  return Math.ceil(COURSE_SESSIONS / sessionsPerWeek);
}

export function readinessLabel(checkedCount: number): string {
  if (checkedCount <= 0) return "เริ่มจากข้อที่ทำได้วันนี้ก่อนก็พอ";
  if (checkedCount <= 4) return "ยังมีจุดที่จัดเพิ่มได้";
  if (checkedCount <= 8) return "บ้านเริ่มพร้อมขึ้นแล้ว";
  if (checkedCount < CHECKLIST_TOTAL) return "หลายจุดพร้อมแล้ว";
  return "ข้อในเช็กลิสต์ครบแล้ว";
}

export function buildLineSummary(options: {
  checkedIds: ReadonlySet<string>;
  pageUrl: string;
  plan: PlanKind;
  sessionsPerWeek: SessionsPerWeek;
}): string {
  const { checkedIds, pageUrl, plan, sessionsPerWeek } = options;
  const checkedCount = CHECKLIST_ITEMS.filter((item) => checkedIds.has(item.id)).length;
  const pending = CHECKLIST_ITEMS.filter((item) => !checkedIds.has(item.id));

  const lines: string[] = [
    "สรุปเช็กลิสต์เตรียมบ้านรับคนไข้หลัง Stroke",
    `พร้อมแล้ว ${checkedCount} จาก ${CHECKLIST_TOTAL} ข้อ`,
    "",
  ];

  for (const group of CHECKLIST_GROUPS) {
    lines.push(group.title);
    for (const item of group.items) {
      lines.push(`${checkedIds.has(item.id) ? "☑" : "☐"} ${item.label}`);
    }
    lines.push("");
  }

  if (pending.length) {
    lines.push("สิ่งที่ควรจัดก่อน");
    for (const item of pending.slice(0, 4)) {
      lines.push(`- ${item.tip}`);
    }
    lines.push("");
  } else {
    lines.push("ข้อในเช็กลิสต์ครบแล้ว ยังควรให้แพทย์ประเมินก่อนเริ่มฝึกต่อเนื่องครับ");
    lines.push("");
  }

  if (plan === "first") {
    lines.push(
      `แผนที่กำลังดู: ประเมินและฝึกครั้งแรกที่บ้าน ${FIRST_SESSION_PRICE_LABEL} บาท`,
    );
  } else {
    lines.push(
      `แผนที่กำลังดู: โปรแกรมฟื้นฟูที่บ้าน ${COURSE_SESSIONS} ครั้ง ${COURSE_PRICE_LABEL} บาท`,
    );
    lines.push(
      `ถ้าฝึกสัปดาห์ละ ${sessionsPerWeek} ครั้ง ประมาณ ${weeksForCourse(sessionsPerWeek)} สัปดาห์`,
    );
  }

  lines.push("แผนจริงแพทย์เวชศาสตร์ฟื้นฟูจะปรับหลังการประเมินครั้งแรก");
  lines.push("");
  lines.push(pageUrl);

  return lines.join("\n");
}
