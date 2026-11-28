import { GOALS, goalHeading, IDEA, QUESTIONS, QUESTIONS_HEADING, QUESTIONS_INTRO, STRATEGY, VALUES } from "./strategy-2027-2030";

/**
 * «Virksomhetsidé og strategi 2027–2030» as files to download: PDF and Word (.docx), made from the same text as the
 * working page (lib/strategy-2027-2030.ts), so the files always say what the page says. Only the document itself: no
 * comments and no approvals, which belong to the working page. Served by the two route handlers next to the page
 * (src/app/(public)/strategi/2027-2030/<file>/route.ts). The paths end in a file extension, so the proxy (and with it
 * the holding page on the club's domain) never sees them.
 *
 * No libraries: the PDF is written by hand with the PDF's own Helvetica (WinAnsi encoding covers æ, ø, å, « », –), and
 * the .docx is a handful of XML files in a ZIP without compression. Both are plain text documents, so that is enough.
 */

export const STRATEGY_DOWNLOADS = {
  pdf: `${STRATEGY.path}/boc-strategi-2027-2030.pdf`,
  docx: `${STRATEGY.path}/boc-strategi-2027-2030.docx`,
} as const;

/* ─── The document as blocks ──────────────────────────────────────────── */

export type Block = { kind: "title" | "meta" | "quote" | "h1" | "h2" | "h3" | "p" | "small"; text: string } | { kind: "item"; label: string; text: string };

export function strategyBlocks(): Block[] {
  const out: Block[] = [
    { kind: "meta", text: STRATEGY.club },
    { kind: "title", text: STRATEGY.title },
    { kind: "meta", text: STRATEGY.draft },
    { kind: "quote", text: STRATEGY.motto },
    { kind: "small", text: `Teksten er ikke vedtatt. Denne utgaven er ${STRATEGY.versionLabel}.` },
    { kind: "h1", text: IDEA.heading },
    ...IDEA.paragraphs.map((text) => ({ kind: "p" as const, text })),
    { kind: "h1", text: VALUES.heading },
    ...VALUES.paragraphs.map((text) => ({ kind: "p" as const, text })),
  ];
  for (const g of GOALS) {
    out.push({ kind: "h1", text: goalHeading(g) }, { kind: "h2", text: "Delmål: hva vi vil oppnå" });
    g.subgoals.forEach((p, i) => out.push({ kind: "item", label: `${i + 1}.`, text: p.text }));
    out.push({ kind: "h2", text: "Tiltak: hva vi skal gjøre" });
    g.measures.forEach((p, i) => out.push({ kind: "item", label: `${i + 1}.`, text: p.text }));
  }
  out.push({ kind: "h1", text: QUESTIONS_HEADING }, { kind: "p", text: QUESTIONS_INTRO });
  QUESTIONS.forEach((q, i) => {
    const goal = GOALS.find((g) => g.id === q.goal);
    out.push({ kind: "h3", text: `${i + 1}. ${q.title}` });
    if (goal) out.push({ kind: "small", text: `Gjelder ${goalHeading(goal)}` });
    q.body.forEach((text) => out.push({ kind: "p", text }));
  });
  return out;
}

/* ─── PDF ─────────────────────────────────────────────────────────────── */

/** Advance widths (1/1000 em) of the standard Helvetica and Helvetica-Bold for printable ASCII, from Adobe's AFM files. */
// prettier-ignore
const HELVETICA = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
// prettier-ignore
const HELVETICA_BOLD = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
const EXTRA: Record<string, [number, number]> = {
  æ: [889, 889],
  Æ: [1000, 1000],
  ø: [611, 611],
  Ø: [778, 778],
  "«": [556, 556],
  "»": [556, 556],
  "–": [556, 556],
  "\u2014": [1000, 1000],
  "’": [222, 278],
  "‘": [222, 278],
  "“": [333, 500],
  "”": [333, 500],
  "…": [1000, 1000],
  "•": [350, 350],
  "·": [278, 278],
};

type Font = "regular" | "bold" | "italic";

