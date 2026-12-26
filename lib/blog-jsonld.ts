// JSON-LD helpers for Sanity blog posts. Visible copy stays in the post body;
// these functions only read that body so schema cannot drift from the page.

import type { PortableTextBlock } from "next-sanity";

const THAI_MONTHS: Record<string, string> = {
  มกราคม: "01",
  กุมภาพันธ์: "02",
  มีนาคม: "03",
  เมษายน: "04",
  พฤษภาคม: "05",
  มิถุนายน: "06",
  กรกฎาคม: "07",
  สิงหาคม: "08",
  กันยายน: "09",
  ตุลาคม: "10",
  พฤศจิกายน: "11",
  ธันวาคม: "12",
};

type PortableSpan = { text?: string };
type BodyBlock = PortableTextBlock & {
  style?: string;
  children?: PortableSpan[];
};

export type BlogFaq = { q: string; a: string };

function blockText(block: BodyBlock): string {
  if (!block || block._type !== "block") return "";
  return (block.children ?? []).map((child) => child.text ?? "").join("");
}

// Visible compiler line, e.g. "เรียบเรียงโดย นพ.สุวินัย … เมื่อ 26 ธันวาคม 2569".
export function compiledByline(body: PortableTextBlock[] | undefined): string | null {
  if (!body?.length) return null;
  for (const raw of body) {
    const text = blockText(raw as BodyBlock).trim();
    if (text.startsWith("เรียบเรียงโดย")) return text;
  }
  return null;
}

// "26 ธันวาคม 2569" → "2026-12-26". Buddhist years (>2400) convert to CE.
export function parseThaiDateToIso(text: string): string | null {
  const match = text.match(
    /(\d{1,2})\s+(มกราคม|กุมภาพันธ์|มีนาคม|เมษายน|พฤษภาคม|มิถุนายน|กรกฎาคม|สิงหาคม|กันยายน|ตุลาคม|พฤศจิกายน|ธันวาคม)\s+(\d{4})/,
  );
  if (!match) return null;
  const day = match[1].padStart(2, "0");
  const month = THAI_MONTHS[match[2]];
  const yearNum = Number(match[3]);
  const year = yearNum > 2400 ? yearNum - 543 : yearNum;
  if (!month || !Number.isFinite(year)) return null;
  return `${year}-${month}-${day}`;
}

export function lastReviewedFromPost({
  reviewedAt,
  body,
}: {
  reviewedAt?: string | null;
  body?: PortableTextBlock[];
}): string | null {
  if (reviewedAt) return reviewedAt.slice(0, 10);
  const byline = compiledByline(body);
  return byline ? parseThaiDateToIso(byline) : null;
}

// FAQ under the visible "คำถามที่พบบ่อย" H2: each H3 is a question, and the
// following normal paragraphs (until the next heading) are the answer.
export function faqsFromBody(body: PortableTextBlock[] | undefined): BlogFaq[] {
  if (!body?.length) return [];
  const faqs: BlogFaq[] = [];
  let inFaq = false;
  let current: { q: string; a: string[] } | null = null;

  const flush = () => {
    if (current?.q && current.a.length) {
      faqs.push({ q: current.q, a: current.a.join("\n\n") });
    }
    current = null;
  };

  for (const raw of body) {
    const block = raw as BodyBlock;
    if (block._type !== "block") continue;
    const text = blockText(block).trim();
    const style = block.style ?? "normal";

    if (style === "h2") {
      flush();
      inFaq = text.includes("คำถามที่พบบ่อย");
      continue;
    }
    if (!inFaq) continue;
    if (style === "h3") {
      flush();
      current = { q: text, a: [] };
      continue;
    }
    if (current && text && (style === "normal" || style === "blockquote")) {
      current.a.push(text);
    }
  }
  flush();
  return faqs;
}
