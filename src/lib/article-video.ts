import { MAX_VIDEO_BYTES, VIDEO_TYPES } from "./upload-limits";
import type { ArticleVideo, Db } from "./types";

/**
 * Films on articles (Article.video), shown at the top of the article page in the main picture's place.
 *
 * Upload: the browser asks for a signed upload (startArticleVideoUpload in actions.ts, which checks access, type and
 * size), sends the file straight to the club's Supabase storage, and then asks the server to put it on the article
 * (setArticleVideo), with who took it and who is in it. The server checks that the file is where it said, is a film and
 * is not too big, before the article points at it. Without Supabase (development, previews) the file goes with the
 * request instead and is kept in memory, up to the server's own request limit.
 *
 * The file is deleted when the film is replaced or taken off, when anonymising someone in it takes it down, and when
 * the article's copy in the trash runs out (unreferencedVideos, comparing before and after a change).
 */

export const VIDEO_EXT: Record<ArticleVideo["contentType"], string> = { "video/mp4": "mp4", "video/quicktime": "mov" };

export const isVideoType = (t: string): t is ArticleVideo["contentType"] => (VIDEO_TYPES as readonly string[]).includes(t);

/** What is wrong with a film the browser describes, or null. */
export function videoProblem(contentType: string, bytes: number): string | null {
  if (!isVideoType(contentType)) return "Velg en video i MP4-format, eller en video fra iPhone (MOV).";
  if (!(bytes > 0)) return "Videoen er tom.";
  if (bytes > MAX_VIDEO_BYTES) return `Videoen er for stor (${(bytes / 1_000_000).toFixed(1).replace(".", ",")} MB). Største størrelse er ${MAX_VIDEO_BYTES / 1_000_000} MB.`;
  return null;
}

/** Where a club's article films lie in storage: a random name under the club, never reused. */
export const videoPath = (clubId: string, stamp: string, random: string, contentType: ArticleVideo["contentType"]) =>
  `${clubId}/video-${stamp}-${random}.${VIDEO_EXT[contentType]}`;

/** Whether a storage path is one startArticleVideoUpload could have handed out for this club. */
export const isVideoPathFor = (clubId: string, path: string) => new RegExp(`^${clubId.replace(/[^a-z0-9-]/gi, "")}/video-[a-z0-9]+-[0-9a-f]{8}\\.(mp4|mov)$`).test(path);

/** Every film file the database points at: on articles, and on articles in the trash (they can be restored). */
export function referencedVideos(db: Db): Set<string> {
  const out = new Set<string>();
  for (const a of db.articles) if (a.video) out.add(a.video.src);
  for (const e of db.audit) if (e.deletedArticle?.article.video) out.add(e.deletedArticle.article.video.src);
  return out;
}

/** Files that were pointed at before a change and are not any more: safe to delete. */
export const unreferencedVideos = (before: Set<string>, after: Set<string>) => [...before].filter((src) => !after.has(src));