function charWidth(ch: string, font: Font): number {
  const bold = font === "bold";
  const code = ch.charCodeAt(0);
  if (code >= 32 && code <= 126) return (bold ? HELVETICA_BOLD : HELVETICA)[code - 32];
  if (EXTRA[ch]) return EXTRA[ch][bold ? 1 : 0];
  // Accented letters (å, é, ü …) are as wide as their base letter in Helvetica.
  const base = ch.normalize("NFD")[0];
  if (base !== ch && base.charCodeAt(0) >= 32 && base.charCodeAt(0) <= 126) return charWidth(base, font);
  return 556;
}

export function textWidth(text: string, font: Font, size: number): number {
  let w = 0;
  for (const ch of text) w += charWidth(ch, font);
  return (w * size) / 1000;
}

/** Breaks text into lines no wider than `max` points, at spaces (a single word longer than a line stands alone). */
export function wrap(text: string, font: Font, size: number, max: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const next = line ? `${line} ${word}` : word;
    if (line && textWidth(next, font, size) > max) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/** WinAnsiEncoding: Latin-1 as it is, plus the few typographic characters it puts in 0x80–0x9F. */
const WIN_ANSI: Record<string, number> = { "€": 0x80, "…": 0x85, "‘": 0x91, "’": 0x92, "“": 0x93, "”": 0x94, "•": 0x95, "–": 0x96, "\u2014": 0x97 };

function pdfString(text: string): string {
  let out = "";
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    const byte = WIN_ANSI[ch] ?? (code < 256 && (code < 0x80 || code > 0x9f) ? code : 0x3f);
    const c = String.fromCharCode(byte);
    out += c === "\\" || c === "(" || c === ")" ? `\\${c}` : c;
  }
  return `(${out})`;
}

const STYLE: Record<Block["kind"], { font: Font; size: number; leading: number; before: number; gray: number }> = {
  title: { font: "bold", size: 22, leading: 27, before: 6, gray: 0.08 },
  meta: { font: "regular", size: 9.5, leading: 13, before: 2, gray: 0.4 },
  quote: { font: "italic", size: 12.5, leading: 17, before: 16, gray: 0.15 },
  h1: { font: "bold", size: 15, leading: 19, before: 24, gray: 0.08 },
  h2: { font: "bold", size: 10.5, leading: 14, before: 12, gray: 0.35 },
  h3: { font: "bold", size: 11.5, leading: 15, before: 16, gray: 0.08 },
  p: { font: "regular", size: 10.5, leading: 15, before: 7, gray: 0.1 },
  small: { font: "regular", size: 9.5, leading: 13, before: 6, gray: 0.4 },
  item: { font: "regular", size: 10.5, leading: 15, before: 5, gray: 0.1 },
};

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN_X = 68;
const MARGIN_TOP = 72;
const MARGIN_BOTTOM = 72;
const ITEM_INDENT = 20;
const FONT_KEY: Record<Font, string> = { regular: "F1", bold: "F2", italic: "F3" };

