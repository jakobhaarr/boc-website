import { describe, expect, it } from "vitest";
import { applyOverrides } from "../data/overrides";
import { buildSeed } from "../data/seed";

const TODAY = "2026-11-30";

describe("applyOverrides: the club record", () => {
  it("takes the club's pictures from the code, not from an older copy saved in admin", () => {
    const seed = buildSeed(TODAY, "boc");
    // A copy saved from admin before /bli-med had a picture of its own, and with an older front page picture.
    const older = { ...seed.club };
    delete older.joinPagePhotoId;
    const stored = { ...older, heroPhotoId: "b-ph-old-hero", membership: { ...seed.club.membership, note: "Lagret i admin." } };

    const db = applyOverrides(buildSeed(TODAY, "boc"), { club: stored, collections: {} });

    expect(db.club.joinPagePhotoId).toBe(seed.club.joinPagePhotoId);
    expect(db.club.heroPhotoId).toBe(seed.club.heroPhotoId);
    // What admin can change is still the stored copy's.
    expect(db.club.membership.note).toBe("Lagret i admin.");
  });
});
