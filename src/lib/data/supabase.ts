import { isPreview, previewMayPersist } from "../env";
import type { Overrides } from "./overrides";

/**
 * Admin's changes, one row per club, in Supabase over its REST API (plain
 * fetch, no client package). Server-side only: the service-role key never
 * reaches the browser. Without SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY
 * the store keeps everything in memory, as before.
 *
 * Table (run once in Supabase's SQL editor):
 *
 *   create table club_overrides (
 *     club_id text primary key,
 *     version integer not null default 1,
 *     data jsonb not null,
 *     updated_at timestamptz not null default now()
 *   );
 *   alter table club_overrides enable row level security;
 *
 * Row level security with no policies keeps the table closed to the public
 * keys; the service-role key bypasses it.
 *
 * `version` is compared on every write, so two admins saving at once cannot
 * silently overwrite each other: the second write finds a newer version and
 * the store reloads and applies its change again.
 */

const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

/** A preview (lib/env.ts) never writes to the club's real database unless it has been given its own on purpose. */
export const persistent = () => !!(url && key) && (!isPreview() || previewMayPersist());

const headers = () => ({
  apikey: key!,
  Authorization: `Bearer ${key}`,
  "Content-Type": "application/json",
});

const table = `${url}/rest/v1/club_overrides`;

export async function readOverrides(clubId: string): Promise<{ version: number; data: Overrides } | null> {
  const res = await fetch(`${table}?club_id=eq.${encodeURIComponent(clubId)}&select=version,data`, { headers: headers(), cache: "no-store" });
  if (!res.ok) throw new Error(`Supabase: kunne ikke lese (${res.status})`);
  const rows = (await res.json()) as { version: number; data: Overrides }[];
  return rows[0] ?? null;
}

/** The stored version alone, for the pages that poll for changes. */
export async function readVersion(clubId: string): Promise<number> {
  const res = await fetch(`${table}?club_id=eq.${encodeURIComponent(clubId)}&select=version`, { headers: headers(), cache: "no-store" });
  if (!res.ok) throw new Error(`Supabase: kunne ikke lese (${res.status})`);
  return ((await res.json()) as { version: number }[])[0]?.version ?? 0;
}

/**
 * Writes when the stored version is still `expected` (0: no row yet). False
 * when someone else saved first. The answer asked for is only a count, not the
 * saved row: sending the whole row back (about 1 MB) on every save counted as
 * egress.
 */
export async function writeOverrides(clubId: string, data: Overrides, expected: number): Promise<boolean> {
  const body = JSON.stringify({ club_id: clubId, data, version: expected + 1, updated_at: new Date().toISOString() });
  if (expected === 0) {
    const res = await fetch(table, { method: "POST", headers: { ...headers(), Prefer: "return=minimal" }, body });
    if (res.status === 409) return false;
    if (!res.ok) throw new Error(`Supabase: kunne ikke lagre (${res.status})`);
    return true;
  }
  const res = await fetch(`${table}?club_id=eq.${encodeURIComponent(clubId)}&version=eq.${expected}`, {
    method: "PATCH",
    headers: { ...headers(), Prefer: "return=headers-only,count=exact" },
    body,
  });
  if (res.status === 409) return false;
  if (!res.ok) throw new Error(`Supabase: kunne ikke lagre (${res.status})`);
  // Content-Range is «0-0/1» when one row matched and «*/0» when none did.
  return (res.headers.get("content-range") ?? "").split("/")[1] === "1";
}

export async function deleteOverrides(clubId: string): Promise<void> {
  const res = await fetch(`${table}?club_id=eq.${encodeURIComponent(clubId)}`, { method: "DELETE", headers: headers() });
  if (!res.ok) throw new Error(`Supabase: kunne ikke slette (${res.status})`);
}

/* ─── Portraits (Supabase Storage) ──────────────────────────────────────── */

const BUCKET = "portraits";