export function strategyPdf(blocks: Block[] = strategyBlocks()): Uint8Array {
  const width = PAGE_W - 2 * MARGIN_X;
  const pages: string[][] = [[]];
  let y = PAGE_H - MARGIN_TOP;
  const draw = (s: string) => pages[pages.length - 1].push(s);
  const newPage = () => {
    pages.push([]);
    y = PAGE_H - MARGIN_TOP;
  };
  const text = (x: number, str: string, st: (typeof STYLE)[Block["kind"]]) =>
    draw(`BT /${FONT_KEY[st.font]} ${st.size} Tf ${st.gray} g ${x.toFixed(2)} ${y.toFixed(2)} Td ${pdfString(str)} Tj ET`);

  blocks.forEach((b, i) => {
    const st = STYLE[b.kind];
    const indent = b.kind === "item" ? ITEM_INDENT : b.kind === "quote" ? 14 : 0;
    const lines = wrap(b.text, st.font, st.size, width - indent);
    const atTop = y === PAGE_H - MARGIN_TOP;
    const gap = atTop ? 0 : st.before;
    // A heading keeps what follows it (further headings, «Gjelder …») and two lines of the first text on its page.
    let keep = 0;
    if (b.kind.startsWith("h") || b.kind === "title") {
      for (const next of blocks.slice(i + 1)) {
        const ns = STYLE[next.kind];
        if (next.kind === "p" || next.kind === "item" || next.kind === "quote") {
          keep += ns.before + 2 * ns.leading;
          break;
        }
        keep += ns.before + wrap(next.text, ns.font, ns.size, width).length * ns.leading + (next.kind === "h1" ? 10 : 0);
      }
    }
    if (!atTop && y - gap - lines.length * st.leading - keep < MARGIN_BOTTOM && (lines.length <= 3 || keep)) newPage();
    else y -= gap;
    if (b.kind === "h1" && i > 0) {
      draw(`0.82 G 0.6 w ${MARGIN_X} ${(y + 4).toFixed(2)} m ${PAGE_W - MARGIN_X} ${(y + 4).toFixed(2)} l S`);
      y -= 10;
    }
    if (b.kind === "quote") draw(`0.55 G 1.6 w ${MARGIN_X + 2} ${y.toFixed(2)} m ${MARGIN_X + 2} ${(y - st.size - (lines.length - 1) * st.leading - 4).toFixed(2)} l S`);
    lines.forEach((line, n) => {
      // y is the top of the line box; the baseline sits one font size below it.
      if (n === 0) y -= st.size;
      else if (y - st.leading < MARGIN_BOTTOM) {
        newPage();
        y -= st.size;
      } else y -= st.leading;
      if (b.kind === "item" && n === 0) text(MARGIN_X, b.label, { ...st, font: "bold" });
      text(MARGIN_X + indent, line, st);
    });
    y -= st.leading - st.size;
  });

  const footer = `${STRATEGY.title} (utkast)`;
  const objects: string[] = [];
  const add = (body: string) => void objects.push(body);
  add("<< /Type /Catalog /Pages 2 0 R >>");
  add(""); // the page tree, written when the page objects are known
  add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>");
  add(`<< /Title ${pdfString(STRATEGY.title)} /Author ${pdfString(STRATEGY.club)} /Producer (BOC nettside) >>`);
  const pageIds: number[] = [];
  pages.forEach((ops, n) => {
    const foot = { font: "regular" as Font, size: 8.5, leading: 10, before: 0, gray: 0.45 };
    const number = `Side ${n + 1} av ${pages.length}`;
    const footY = MARGIN_BOTTOM - 34;
    const stream = [
      ...ops,
      `BT /F1 ${foot.size} Tf ${foot.gray} g ${MARGIN_X} ${footY} Td ${pdfString(footer)} Tj ET`,
      `BT /F1 ${foot.size} Tf ${foot.gray} g ${(PAGE_W - MARGIN_X - textWidth(number, "regular", foot.size)).toFixed(2)} ${footY} Td ${pdfString(number)} Tj ET`,
    ].join("\n");
    add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    const contentId = objects.length;
    add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents ${contentId} 0 R >>`);
    pageIds.push(objects.length);
  });
  objects[1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  // Every character above is a single byte (pdfString maps to WinAnsi), so string offsets are byte offsets.
  let pdf = "%PDF-1.4\n%âãÏÓ\n";
  const offsets: number[] = [];
  objects.forEach((body, n) => {
    offsets.push(pdf.length);
    pdf += `${n + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Uint8Array.from(pdf, (c) => c.charCodeAt(0));
}

/* ─── Word (.docx) ────────────────────────────────────────────────────── */

const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const DOCX_STYLE: Record<Block["kind"], string> = {
  title: "Title",
  meta: "Meta",
  quote: "Quote",
  h1: "Heading1",
  h2: "Heading2",
  h3: "Heading3",
  p: "Normal",
  small: "Meta",
  item: "ListItem",
};

function docxParagraph(b: Block): string {
  const style = `<w:pPr><w:pStyle w:val="${DOCX_STYLE[b.kind]}"/></w:pPr>`;
  const run = (t: string, bold = false) => `<w:r>${bold ? "<w:rPr><w:b/></w:rPr>" : ""}<w:t xml:space="preserve">${xml(t)}</w:t></w:r>`;
  if (b.kind === "item") return `<w:p>${style}${run(b.label, true)}<w:r><w:tab/></w:r>${run(b.text)}</w:p>`;
  return `<w:p>${style}${run(b.text)}</w:p>`;
}

const STYLES_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:lang w:val="nb-NO"/></w:rPr></w:rPrDefault>
<w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>
<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:before="60" w:after="120"/></w:pPr><w:rPr><w:b/><w:sz w:val="44"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="360" w:after="120"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:sz w:val="30"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="80"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:color w:val="595959"/><w:sz w:val="21"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading3"><w:name w:val="heading 3"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="60"/><w:outlineLvl w:val="2"/></w:pPr><w:rPr><w:b/><w:sz w:val="23"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Meta"><w:name w:val="Meta"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:after="60"/></w:pPr><w:rPr><w:color w:val="666666"/><w:sz w:val="19"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Quote"><w:name w:val="Quote"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:pBdr><w:left w:val="single" w:sz="12" w:space="8" w:color="8C8C8C"/></w:pBdr><w:spacing w:before="240" w:after="240"/><w:ind w:left="200"/></w:pPr><w:rPr><w:i/><w:sz w:val="25"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="ListItem"><w:name w:val="List Item"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:tabs><w:tab w:val="left" w:pos="400"/></w:tabs><w:spacing w:after="80"/><w:ind w:left="400" w:hanging="400"/></w:pPr></w:style>
</w:styles>`;

export function strategyDocx(blocks: Block[] = strategyBlocks(), now = new Date()): Uint8Array {
  const body = blocks.map(docxParagraph).join("");
  const document = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1418" w:right="1361" w:bottom="1418" w:left="1361" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const stamp = now.toISOString().replace(/\.\d+Z$/, "Z");
  const files: [string, string][] = [
    [
      "[Content_Types].xml",
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`,
    ],
    [
      "_rels/.rels",
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`,
    ],
    [
      "docProps/core.xml",
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${xml(STRATEGY.title)}</dc:title><dc:creator>${xml(STRATEGY.club)}</dc:creator><dc:language>nb-NO</dc:language><dcterms:created xsi:type="dcterms:W3CDTF">${stamp}</dcterms:created></cp:coreProperties>`,
    ],
    [
      "word/_rels/document.xml.rels",
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
    ],
    ["word/document.xml", document],
    ["word/styles.xml", STYLES_XML],
  ];
  return zip(files.map(([name, text]) => [name, new TextEncoder().encode(text)]));
}

