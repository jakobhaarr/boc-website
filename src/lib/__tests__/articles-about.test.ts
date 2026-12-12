import { describe, expect, it } from "vitest";
import { articlesAbout } from "../content";
import type { Article, Db } from "../types";

const article = (id: string, title: string, extra: Partial<Article> = {}): Article => ({
  id,
  slug: id,
  nodeId: "b-boc",
  title: [{ type: "text", text: title }],
  blocks: [],
  status: "published",
  authorUserId: "u",
  createdAt: "2026-11-01T08:00",
  publishedAt: "2026-11-01T09:00",
  onHomepage: false,
  ...extra,
});

const db = (articles: Article[]) => ({ articles }) as unknown as Db;

describe("articlesAbout", () => {
  it("finds posts that name the subject in the title, in any case", () => {
    const found = articlesAbout(db([article("a", "Bærum Sykkelpark: nye tegninger"), article("b", "Mer penger til sykkelparken"), article("c", "Sesongstart BMX")]), [
      "sykkelpark",
    ]);
    expect(found.map((a) => a.id).sort()).toEqual(["a", "b"]);
  });
  it("does not count a post that names the subject only in its ingress", () => {
    const report = article("r", "RegionsCup på hjemmebane", { lead: [{ type: "text", text: "122 ryttere til start i Bærum Sykkelpark." }] });
    expect(articlesAbout(db([report]), ["sykkelpark"])).toEqual([]);
  });
  it("leaves out drafts and member stories", () => {
    const draft = article("d", "Bærum Sykkelpark", { status: "draft" as Article["status"] });
    const story = article("s", "Sykkelparken og meg", { memberStory: true });
    expect(articlesAbout(db([draft, story]), ["sykkelpark"])).toEqual([]);
  });
  it("finds nothing without words", () => expect(articlesAbout(db([article("a", "Bærum Sykkelpark")]), [" "])).toEqual([]));
});