/**
 * Stores an uploaded portrait and returns its public address. The bucket is
 * public (the site shows portraits, with consent) and is created on the
 * first upload; file names are random, so an address cannot be guessed. A
 * name is never reused for another picture, so browsers and the CDN may keep a
 * file for a year (cache-control), which keeps repeat downloads, and egress, down.
 */
export async function uploadPortrait(bytes: Uint8Array, contentType: string, name: string): Promise<string> {
  const put = () =>
    fetch(`${url}/storage/v1/object/${BUCKET}/${name}`, {
      method: "POST",
      headers: { apikey: key!, Authorization: `Bearer ${key}`, "Content-Type": contentType, "x-upsert": "true", "cache-control": "max-age=31536000" },
      body: bytes as unknown as BodyInit,
    });
  let res = await put();
  if (!res.ok && /bucket not found/i.test(await res.clone().text())) {
    const made = await fetch(`${url}/storage/v1/bucket`, { method: "POST", headers: headers(), body: JSON.stringify({ id: BUCKET, name: BUCKET, public: true }) });
    if (!made.ok && made.status !== 409) throw new Error(`Supabase: kunne ikke opprette lagring for bilder (${made.status})`);
    res = await put();
  }
  if (!res.ok) throw new Error(`Supabase: kunne ikke laste opp bildet (${res.status})`);
  return `${url}/storage/v1/object/public/${BUCKET}/${name}`;
}

/**
 * A one-time address the browser can send a file to, straight into the same bucket (used for films, which are too big
 * to pass through the server). The path is chosen by the server. Returns the upload address and the file's public one.
 */
export async function signUpload(path: string): Promise<{ uploadUrl: string; publicUrl: string }> {
  const sign = () => fetch(`${url}/storage/v1/object/upload/sign/${BUCKET}/${path}`, { method: "POST", headers: headers(), body: "{}" });
  let res = await sign();
  if (!res.ok && /bucket not found/i.test(await res.clone().text())) {
    const made = await fetch(`${url}/storage/v1/bucket`, { method: "POST", headers: headers(), body: JSON.stringify({ id: BUCKET, name: BUCKET, public: true }) });
    if (!made.ok && made.status !== 409) throw new Error(`Supabase: kunne ikke opprette lagring (${made.status})`);
    res = await sign();
  }
  if (!res.ok) throw new Error(`Supabase: kunne ikke gjøre klar opplastingen (${res.status})`);
  const { url: signed } = (await res.json()) as { url: string };
  return { uploadUrl: `${url}/storage/v1${signed}`, publicUrl: `${url}/storage/v1/object/public/${BUCKET}/${path}` };
}

/** The size and type of a file in the bucket, by its path, or null when it is not there. */
export async function uploadedFile(path: string): Promise<{ bytes: number; contentType: string; publicUrl: string } | null> {
  const publicUrl = `${url}/storage/v1/object/public/${BUCKET}/${path}`;
  const res = await fetch(publicUrl, { method: "HEAD", cache: "no-store" }).catch(() => undefined);
  if (!res?.ok) return null;
  return { bytes: Number(res.headers.get("content-length") ?? 0), contentType: (res.headers.get("content-type") ?? "").split(";")[0].trim(), publicUrl };
}

/**
 * Deletes a file this site uploaded, given the public address `uploadPortrait`
 * returned. Anything else (a data address, another host) is left alone. Used
 * when a picture is replaced or removed, so the old file does not stay in a
 * public bucket after the person has taken it down.
 */
export async function removeUpload(src: string): Promise<void> {
  const prefix = `${url}/storage/v1/object/public/${BUCKET}/`;
  if (!url || !key || !src.startsWith(prefix)) return;
  const res = await fetch(`${url}/storage/v1/object/${BUCKET}/${src.slice(prefix.length)}`, { method: "DELETE", headers: headers() }).catch(() => undefined);
  if (res && !res.ok) console.error("[storage] kunne ikke slette filen", res.status);
}
