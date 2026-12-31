import { Resvg } from "@resvg/resvg-js";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { parseOgFont, type OgFontMetrics } from "@/lib/og-font";

// Shared 1200×630 social card. Headings come from existing page/post copy;
// this file only lays them out with the CareConnect logo and brand colours.

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const FONT_FAMILY = "IBM Plex Sans Thai";
const FONT_PATH = "assets/fonts/IBMPlexSansThai-Bold.ttf";
const LOGO_PATH = "assets/og-logo.png";
const MAX_HEADING_WIDTH = 1072;
const PAD_X = 64;
const PAD_TOP = 48;
const PAD_BOTTOM = 52;
const LOGO_WIDTH = 200;
const LOGO_HEIGHT = 101;
const BAR_HEIGHT = 12;
const LINE_HEIGHT = 1.35;

type OgAssets = {
  font: ArrayBuffer;
  metrics: OgFontMetrics;
  logoSrc: string;
};

let assetsPromise: Promise<OgAssets> | null = null;

function toArrayBuffer(buffer: Buffer): ArrayBuffer {
  return buffer.buffer.slice(
    buffer.byteOffset,
    buffer.byteOffset + buffer.byteLength,
  ) as ArrayBuffer;
}

async function loadAssets(): Promise<OgAssets> {
  if (!assetsPromise) {
    assetsPromise = (async () => {
      // Keep these paths statically scoped so Next can trace the files.
      // next.config.ts also lists them in outputFileTracingIncludes.
      const [font, logo] = await Promise.all([
        readFile(join(process.cwd(), FONT_PATH)),
        readFile(join(process.cwd(), LOGO_PATH)),
      ]);
      const data = toArrayBuffer(font);
      return {
        font: data,
        metrics: parseOgFont(data),
        logoSrc: `data:image/png;base64,${logo.toString("base64")}`,
      };
    })();
  }
  return assetsPromise;
}

// Intl.Segmenter splits some compounds used in existing headings. Keep those
// pieces together so a line does not break inside หลอดเลือดสมอง or ผู้สูงอายุ.
const KEEP_TOGETHER = [
  "โรคหลอดเลือดสมอง",
  "หลอดเลือดสมอง",
  "ผู้สูงอายุ",
  "ผู้ป่วย",
  "โรงพยาบาล",
  "เช็กลิสต์",
  "ความจำ",
  "ติดเตียง",
  "นักกายภาพ",
  "รวมจบ",
];

// Short Thai particles should stay with the next word so a line does not end
// on ที่ / ผู้ / ฝึก. The original heading string is otherwise unchanged.
const GLUE_TO_NEXT = new Set([
  "ที่",
  "ผู้",
  "ไม่",
  "ได้",
  "ฝึก",
  "ต้อง",
  "จาก",
  "เมื่อ",
  "ว่า",
  "ใน",
  "ของ",
  "ให้",
  "และ",
  "เป็น",
]);

function mergeKeptCompounds(parts: string[]): string[] {
  const merged: string[] = [];
  for (let i = 0; i < parts.length; ) {
    let chunk = parts[i];
    let nextIndex = i + 1;
    while (nextIndex < parts.length) {
      const candidate = chunk + parts[nextIndex];
      const keep = KEEP_TOGETHER.some(
        (phrase) => phrase.startsWith(candidate) || phrase === candidate,
      );
      if (!keep) break;
      chunk = candidate;
      nextIndex += 1;
      if (KEEP_TOGETHER.includes(chunk)) break;
    }
    merged.push(chunk);
    i = nextIndex;
  }
  return merged;
}

function headingChunks(text: string): string[] {
  const segmenter = new Intl.Segmenter("th", { granularity: "word" });
  const parts = mergeKeptCompounds(
    [...segmenter.segment(text)].map((part) => part.segment),
  );
  const chunks: string[] = [];

  for (let i = 0; i < parts.length; i += 1) {
    // A wrap must never start a line on a vowel or tone mark.
    if (chunks.length && startsWithThaiDependent(parts[i])) {
      chunks[chunks.length - 1] += parts[i];
      continue;
    }
    let chunk = parts[i];
    while (GLUE_TO_NEXT.has(chunk) && i + 1 < parts.length && parts[i + 1] !== " ") {
      i += 1;
      chunk += parts[i];
    }
    if (chunk === "(" && i + 1 < parts.length) {
      i += 1;
      chunk += parts[i];
      if (i + 1 < parts.length && parts[i + 1] === ")") {
        i += 1;
        chunk += parts[i];
      }
    } else if ((chunk === ")" || chunk === "?" || chunk === "!") && chunks.length) {
      chunks[chunks.length - 1] += chunk;
      continue;
    }
    chunks.push(chunk);
  }

  return chunks;
}

// Above-base Thai marks. SARA AM's nikhahit has to move back over these.
const THAI_ABOVE_BASE = new Set([
  0x0e31, 0x0e34, 0x0e35, 0x0e36, 0x0e37, 0x0e47, 0x0e48, 0x0e49, 0x0e4a,
  0x0e4b, 0x0e4c, 0x0e4d, 0x0e4e,
]);

