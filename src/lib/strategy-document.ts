import { readFileSync } from "node:fs";
import path from "node:path";
import { deflateRawSync, deflateSync, inflateRawSync, inflateSync } from "node:zlib";
import { GOALS, goalHeading, IDEA, QUESTIONS, QUESTIONS_HEADING, QUESTIONS_INTRO, STRATEGY, VALUES } from "./strategy-2027-2030";

/**
 * «Virksomhetsidé og strategi 2027–2030» as files to download: PDF and Word (.docx), made from the same text as the
 * working page (lib/strategy-2027-2030.ts), so the files always say what the page says. Only the document itself: no
 * comments and no approvals, which belong to the working page. Served by the two route handlers next to the page
 * (src/app/(public)/strategi/2027-2030/<file>/route.ts). The paths end in a file extension, so the proxy (and with it
 * the holding page on the club's domain) never sees them.
 *
 * Both follow the club's letter template, public/maler/BOC-brevmal.docx (see /brand#maler), and read it on every
 * request, so a new template is picked up without touching this file:
 *   - Word: the template itself is the document. Its header (the logo), footer (the yellow slant, the club's name and
 *     org. number, page number, address), styles, page size and margins are kept; only the letter's body is replaced
 *     by the strategy, in the template's styles (Overskrift 1 and 2) and its colours.
 *   - PDF: drawn to look the same: the logo and the slant are the template's own images, the footer lines are read
 *     from its footer, and the page, margins, sizes and colours are the template's. The template is set in Arial; the
 *     PDF uses the PDF's built-in Helvetica, which has the same letter widths, so nothing has to be embedded.
 * next.config.ts includes the template in the route handlers' server bundle (outputFileTracingIncludes).
 *
 * No libraries: the ZIP is read and written here with Node's zlib, the PNGs are unpacked for the PDF here, and the
 * PDF is written by hand (WinAnsi encoding covers æ, ø, å, « », –).
 */

export const STRATEGY_DOWNLOADS = {
  pdf: `${STRATEGY.path}/boc-strategi-2027-2030.pdf`,
  docx: `${STRATEGY.path}/boc-strategi-2027-2030.docx`,
} as const;

export const LETTER_TEMPLATE = "public/maler/BOC-brevmal.docx";

/** The letter template's bytes, read from the project (the route handlers run on Node). */
export function loadLetterTemplate(): Uint8Array {
  return readFileSync(path.join(process.cwd(), LETTER_TEMPLATE));
}

/** The template's colours (word/styles.xml and the body text): ink, BOC petrol for Overskrift 1, muted, and the BOC yellow. */
const INK = "0B1315";
const PETROL = "125A6B";
const MUTED = "66758A";
const YELLOW = "F7FD00";

/* ─── The document as blocks ──────────────────────────────────────────── */

export type Block = { kind: "title" | "meta" | "quote" | "h1" | "h2" | "p" | "small"; text: string } | { kind: "item"; label: string; text: string };

export function strategyBlocks(): Block[] {
  const out: Block[] = [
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
    out.push({ kind: "h2", text: `${i + 1}. ${q.title}` });
    if (goal) out.push({ kind: "small", text: `Gjelder ${goalHeading(goal)}` });
    q.body.forEach((text) => out.push({ kind: "p", text }));
  });
  return out;
}

/* ─── What the PDF takes from the template ────────────────────────────── */

const EMU_PER_PT = 12700;
const TWIP = 1 / 20;
const utf8 = (b: Uint8Array) => new TextDecoder().decode(b);

interface Picture {
  png: Uint8Array;
  /** Shown size in points, as the template sizes it. */
  width: number;
  height: number;
}

interface LetterLayout {
  pageW: number;
  pageH: number;
  top: number;
  bottom: number;
  left: number;
  right: number;
  /** Distance from the page's top edge to the header, and from the bottom edge to the footer. */
  header: number;
  footer: number;
  logo: Picture;
  slant: Picture;
  /** The footer's text lines; a tab splits a line into a left and a right part (the right one is «Side »). */
  footerLines: string[];
}

