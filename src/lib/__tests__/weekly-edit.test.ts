import { describe, expect, it } from "vitest";
import { applyOverrides, diffFromSeed } from "../data/overrides";
import { buildSeed, withOccurrences } from "../data/seed";
import { withDraft } from "../group-draft";
import { cropOf, withCrop } from "../photo-crop";
import { applyWeekly, toWeeklyInput, weeklyProblem } from "../weekly-edit";

const TODAY = "2026-11-30";

describe("weekly sessions edited in admin", () => {
  const seed = buildSeed(TODAY, "boc");
  const own = seed.series.find((s) => s.from <= TODAY && s.to > TODAY)!;
  const nodeId = own.nodeId;
  const rows = [own, ...seed.series.filter((s) => s.nodeId === nodeId && s.id !== own.id)].map(toWeeklyInput);

  it("changes a session, keeps its other fields and leaves other groups alone", () => {
    const changed = rows.map((r, i) => (i === 0 ? { ...r, start: "17:00", end: "18:00" } : r));
    const next = applyWeekly(seed.series, nodeId, changed, (i) => `ny-${i}`);
    const first = next.find((s) => s.id === rows[0].id)!;
    expect(first.start).toBe("17:00");
    expect(first.seasonal).toBe(seed.series.find((s) => s.id === rows[0].id)!.seasonal);
    expect(next.filter((s) => s.nodeId !== nodeId)).toEqual(seed.series.filter((s) => s.nodeId !== nodeId));
  });

  it("refuses ids the group does not have, and times that end before they start", () => {
    const venues = seed.venues;
    const mine = seed.series.filter((s) => s.nodeId === nodeId);
    const other = seed.series.find((s) => s.nodeId !== nodeId)!;
    expect(weeklyProblem([{ ...rows[0], id: other.id }], mine, venues)).toMatch(/endret et annet sted/);
    expect(weeklyProblem([{ ...rows[0], start: "19:00", end: "18:00" }], mine, venues)).toMatch(/slutt må være etter start/);
    expect(weeklyProblem(rows, mine, venues)).toBeNull();
  });

  it("makes the dated occurrences again, and never stores them", () => {
    const db = buildSeed(TODAY, "boc");
    db.series = applyWeekly(db.series, nodeId, [{ ...rows[0], weekday: rows[0].weekday === 1 ? 2 : 1 }], () => "x");
    withOccurrences(db);
    const occurrences = db.activities.filter((a) => a.seriesId === rows[0].id);
    expect(occurrences.length).toBeGreaterThan(0);

    const stored = diffFromSeed(buildSeed(TODAY, "boc"), db);
    const kept = Object.values(stored.collections.activities?.upsert ?? {}) as { seriesId?: string }[];
    expect(kept.some((a) => a.seriesId)).toBe(false);

    const back = applyOverrides(buildSeed(TODAY, "boc"), stored);
    expect(back.activities.filter((a) => a.seriesId === rows[0].id).map((a) => a.date)).toEqual(occurrences.map((a) => a.date));
  });
});

describe("a group's draft", () => {
  it("is laid over a copy for the preview, and the stored content is not touched", () => {
    const db = buildSeed(TODAY, "boc");
    const node = db.nodes.find((n) => n.kind === "discipline")!;
    node.draft = { summary: "Utkast", description: "Ny tekst", joinInfo: "", firstTraining: {}, savedAt: `${TODAY}T10:00`, savedByUserId: "u" };
    const preview = withDraft(db, node.id)!;
    expect(preview.nodes.find((n) => n.id === node.id)!.description).toBe("Ny tekst");
    expect(db.nodes.find((n) => n.id === node.id)!.description).not.toBe("Ny tekst");
  });
});

describe("photo crop", () => {
  it("keeps a separate crop for wide screens only when asked", () => {
    const photo = buildSeed(TODAY, "boc").photos[0];
    const same = withCrop(photo, { focal: { x: 20, y: 70 }, zoom: 1.5 });
    expect(same.mdFocal).toBeUndefined();
    expect(cropOf(same)).toEqual({ focal: { x: 20, y: 70 }, zoom: 1.5 });
    const separate = withCrop(photo, { focal: { x: 20, y: 70 }, zoom: 1.5, desktop: { focal: { x: 50, y: 30 }, zoom: 1 } });
    expect(separate.mdFocal).toEqual({ x: 50, y: 30 });
    expect(separate.mdZoom).toBe(1);
  });
});
