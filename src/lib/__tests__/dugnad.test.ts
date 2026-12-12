import { describe, expect, it } from "vitest";
import { dugnadsOnNode, isSpond, shownDugnads, validateDugnad, type DugnadInput } from "../dugnad";
import { createOrg } from "../org";
import { canEditDugnad, canPostDugnad, dugnadTargets } from "../permissions";
import type { DugnadNeed, OrgNode, User } from "../types";

const need = (over: Partial<DugnadNeed> = {}): DugnadNeed => ({
  id: "dg1",
  title: "Kiosk",
  summary: "Selge vafler",
  date: "2026-12-20",
  href: "https://spond.com/client/sponds/ABC",
  nodeIds: ["g1"],
  createdAt: "2026-12-01T10:00",
  createdByUserId: "u1",
  ...over,
});

const input = (over: Partial<DugnadInput> = {}): DugnadInput => ({
  title: "Kiosk på klubbløpet",
  summary: "Selge vafler og kaffe.",
  date: "2026-12-20",
  start: "10:00",
  end: "14:00",
  place: "Bærum Sykkelpark",
  peopleNeeded: "6",
  href: "https://spond.com/client/sponds/ABC",
  nodeIds: ["g1"],
  ...over,
});

const TODAY = "2026-12-12";
const allowed = new Set(["g1", "g2"]);

describe("what the site shows", () => {
  const db = {
    dugnads: [
      need({ id: "a", date: "2026-12-11" }),
      need({ id: "b", date: "2026-12-12" }),
      need({ id: "c", date: "2026-12-30", nodeIds: ["g2"] }),
      need({ id: "d", date: "2026-12-20", nodeIds: ["g1", "g2"] }),
    ],
  };
  it("keeps a need on its own day and drops it the day after, soonest first", () => expect(shownDugnads(db, TODAY).map((n) => n.id)).toEqual(["b", "d", "c"]));
  it("puts a need on each of its groups' pages", () => {
    expect(dugnadsOnNode(db, TODAY, "g1").map((n) => n.id)).toEqual(["b", "d"]);
    expect(dugnadsOnNode(db, TODAY, "g2").map((n) => n.id)).toEqual(["d", "c"]);
  });
  it("tells Spond from other links", () => {
    expect(isSpond("https://spond.com/client/sponds/ABC")).toBe(true);
    expect(isSpond("https://group.spond.com/x")).toBe(true);
    expect(isSpond("https://notspond.com/x")).toBe(false);
  });
});

describe("validateDugnad", () => {
  it("accepts a full need and trims it", () => {
    const res = validateDugnad(input({ title: "  Kiosk   på klubbløpet " }), allowed, TODAY);
    expect(res).toEqual({
      ok: true,
      value: {
        title: "Kiosk på klubbløpet",
        summary: "Selge vafler og kaffe.",
        date: "2026-12-20",
        start: "10:00",
        end: "14:00",
        place: "Bærum Sykkelpark",
        peopleNeeded: 6,
        href: "https://spond.com/client/sponds/ABC",
        nodeIds: ["g1"],
      },
    });
  });
  it("leaves out what was not filled in", () => {
    const res = validateDugnad(input({ start: "", end: "", place: "", peopleNeeded: "" }), allowed, TODAY);
    expect(res.ok && Object.keys(res.value).sort()).toEqual(["date", "href", "nodeIds", "summary", "title"]);
  });
  it("refuses a group the person does not run", () => {
    expect(validateDugnad(input({ nodeIds: ["g1", "g3"] }), allowed, TODAY)).toEqual({ ok: false, error: "Du kan bare legge ut dugnad for grupper du er admin for." });
  });
  it("needs at least one group", () => expect(validateDugnad(input({ nodeIds: [] }), allowed, TODAY).ok).toBe(false));
  it("needs an https link", () => {
    expect(validateDugnad(input({ href: "http://spond.com/x" }), allowed, TODAY).ok).toBe(false);
    expect(validateDugnad(input({ href: "" }), allowed, TODAY).ok).toBe(false);
  });
  it("refuses a past date, unless an edit keeps the one it had", () => {
    expect(validateDugnad(input({ date: "2026-12-11" }), allowed, TODAY).ok).toBe(false);
    expect(validateDugnad(input({ date: "2026-12-12" }), allowed, TODAY).ok).toBe(true);
    expect(validateDugnad(input({ date: "2026-12-11" }), allowed, TODAY, "2026-12-11").ok).toBe(true);
  });
  it("refuses dates and times that do not exist", () => {
    expect(validateDugnad(input({ date: "2026-02-30" }), allowed, TODAY).ok).toBe(false);
    expect(validateDugnad(input({ start: "25:00" }), allowed, TODAY).ok).toBe(false);
  });
  it("wants the end after the start, and a start before an end", () => {
    expect(validateDugnad(input({ start: "14:00", end: "10:00" }), allowed, TODAY).ok).toBe(false);
    expect(validateDugnad(input({ start: "", end: "14:00" }), allowed, TODAY).ok).toBe(false);
  });
  it("wants a whole number of people", () => {
    expect(validateDugnad(input({ peopleNeeded: "0" }), allowed, TODAY).ok).toBe(false);
    expect(validateDugnad(input({ peopleNeeded: "2.5" }), allowed, TODAY).ok).toBe(false);
  });
});

describe("who may put out a dugnad", () => {
  const node = (id: string, parentId: string | null, kind: string, sortOrder = 0) => ({ id, parentId, kind, name: id, slug: id, sortOrder }) as unknown as OrgNode;
  const org = createOrg([node("club", null, "club"), node("sport", "club", "sport", 1), node("g1", "sport", "team", 2), node("g2", "sport", "team", 3)]);
  const U = (roles: User["roles"]) => ({ id: "u", roles }) as unknown as User;
  const groupAdmin = U([{ role: "groupAdmin", nodeId: "g1" }]);
  const sectionAdmin = U([{ role: "sectionAdmin", nodeId: "sport" }]);
  const writer = U([{ role: "contributor", nodeId: "g1" }]);

  it("a group admin, for their own group only", () => {
    expect(canPostDugnad(groupAdmin, org, "g1")).toBe(true);
    expect(canPostDugnad(groupAdmin, org, "g2")).toBe(false);
    expect(dugnadTargets(groupAdmin, org).map((n) => n.id)).toEqual(["g1"]);
  });
  it("a section admin, for the section and everything in it", () => expect(dugnadTargets(sectionAdmin, org).map((n) => n.id)).toEqual(["sport", "g1", "g2"]));
  it("not someone who only writes posts", () => expect(dugnadTargets(writer, org)).toEqual([]));
  it("changes a need only when running all its groups", () => {
    expect(canEditDugnad(groupAdmin, org, { nodeIds: ["g1"] })).toBe(true);
    expect(canEditDugnad(groupAdmin, org, { nodeIds: ["g1", "g2"] })).toBe(false);
    expect(canEditDugnad(sectionAdmin, org, { nodeIds: ["g1", "g2"] })).toBe(true);
  });
});