function picture(files: Map<string, Uint8Array>, part: "header1" | "footer1"): Picture {
  const xml = utf8(files.get(`word/${part}.xml`)!);
  const rels = utf8(files.get(`word/_rels/${part}.xml.rels`)!);
  const id = xml.match(/r:embed="([^"]+)"/)![1];
  const target = rels.match(new RegExp(`Id="${id}"[^>]*Target="([^"]+)"`))![1];
  const [, cx, cy] = xml.match(/<wp:extent cx="(\d+)" cy="(\d+)"/)!;
  return { png: files.get(`word/${target}`)!, width: Number(cx) / EMU_PER_PT, height: Number(cy) / EMU_PER_PT };
}

const xmlText = (s: string) =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");

export function letterLayout(template: Uint8Array): LetterLayout {
  const files = unzip(template);
  const doc = utf8(files.get("word/document.xml")!);
  const size = doc.match(/<w:pgSz w:w="(\d+)" w:h="(\d+)"/)!;
  const margin = (name: string) => Number(doc.match(new RegExp(`<w:pgMar[^>]* w:${name}="(\\d+)"`))![1]) * TWIP;
  const footer = utf8(files.get("word/footer1.xml")!);
  const footerLines = [...footer.matchAll(/<w:p>[\s\S]*?<\/w:p>/g)]
    .map((p) => [...p[0].matchAll(/<w:t[^>]*>([^<]*)<\/w:t>/g)].map((t) => xmlText(t[1])).join(""))
    .filter((line) => line.trim());
  return {
    pageW: Number(size[1]) * TWIP,
    pageH: Number(size[2]) * TWIP,
    top: margin("top"),
    bottom: margin("bottom"),
    left: margin("left"),
    right: margin("right"),
    header: margin("header"),
    footer: margin("footer"),
    logo: picture(files, "header1"),
    slant: picture(files, "footer1"),
    footerLines,
  };
}

/* ─── PDF ─────────────────────────────────────────────────────────────── */

/** Advance widths (1/1000 em) of Helvetica and Helvetica-Bold (the same as Arial's) for printable ASCII, from Adobe's AFM files. */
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

const rgb = (hex: string) => [0, 2, 4].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(3)).join(" ");

/**
 * Sizes from the template where it has them: body 11 pt with 1.25 line spacing and 8 pt after (w:line 300, w:after 160),
 * Overskrift 1 bold 18 pt in petrol with 12 pt before, Overskrift 2 bold 13 pt in ink with 10 pt before. `before` here
 * also carries the space after the paragraph above.
 */
interface Style {
  font: Font;
  size: number;
  leading: number;
  before: number;
  color: string;
}
const STYLE: Record<Block["kind"], Style> = {
  title: { font: "bold", size: 26, leading: 31, before: 0, color: PETROL },
  meta: { font: "regular", size: 10, leading: 13, before: 4, color: MUTED },
  quote: { font: "italic", size: 13, leading: 18, before: 18, color: INK },
  small: { font: "regular", size: 10, leading: 13, before: 8, color: MUTED },
  h1: { font: "bold", size: 18, leading: 22, before: 22, color: PETROL },
  h2: { font: "bold", size: 13, leading: 16, before: 14, color: INK },
  p: { font: "regular", size: 11, leading: 15.5, before: 8, color: INK },
  item: { font: "regular", size: 11, leading: 15.5, before: 5, color: INK },
};
const ITEM_INDENT = 20;
const FONT_KEY: Record<Font, string> = { regular: "F1", bold: "F2", italic: "F3" };

