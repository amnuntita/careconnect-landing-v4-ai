// Advance widths from the OG card TTF. Used only to wrap headings; the
// original heading string is never rewritten.

export type OgFontMetrics = {
  measure: (text: string, fontSize: number) => number;
};

function tableMap(view: DataView): Record<string, number> {
  const tables: Record<string, number> = {};
  const count = view.getUint16(4);
  for (let i = 0; i < count; i += 1) {
    const rec = 12 + i * 16;
    const tag = String.fromCharCode(
      view.getUint8(rec),
      view.getUint8(rec + 1),
      view.getUint8(rec + 2),
      view.getUint8(rec + 3),
    );
    tables[tag] = view.getUint32(rec + 8);
  }
  return tables;
}

function cmapGlyph(view: DataView, subtable: number, codePoint: number): number {
  const format = view.getUint16(subtable);
  if (format === 4) {
    const segCount = view.getUint16(subtable + 6) / 2;
    const endCodes = subtable + 14;
    const startCodes = endCodes + 2 + segCount * 2;
    const idDeltas = startCodes + segCount * 2;
    const idRangeOffsets = idDeltas + segCount * 2;
    for (let i = 0; i < segCount; i += 1) {
      const end = view.getUint16(endCodes + i * 2);
      if (codePoint > end) continue;
      const start = view.getUint16(startCodes + i * 2);
      if (codePoint < start) return 0;
      const delta = view.getInt16(idDeltas + i * 2);
      const rangeOffset = view.getUint16(idRangeOffsets + i * 2);
      if (rangeOffset === 0) return (codePoint + delta) & 0xffff;
      const glyphOffset =
        idRangeOffsets + i * 2 + rangeOffset + (codePoint - start) * 2;
      const glyph = view.getUint16(glyphOffset);
      return glyph === 0 ? 0 : (glyph + delta) & 0xffff;
    }
    return 0;
  }
  if (format === 12) {
    const groups = view.getUint32(subtable + 12);
    for (let i = 0; i < groups; i += 1) {
      const group = subtable + 16 + i * 12;
      const start = view.getUint32(group);
      const end = view.getUint32(group + 4);
      const startGlyph = view.getUint32(group + 8);
      if (codePoint < start) return 0;
      if (codePoint <= end) return startGlyph + (codePoint - start);
    }
    return 0;
  }
  return 0;
}

function unicodeCmap(view: DataView, cmapOffset: number): number {
  const count = view.getUint16(cmapOffset + 2);
  let chosen = cmapOffset + view.getUint32(cmapOffset + 4 + 4);
  for (let i = 0; i < count; i += 1) {
    const rec = cmapOffset + 4 + i * 8;
    const platform = view.getUint16(rec);
    const encoding = view.getUint16(rec + 2);
    const offset = cmapOffset + view.getUint32(rec + 4);
    const format = view.getUint16(offset);
    if (platform === 3 && encoding === 10 && format === 12) return offset;
    if (
      (platform === 3 && encoding === 1 && format === 4) ||
      (platform === 0 && (format === 4 || format === 12))
    ) {
      chosen = offset;
    }
  }
  return chosen;
}

export function parseOgFont(buffer: ArrayBuffer): OgFontMetrics {
  const view = new DataView(buffer);
  const tables = tableMap(view);
  const unitsPerEm = view.getUint16(tables.head + 18);
  const metricCount = view.getUint16(tables.hhea + 34);
  const glyphCount = view.getUint16(tables.maxp + 4);
  const advances: number[] = [];
  for (let i = 0; i < metricCount; i += 1) {
    advances.push(view.getUint16(tables.hmtx + i * 4));
  }
  const lastAdvance = advances[advances.length - 1] ?? 0;
  while (advances.length < glyphCount) advances.push(lastAdvance);

  const cmap = unicodeCmap(view, tables.cmap);

  return {
    measure(text: string, fontSize: number) {
      let width = 0;
      for (const char of text) {
        const glyph = cmapGlyph(view, cmap, char.codePointAt(0) ?? 0);
        width += ((advances[glyph] ?? advances[0] ?? 0) * fontSize) / unitsPerEm;
      }
      return width;
    },
  };
}