// resvg gives precomposed SARA AM (U+0E33) no advance of its own, so the
// sara aa half is drawn on top of the next letter. Split it the way the
// Thai shaper does, and keep a tone mark stacked above the nikhahit.
export function prepareThaiSaraAm(text: string): string {
  const out: string[] = [];
  for (const char of text) {
    if (char !== "ำ") {
      out.push(char);
      continue;
    }
    let insertAt = out.length;
    while (
      insertAt > 0 &&
      THAI_ABOVE_BASE.has(out[insertAt - 1].codePointAt(0) ?? 0)
    ) {
      insertAt -= 1;
    }
    out.splice(insertAt, 0, "\u0E4D");
    out.push("า");
  }
  return out.join("");
}

function startsWithThaiDependent(text: string): boolean {
  const code = text.codePointAt(0) ?? 0;
  return (
    code === 0x0e30 ||
    code === 0x0e32 ||
    code === 0x0e33 ||
    code === 0x0e45 ||
    (code >= 0x0e31 && code <= 0x0e3a) ||
    (code >= 0x0e47 && code <= 0x0e4e)
  );
}

// Lay out lines ourselves. Satori can otherwise break a Thai word across
// lines when the remaining space is tight.
export function wrapOgHeadingLines(
  text: string,
  fontSize: number,
  metrics: OgFontMetrics,
  maxWidth = MAX_HEADING_WIDTH,
): string[] {
  const lines: string[] = [];
  let current = "";

  for (const chunk of headingChunks(text)) {
    const candidate = current + chunk;
    if (current && chunk !== " " && metrics.measure(candidate, fontSize) > maxWidth) {
      lines.push(current.trimEnd());
      current = chunk;
      continue;
    }
    if (!current && chunk === " ") continue;
    current = candidate;
  }

  if (current.trim()) lines.push(current.trimEnd());
  return lines.length ? lines : [text];
}

function lastLineIsOrphan(
  lines: string[],
  fontSize: number,
  metrics: OgFontMetrics,
): boolean {
  if (lines.length < 2) return false;
  return metrics.measure(lines[lines.length - 1], fontSize) < MAX_HEADING_WIDTH * 0.22;
}

function fitHeading(
  text: string,
  metrics: OgFontMetrics,
): { fontSize: number; lines: string[] } {
  let fallback: { fontSize: number; lines: string[] } | null = null;
  for (const fontSize of [60, 56, 52, 48, 44, 40]) {
    const lines = wrapOgHeadingLines(text, fontSize, metrics);
    if (lines.length > 3) continue;
    const fitted = { fontSize, lines };
    if (!fallback) fallback = fitted;
    // Prefer a slightly smaller size over a short leftover last line.
    if (!lastLineIsOrphan(lines, fontSize, metrics)) return fitted;
  }
  return fallback ?? { fontSize: 40, lines: wrapOgHeadingLines(text, 40, metrics) };
}

// CMS photos are re-encoded as PNG so the blog route can keep contentType image/png.
export async function ogCmsImage(
  bytes: ArrayBuffer,
  mimeType = "image/jpeg",
): Promise<ImageResponse> {
  const src = `data:${mimeType};base64,${Buffer.from(bytes).toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#fdfbf5",
        }}
      >
        {/* ImageResponse only supports <img>, not next/image. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={OG_SIZE.width} height={OG_SIZE.height} alt="" />
      </div>
    ),
    OG_SIZE,
  );
}

function escapeXml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function pngResponse(png: Buffer): Response {
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": OG_CONTENT_TYPE },
  });
}

function renderSvg(svg: string): Buffer {
  const resvg = new Resvg(svg, {
    fitTo: { mode: "original" },
    font: {
      loadSystemFonts: false,
      fontFiles: [join(process.cwd(), FONT_PATH)],
      defaultFontFamily: FONT_FAMILY,
    },
  });
  return resvg.render().asPng();
}

export async function ogCardImage(heading: string): Promise<Response> {
  const { metrics, logoSrc } = await loadAssets();
  const { fontSize, lines } = fitHeading(heading, metrics);
  const lineHeight = fontSize * LINE_HEIGHT;
  const blockHeight = lines.length * lineHeight;
  const contentTop = PAD_TOP + LOGO_HEIGHT;
  const contentBottom = OG_SIZE.height - PAD_BOTTOM - BAR_HEIGHT;
  const blockTop = contentTop + (contentBottom - contentTop - blockHeight) / 2;
  const barY = OG_SIZE.height - PAD_BOTTOM - BAR_HEIGHT;

  // SVG text is shaped by resvg/rustybuzz, so Thai vowels and tone marks stack.
  const text = lines
    .map((line, index) => {
      const y = blockTop + lineHeight * index + lineHeight / 2;
      return `<text x="${PAD_X}" y="${y}" dominant-baseline="central" font-family="${FONT_FAMILY}" font-weight="700" font-size="${fontSize}" fill="#3a2e24">${escapeXml(prepareThaiSaraAm(line))}</text>`;
    })
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_SIZE.width}" height="${OG_SIZE.height}">
  <rect width="${OG_SIZE.width}" height="${OG_SIZE.height}" fill="#fdfbf5"/>
  <image href="${logoSrc}" x="${PAD_X}" y="${PAD_TOP}" width="${LOGO_WIDTH}" height="${LOGO_HEIGHT}"/>
  ${text}
  <rect x="${PAD_X}" y="${barY}" width="${OG_SIZE.width - PAD_X * 2}" height="${BAR_HEIGHT}" rx="8" fill="#07836b"/>
</svg>`;

  return pngResponse(renderSvg(svg));
}
