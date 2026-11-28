import { describe, expect, it } from "vitest";
import { crc32, strategyBlocks, strategyDocx, strategyPdf, textWidth, wrap } from "../strategy-document";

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
    const pdf = latin1(strategyPdf());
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

  it("writes a .docx ZIP with the document part", () => {
    const docx = strategyDocx();
    expect(latin1(docx.slice(0, 2))).toBe("PK");
    const s = new TextDecoder().decode(docx);
    expect(s).toContain("word/document.xml");
    expect(s).toContain("Åpne spørsmål til styret");
  });

  it("computes CRC-32 like zip does", () => {
    expect(crc32(new TextEncoder().encode("123456789"))).toBe(0xcbf43926);
  });
});
