import { describe, expect, it } from "vitest";
import { crc32, letterLayout, loadLetterTemplate, strategyBlocks, strategyDocx, strategyPdf, textWidth, unzip, wrap } from "../strategy-document";

const template = loadLetterTemplate();

const latin1 = (b: Uint8Array) => Array.from(b, (c) => String.fromCharCode(c)).join("");

describe("strategy document", () => {
  it("has the goals and the open questions for the board", () => {
    const text = strategyBlocks().map((b) => b.text);
    expect(text).toContain("Mål 1 – Trening og aktivitet");
    expect(text).toContain("Åpne spørsmål til styret");
    expect(text.some((t) => t.startsWith("Innspill fra Eivind Lundstrøm"))).toBe(true);
  });

  it("wraps within the width", () => {
    const lines = wrap("Rekruttere barn og unge under 19 år, blant annet gjennom skolene og målrettet markedsføring.", "regular", 10.5, 150);
    expect(lines.length).toBeGreaterThan(1);
    for (const l of lines) expect(textWidth(l, "regular", 10.5)).toBeLessThanOrEqual(150);
  });

  it("writes a PDF whose cross-reference table points at its objects", () => {
    const pdf = latin1(strategyPdf(template));
    expect(pdf.startsWith("%PDF-1.4")).toBe(true);
    const xref = Number(pdf.match(/startxref\n(\d+)/)![1]);
    expect(pdf.slice(xref, xref + 4)).toBe("xref");
    const offsets = [...pdf.slice(xref).matchAll(/^(\d{10}) 00000 n $/gm)].map((m) => Number(m[1]));
    offsets.forEach((o, i) => expect(pdf.slice(o, o + `${i + 1} 0 obj`.length)).toBe(`${i + 1} 0 obj`));
    for (const m of pdf.matchAll(/<< \/Length (\d+) >>\nstream\n/g)) {
      const start = m.index! + m[0].length;
      expect(pdf.slice(start + Number(m[1]), start + Number(m[1]) + 10)).toBe("\nendstream");
    }
    // æ, ø and å in WinAnsi, not as UTF-8.
    expect(pdf).toContain("(Virksomhetsidé)");
  });

  it("builds the .docx on the letter template, keeping its header, footer and styles", () => {
    const files = unzip(strategyDocx(template));
    const original = unzip(template);
    for (const part of ["word/header1.xml", "word/footer1.xml", "word/styles.xml", "word/media/image1.png", "word/media/image2.png"]) {
      expect(files.get(part)).toEqual(original.get(part));
    }
    const doc = new TextDecoder().decode(files.get("word/document.xml"));
    expect(doc).toContain("Åpne spørsmål til styret");
    expect(doc).toContain('<w:pStyle w:val="Heading1"/>');
    expect(doc).toContain('<w:headerReference w:type="default"');
    expect(doc).not.toContain("[Mottakers navn]");
  });

  it("reads the PDF's page, pictures and footer from the template", () => {
    const l = letterLayout(template);
    expect(Math.round(l.pageW)).toBe(595);
    expect(l.logo.width).toBeGreaterThan(0);
    expect(l.footerLines[0]).toContain("Bærum og Omegn Cykleklubb");
    expect(l.footerLines[0]).toContain("\t");
  });

  it("computes CRC-32 like zip does", () => {
    expect(crc32(new TextEncoder().encode("123456789"))).toBe(0xcbf43926);
  });
});
