import { describe, expect, it } from "vitest";
import { choiceLabel, createOrg, nodeChoices } from "../org";
import type { OrgNode } from "../types";

const node = (id: string, parentId: string | null, kind: string, name: string, sortOrder = 0) => ({ id, parentId, kind, name, slug: id, sortOrder }) as unknown as OrgNode;

describe("the groups to choose among in admin", () => {
  it("a club with one sport leaves the sport out, and the sport and the club out of the list", () => {
    const org = createOrg([
      node("club", null, "club", "BOC"),
      node("sykkel", "club", "sport", "Sykkel"),
      node("terreng", "sykkel", "discipline", "Terreng", 1),
      node("rekrutt", "terreng", "team", "Terreng Rekrutt", 2),
    ]);
    expect(choiceLabel(org, "rekrutt")).toBe("Terreng › Terreng Rekrutt");
    expect(choiceLabel(org, "sykkel")).toBe("");
    expect(nodeChoices(org)).toEqual([
      { id: "terreng", label: "Terreng" },
      { id: "rekrutt", label: "Terreng › Terreng Rekrutt" },
    ]);
  });

  it("a club with several sports keeps each sport, by name", () => {
    const org = createOrg([
      node("club", null, "club", "OSK"),
      node("fotball", "club", "sport", "Fotball", 1),
      node("ski", "club", "sport", "Langrenn", 2),
      node("j16", "fotball", "team", "J16", 3),
    ]);
    expect(nodeChoices(org).map((c) => c.label)).toEqual(["Fotball", "Fotball › J16", "Langrenn"]);
  });

  it("keeps to the nodes it is given", () => {
    const org = createOrg([node("club", null, "club", "OSK"), node("fotball", "club", "sport", "Fotball", 1), node("ski", "club", "sport", "Langrenn", 2)]);
    expect(nodeChoices(org, [org.get("ski")!])).toEqual([{ id: "ski", label: "Langrenn" }]);
  });
});
