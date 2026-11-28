import { loadSite } from "@/lib/data/queries";
import { loadLetterTemplate, strategyPdf } from "@/lib/strategy-document";

export const dynamic = "force-dynamic";

/** The strategy document as PDF (lib/strategy-document.ts), made from the current text on every request in the club's letter template. */
export async function GET() {
  const { db } = await loadSite();
  if (db.club.id !== "boc") return new Response("Fant ikke siden", { status: 404 });
  return new Response(new Blob([strategyPdf(loadLetterTemplate()) as Uint8Array<ArrayBuffer>]), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="boc-strategi-2027-2030.pdf"',
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
