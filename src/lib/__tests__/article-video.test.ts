import { describe, expect, it } from "vitest";
import { isVideoPathFor, referencedVideos, unreferencedVideos, videoPath, videoProblem } from "../article-video";
import { buildSeed } from "../data/seed";
import { trashArticle } from "../deletion";
import { mergePeople } from "../merge-people";
import { createOrg } from "../org";
import { anonymisePerson } from "../privacy";
import type { ArticleVideo, Db } from "../types";
import { MAX_VIDEO_BYTES } from "../upload-limits";

const film = (over: Partial<ArticleVideo> = {}): ArticleVideo => ({
  src: "https://x.supabase.co/storage/v1/object/public/portraits/boc/video-abc-0123abcd.mp4",
  contentType: "video/mp4",
  bytes: 1_300_000,
  width: 1920,
  height: 1080,
  photographer: { kind: "club", name: "BOC" },
  personIds: [],
  uploadedByUserId: "u",
  uploadedAt: "2026-11-28T10:00",
  ...over,
});

const withFilm = (video: ArticleVideo): { db: Db; articleId: string } => {
  const db = buildSeed("2026-11-28", "boc");
  const article = db.articles.find((a) => a.status === "published")!;
  article.video = video;
  return { db, articleId: article.id };
};

describe("videoProblem", () => {
  it("takes MP4 and iPhone films within the limit", () => {
    expect(videoProblem("video/mp4", 1_300_000)).toBeNull();
    expect(videoProblem("video/quicktime", MAX_VIDEO_BYTES)).toBeNull();
  });
  it("refuses other files, empty ones and those over 25 MB", () => {
    expect(videoProblem("video/webm", 1000)).toMatch(/MP4/);
    expect(videoProblem("image/jpeg", 1000)).toMatch(/MP4/);
    expect(videoProblem("video/mp4", 0)).toMatch(/tom/);
    expect(videoProblem("video/mp4", MAX_VIDEO_BYTES + 1)).toMatch(/for stor/);
  });
});

describe("storage paths", () => {
  it("accepts only paths the server could have handed out for the club", () => {
    const path = videoPath("boc", "m1abc", "0123abcd", "video/quicktime");
    expect(path).toBe("boc/video-m1abc-0123abcd.mov");
    expect(isVideoPathFor("boc", path)).toBe(true);
    expect(isVideoPathFor("osk", path)).toBe(false);
    expect(isVideoPathFor("boc", "boc/../osk/video-m1abc-0123abcd.mp4")).toBe(false);
    expect(isVideoPathFor("boc", "boc/portrett.jpg")).toBe(false);
  });
});

describe("which film files may be deleted", () => {
  it("keeps a film while its article is in the trash, and lets it go when the copy runs out", () => {
    const { db, articleId } = withFilm(film());
    const before = referencedVideos(db);
    trashArticle(db, articleId, "u", "2026-11-28T10:00", "Slettet");
    expect(unreferencedVideos(before, referencedVideos(db))).toEqual([]);
    const later = referencedVideos(db);
    for (const e of db.audit) if (e.deletedArticle?.article.id === articleId) delete e.deletedArticle;
    expect(unreferencedVideos(later, referencedVideos(db))).toEqual([film().src]);
  });
});

describe("anonymising someone in a film", () => {
  it("takes the film off the article, so the action deletes the file", () => {
    const seed = buildSeed("2026-11-28", "boc");
    const person = seed.people.find((p) => p.privacy.status === "visible")!;
    const { db, articleId } = withFilm(film({ personIds: [person.id] }));
    const before = referencedVideos(db);
    const report = anonymisePerson(db, createOrg(db.nodes), person.id, "u", "2026-11-28T10:00");
    expect(db.articles.find((a) => a.id === articleId)!.video).toBeUndefined();
    expect(report.videosRemoved).toEqual([articleId]);
    expect(report.articlesChanged).toContain(articleId);
    expect(unreferencedVideos(before, referencedVideos(db))).toEqual([film().src]);
  });

  it("credits a film the person took to the club instead, and keeps it", () => {
    const seed = buildSeed("2026-11-28", "boc");
    const person = seed.people.find((p) => p.privacy.status === "visible")!;
    const { db, articleId } = withFilm(film({ photographer: { kind: "member", refId: person.id, name: "Kari Berg" } }));
    anonymisePerson(db, createOrg(db.nodes), person.id, "u", "2026-11-28T10:00");
    const video = db.articles.find((a) => a.id === articleId)!.video!;
    expect(video.photographer).toEqual({ kind: "club", name: db.club.shortName });
  });
});

describe("merging people", () => {
  it("moves the film's marking to the person kept", () => {
    const seed = buildSeed("2026-11-28", "boc");
    const [keep, other] = seed.people.filter((p) => p.privacy.status === "visible");
    const { db, articleId } = withFilm(film({ personIds: [other.id] }));
    mergePeople(db, keep.id, [keep.id, other.id], "u", "2026-11-28T10:00");
    expect(db.articles.find((a) => a.id === articleId)!.video!.personIds).toEqual([keep.id]);
  });
});