/* ─── ZIP without compression (all .docx needs) ───────────────────────── */

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

export function crc32(data: Uint8Array): number {
  let c = 0xffffffff;
  for (const b of data) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

export function zip(entries: [string, Uint8Array][]): Uint8Array {
  const chunks: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;
  const DOS_TIME = 0;
  const DOS_DATE = ((2026 - 1980) << 9) | (1 << 5) | 1;
  for (const [name, data] of entries) {
    const nameBytes = new TextEncoder().encode(name);
    const crc = crc32(data);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, 0x0800, true); // names in UTF-8
    local.setUint16(8, 0, true); // stored
    local.setUint16(10, DOS_TIME, true);
    local.setUint16(12, DOS_DATE, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, nameBytes.length, true);
    local.setUint16(28, 0, true);
    chunks.push(new Uint8Array(local.buffer), nameBytes, data);

    const dir = new DataView(new ArrayBuffer(46));
    dir.setUint32(0, 0x02014b50, true);
    dir.setUint16(4, 20, true);
    dir.setUint16(6, 20, true);
    dir.setUint16(8, 0x0800, true);
    dir.setUint16(10, 0, true);
    dir.setUint16(12, DOS_TIME, true);
    dir.setUint16(14, DOS_DATE, true);
    dir.setUint32(16, crc, true);
    dir.setUint32(20, data.length, true);
    dir.setUint32(24, data.length, true);
    dir.setUint16(28, nameBytes.length, true);
    dir.setUint32(42, offset, true);
    central.push(new Uint8Array(dir.buffer), nameBytes);
    offset += 30 + nameBytes.length + data.length;
  }
  const centralSize = central.reduce((n, c) => n + c.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, entries.length, true);
  end.setUint16(10, entries.length, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, offset, true);
  const all = [...chunks, ...central, new Uint8Array(end.buffer)];
  const out = new Uint8Array(all.reduce((n, c) => n + c.length, 0));
  let at = 0;
  for (const c of all) {
    out.set(c, at);
    at += c.length;
  }
  return out;
}