export function strategyPdf(template: Uint8Array, blocks: Block[] = strategyBlocks()): Uint8Array {
  const L = letterLayout(template);
  const width = L.pageW - L.left - L.right;
  const pages: string[][] = [[]];
  const firstLine = L.pageH - L.top;
  let y = firstLine;
  const draw = (s: string) => pages[pages.length - 1].push(s);
  const newPage = () => {
    pages.push([]);
    y = firstLine;
  };
  const textOp = (x: number, str: string, st: Pick<Style, "font" | "size" | "color">, at: number) =>
    `BT /${FONT_KEY[st.font]} ${st.size} Tf ${rgb(st.color)} rg ${x.toFixed(2)} ${at.toFixed(2)} Td ${pdfString(str)} Tj ET`;
  const text = (x: number, str: string, st: Pick<Style, "font" | "size" | "color">) => draw(textOp(x, str, st, y));
  const lineCount = (b: Block) => wrap(b.text, STYLE[b.kind].font, STYLE[b.kind].size, width - (b.kind === "item" ? ITEM_INDENT : b.kind === "quote" ? 14 : 0)).length;

  blocks.forEach((b, i) => {
    const st = STYLE[b.kind];
    const indent = b.kind === "item" ? ITEM_INDENT : b.kind === "quote" ? 14 : 0;
    const lines = wrap(b.text, st.font, st.size, width - indent);
    const atTop = y === firstLine;
    const gap = atTop ? 0 : st.before;
    // A heading keeps what follows it (further headings, «Gjelder …») and two lines of the first text on its page.
    let keep = 0;
    if (b.kind === "h1" || b.kind === "h2" || b.kind === "title") {
      for (const next of blocks.slice(i + 1)) {
        const ns = STYLE[next.kind];
        if (next.kind === "p" || next.kind === "item" || next.kind === "quote") {
          keep += ns.before + 2 * ns.leading;
          break;
        }
        keep += ns.before + lineCount(next) * ns.leading;
      }
    }
    if (!atTop && y - gap - lines.length * st.leading - keep < L.bottom && (lines.length <= 3 || keep)) newPage();
    else y -= gap;
    if (b.kind === "quote") {
      // The template's yellow, as a bar beside the club's slogan.
      draw(`${rgb(YELLOW)} rg ${L.left} ${(y - st.size - (lines.length - 1) * st.leading - 4).toFixed(2)} 3 ${(st.size + (lines.length - 1) * st.leading + 6).toFixed(2)} re f`);
    }
    lines.forEach((line, n) => {
      // y is the top of the line box; the baseline sits one font size below it.
      if (n === 0) y -= st.size;
      else if (y - st.leading < L.bottom) {
        newPage();
        y -= st.size;
      } else y -= st.leading;
      if (b.kind === "item" && n === 0) text(L.left, b.label, { ...st, font: "bold", color: PETROL });
      text(L.left + indent, line, st);
    });
    y -= st.leading - st.size;
  });

  // Header and footer as in the template: the logo at the header distance from the top; from the bottom up, the
  // footer's last line at the footer distance, the line above it, and the yellow slant over them.
  const foot = { font: "regular" as Font, size: 8, color: MUTED };
  const footLeading = 10;
  const footLines = L.footerLines.map((l) => l.split("\t"));
  const footBase = L.footer + 2;
  const slantY = footBase + footLeading * footLines.length + 1;

  const objects: string[] = [];
  const add = (body: string) => objects.push(body);
  add("<< /Type /Catalog /Pages 2 0 R >>");
  add(""); // the page tree, written when the page objects are known
  add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>");
  add(`<< /Title ${pdfString(STRATEGY.title)} /Author ${pdfString(STRATEGY.club)} /Producer (BOC nettside) >>`);
  const image = (png: Uint8Array) => {
    const img = decodePng(png);
    const mask = add(
      `<< /Type /XObject /Subtype /Image /Width ${img.width} /Height ${img.height} /ColorSpace /DeviceGray /BitsPerComponent 8 /Filter /FlateDecode /Length ${img.alpha.length} >>\nstream\n${latin1(img.alpha)}\nendstream`,
    );
    return add(
      `<< /Type /XObject /Subtype /Image /Width ${img.width} /Height ${img.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /FlateDecode /SMask ${mask} 0 R /Length ${img.rgb.length} >>\nstream\n${latin1(img.rgb)}\nendstream`,
    );
  };
  const logoId = image(L.logo.png);
  const slantId = image(L.slant.png);

  const pageIds: number[] = [];
  pages.forEach((ops, n) => {
    const chrome = [
      `q ${L.logo.width.toFixed(2)} 0 0 ${L.logo.height.toFixed(2)} ${L.left.toFixed(2)} ${(L.pageH - L.header - L.logo.height).toFixed(2)} cm /Im1 Do Q`,
      `q ${L.slant.width.toFixed(2)} 0 0 ${L.slant.height.toFixed(2)} ${L.left.toFixed(2)} ${slantY.toFixed(2)} cm /Im2 Do Q`,
    ];
    footLines.forEach(([left, right], k) => {
      const at = footBase + footLeading * (footLines.length - 1 - k);
      chrome.push(textOp(L.left, left, foot, at));
      if (right !== undefined) {
        // The template's right-hand part is «Side » followed by Word's page number field.
        const label = `${right}${n + 1}`;
        chrome.push(textOp(L.pageW - L.right - textWidth(label, "regular", foot.size), label, foot, at));
      }
    });
    const stream = [...ops, ...chrome].join("\n");
    const contentId = add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    pageIds.push(
      add(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${L.pageW.toFixed(2)} ${L.pageH.toFixed(2)}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> /XObject << /Im1 ${logoId} 0 R /Im2 ${slantId} 0 R >> >> /Contents ${contentId} 0 R >>`,
      ),
    );
  });
  objects[1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  // Every character is a single byte (text through pdfString, images as latin1), so string offsets are byte offsets.
  let pdf = "%PDF-1.4\n%âãÏÓ\n";
  const offsets: number[] = [];
  objects.forEach((body, n) => {
    offsets.push(pdf.length);
    pdf += `${n + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return new Uint8Array(Buffer.from(pdf, "latin1"));
}

const latin1 = (b: Uint8Array) => Buffer.from(b).toString("latin1");

/** An 8-bit RGB or RGBA PNG (what the template holds) as zlib-compressed RGB and alpha planes for a PDF image. */
export function decodePng(png: Uint8Array): { width: number; height: number; rgb: Uint8Array; alpha: Uint8Array } {
  const view = new DataView(png.buffer, png.byteOffset, png.byteLength);
  let width = 0;
  let height = 0;
  let channels = 0;
  const idat: Uint8Array[] = [];
  for (let at = 8; at < png.length;) {
    const length = view.getUint32(at);
    const type = String.fromCharCode(...png.subarray(at + 4, at + 8));
    const data = png.subarray(at + 8, at + 8 + length);
    if (type === "IHDR") {
      width = view.getUint32(at + 8);
      height = view.getUint32(at + 12);
      const [depth, colour, , , interlace] = data.subarray(8, 13);
      if (depth !== 8 || interlace !== 0 || (colour !== 6 && colour !== 2)) throw new Error("Bare 8-bits RGB/RGBA-PNG uten interlace støttes.");
      channels = colour === 6 ? 4 : 3;
    } else if (type === "IDAT") idat.push(data);
    at += 12 + length;
  }
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * channels;
  const pixels = new Uint8Array(height * stride);
  for (let row = 0; row < height; row++) {
    const filter = raw[row * (stride + 1)];
    const line = raw.subarray(row * (stride + 1) + 1, (row + 1) * (stride + 1));
    const out = pixels.subarray(row * stride, (row + 1) * stride);
    const prev = row > 0 ? pixels.subarray((row - 1) * stride, row * stride) : null;
    for (let i = 0; i < stride; i++) {
      const a = i >= channels ? out[i - channels] : 0;
      const b = prev ? prev[i] : 0;
      const c = prev && i >= channels ? prev[i - channels] : 0;
      let v = line[i];
      if (filter === 1) v += a;
      else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      out[i] = v & 0xff;
    }
  }
  const rgb = new Uint8Array(width * height * 3);
  const alpha = new Uint8Array(width * height).fill(255);
  for (let p = 0; p < width * height; p++) {
    rgb.set(pixels.subarray(p * channels, p * channels + 3), p * 3);
    if (channels === 4) alpha[p] = pixels[p * channels + 3];
  }
  return { width, height, rgb: deflateSync(rgb), alpha: deflateSync(alpha) };
}

/* ─── Word (.docx) ────────────────────────────────────────────────────── */

const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** One run in the template's way: Arial set on every run, as the template does, and the run's own properties. */
function run(t: string, props: { bold?: boolean; italic?: boolean; color?: string; half?: number } = {}): string {
  const rPr = [
    '<w:rFonts w:ascii="Arial" w:cs="Arial" w:eastAsia="Arial" w:hAnsi="Arial"/>',
    props.bold ? "<w:b/><w:bCs/>" : "",
    props.italic ? "<w:i/><w:iCs/>" : "",
    props.color ? `<w:color w:val="${props.color}"/>` : "",
    props.half ? `<w:sz w:val="${props.half}"/><w:szCs w:val="${props.half}"/>` : "",
  ].join("");
  return `<w:r><w:rPr>${rPr}</w:rPr><w:t xml:space="preserve">${xml(t)}</w:t></w:r>`;
}

function docxParagraph(b: Block): string {
  const body = '<w:spacing w:after="160" w:line="300"/>';
  switch (b.kind) {
    case "title":
      return `<w:p><w:pPr><w:pStyle w:val="Title"/><w:spacing w:after="80"/></w:pPr>${run(b.text, { bold: true, color: PETROL, half: 52 })}</w:p>`;
    case "meta":
      return `<w:p><w:pPr><w:spacing w:after="0"/></w:pPr>${run(b.text, { color: MUTED, half: 20 })}</w:p>`;
    case "small":
      return `<w:p><w:pPr><w:spacing w:before="40" w:after="120"/></w:pPr>${run(b.text, { color: MUTED, half: 20 })}</w:p>`;
    case "quote":
      return `<w:p><w:pPr><w:pBdr><w:left w:val="single" w:sz="24" w:space="8" w:color="${YELLOW}"/></w:pBdr><w:spacing w:before="320" w:after="200"/><w:ind w:left="200"/></w:pPr>${run(b.text, { italic: true, half: 26 })}</w:p>`;
    case "h1":
      return `<w:p><w:pPr><w:pStyle w:val="Heading1"/><w:keepNext/></w:pPr>${run(b.text)}</w:p>`;
    case "h2":
      return `<w:p><w:pPr><w:pStyle w:val="Heading2"/><w:keepNext/></w:pPr>${run(b.text)}</w:p>`;
    case "item":
      return `<w:p><w:pPr><w:tabs><w:tab w:val="left" w:pos="397"/></w:tabs><w:spacing w:after="100" w:line="300"/><w:ind w:left="397" w:hanging="397"/></w:pPr>${run(b.label, { bold: true, color: PETROL })}<w:r><w:tab/></w:r>${run(b.text)}</w:p>`;
    default:
      return `<w:p><w:pPr>${body}</w:pPr>${run(b.text)}</w:p>`;
  }
}

/** The template with the letter's body replaced by the strategy; header, footer, styles, pictures and page setup kept. */
export function strategyDocx(template: Uint8Array, blocks: Block[] = strategyBlocks(), now = new Date()): Uint8Array {
  const files = unzip(template);
  const doc = utf8(files.get("word/document.xml")!);
  const start = doc.indexOf("<w:body>") + "<w:body>".length;
  const sectPr = doc.slice(doc.lastIndexOf("<w:sectPr"), doc.indexOf("</w:body>"));
  files.set("word/document.xml", new TextEncoder().encode(`${doc.slice(0, start)}${blocks.map(docxParagraph).join("")}${sectPr}</w:body></w:document>`));

  const core = files.get("docProps/core.xml");
  if (core) {
    const stamp = now.toISOString().replace(/\.\d+Z$/, "Z");
    const title = `<dc:title>${xml(STRATEGY.title)}</dc:title>`;
    let s = utf8(core);
    s = /<dc:title>[\s\S]*?<\/dc:title>|<dc:title\/>/.test(s)
      ? s.replace(/<dc:title>[\s\S]*?<\/dc:title>|<dc:title\/>/, title)
      : s.replace("</cp:coreProperties>", `${title}</cp:coreProperties>`);
    s = s.replace(/(<dcterms:created[^>]*>)[^<]*/, `$1${stamp}`).replace(/(<dcterms:modified[^>]*>)[^<]*/, `$1${stamp}`);
    files.set("docProps/core.xml", new TextEncoder().encode(s));
  }
  return zip([...files.entries()]);
}

/* ─── ZIP, read and written with Node's zlib ──────────────────────────── */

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

/** The files of a ZIP (stored or deflated), in the order of its central directory. */
export function unzip(data: Uint8Array): Map<string, Uint8Array> {
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  let end = data.length - 22;
  while (end >= 0 && view.getUint32(end, true) !== 0x06054b50) end--;
  if (end < 0) throw new Error("Ikke en ZIP-fil.");
  const count = view.getUint16(end + 10, true);
  let at = view.getUint32(end + 16, true);
  const files = new Map<string, Uint8Array>();
  for (let n = 0; n < count; n++) {
    const method = view.getUint16(at + 10, true);
    const size = view.getUint32(at + 20, true);
    const nameLength = view.getUint16(at + 28, true);
    const extra = view.getUint16(at + 30, true);
    const comment = view.getUint16(at + 32, true);
    const local = view.getUint32(at + 42, true);
    const name = utf8(data.subarray(at + 46, at + 46 + nameLength));
    const begin = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
    const raw = data.subarray(begin, begin + size);
    files.set(name, method === 0 ? raw : new Uint8Array(inflateRawSync(raw)));
    at += 46 + nameLength + extra + comment;
  }
  return files;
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
    const packed = new Uint8Array(deflateRawSync(data));
    const header = (sig: number, size: number) => {
      const v = new DataView(new ArrayBuffer(size));
      v.setUint32(0, sig, true);
      return v;
    };
    const local = header(0x04034b50, 30);
    local.setUint16(4, 20, true);
    local.setUint16(6, 0x0800, true); // names in UTF-8
    local.setUint16(8, 8, true); // deflated
    local.setUint16(10, DOS_TIME, true);
    local.setUint16(12, DOS_DATE, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, packed.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, nameBytes.length, true);
    chunks.push(new Uint8Array(local.buffer), nameBytes, packed);

    const dir = header(0x02014b50, 46);
    dir.setUint16(4, 20, true);
    dir.setUint16(6, 20, true);
    dir.setUint16(8, 0x0800, true);
    dir.setUint16(10, 8, true);
    dir.setUint16(12, DOS_TIME, true);
    dir.setUint16(14, DOS_DATE, true);
    dir.setUint32(16, crc, true);
    dir.setUint32(20, packed.length, true);
    dir.setUint32(24, data.length, true);
    dir.setUint16(28, nameBytes.length, true);
    dir.setUint32(42, offset, true);
    central.push(new Uint8Array(dir.buffer), nameBytes);
    offset += 30 + nameBytes.length + packed.length;
  }
  const centralSize = central.reduce((n, c) => n + c.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, entries.length, true);
  end.setUint16(10, entries.length, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, offset, true);
  return new Uint8Array(Buffer.concat([...chunks, ...central, new Uint8Array(end.buffer)]));
}
