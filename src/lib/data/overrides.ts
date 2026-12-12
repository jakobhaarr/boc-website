import type { Db } from "@/lib/types";
import { withOccurrences } from "./seed";

/**
 * What admin has changed, as the difference from the seed in the code.
 *
 * The seed stays the base, so content changed in the code still reaches the
 * site; only records someone has edited, added or removed in admin are
 * stored, and those win over the code. A record is compared whole (as
 * JSON), by id. The diff is taken against a seed built the same day, since
 * the seed places some dates relative to today, so a record nobody touched
 * never counts as changed and keeps following the code.
 */

const COLLECTIONS = [
  "themes",
  "nodes",
  "venues",
  "people",
  "users",
  "photos",
  "articles",
  "series",
  "activities",
  "races",
  "routes",
  "privacyRequests",
  "privacyContacts",
  "externals",
  "consentRequests",
  "feedback",
  "tasks",
  "tripSignups",
  "signups",
  "signupResponses",
  "dugnads",
] as const;
type Collection = (typeof COLLECTIONS)[number];

export interface Overrides {
  club?: Db["club"];
  audit?: Db["audit"];
  collections: Partial<Record<Collection, { upsert: Record<string, unknown>; removed: string[] }>>;
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/**
 * Collections stored field by field. For groups, venues and weekly sessions an
 * edit stores only the top-level fields that differ from the seed; every other
 * field keeps following the code. A record stored whole by an earlier version
 * is read the same way (the seed under it, its own fields over), so a field
 * added to the seed later reaches the site instead of being hidden by an old
 * copy. This is only safe because admin never removes a field from these
 * records: a cleared text is stored as an empty string, not as a missing key.
 *
 * The other collections (people, articles, activities …) are stored whole,
 * since removing fields is how a person is anonymised.
 */
const FIELDWISE = new Set<Collection>(["nodes", "venues", "series"]);

function patchOf(before: Record<string, unknown>, now: Record<string, unknown>): Record<string, unknown> {
  const patch: Record<string, unknown> = { id: now.id };
  for (const key of Object.keys(now)) if (!same(before[key], now[key])) patch[key] = now[key];
  return patch;
}

/** A collection's records as stored: a weekly session's dated occurrences are left out, since they are made from `series` (withOccurrences). */
const records = (db: Db, key: Collection) => (key === "activities" ? db.activities.filter((a) => !a.seriesId) : (db[key] as { id: string }[]));

export function diffFromSeed(seed: Db, db: Db): Overrides {
  const out: Overrides = { collections: {} };
  if (!same(seed.club, db.club)) out.club = db.club;
  // The log is admin's own; keep the latest entries only.
  if (!same(seed.audit, db.audit)) out.audit = db.audit.slice(0, 300);
  for (const key of COLLECTIONS) {
    const before = new Map(records(seed, key).map((x) => [x.id, x]));
    const now = records(db, key);
    const upsert: Record<string, unknown> = {};
    for (const item of now) {
      const seeded = before.get(item.id);
      if (seeded && same(seeded, item)) continue;
      upsert[item.id] = seeded && FIELDWISE.has(key) ? patchOf(seeded as Record<string, unknown>, item as Record<string, unknown>) : item;
    }
    const ids = new Set(now.map((x) => x.id));
    const removed = [...before.keys()].filter((id) => !ids.has(id));
    if (Object.keys(upsert).length || removed.length) out.collections[key] = { upsert, removed };
  }
  return out;
}

/** The seed with admin's changes laid over it: edited records replaced in place, new ones after, removed ones gone. */
export function applyOverrides(seed: Db, overrides: Overrides): Db {
  const db = seed;
  // A seed photo's background (Photo.background) is a fact about the picture, not an admin choice: a copy stored before it
  // was set (a crop saved from admin) must not lose it, or the «Hvit studio» card would fall back to a plain one.
  const seededBackground = new Map(seed.photos.flatMap((p) => (p.background ? [[p.id, p.background] as const] : [])));
  if (overrides.club) db.club = withoutRetiredExamples(seed.club, overrides.club);
  if (overrides.audit) db.audit = overrides.audit;
  for (const key of COLLECTIONS) {
    const change = overrides.collections[key];
    if (!change) continue;
    const list = db[key] as { id: string }[];
    const removed = new Set(change.removed);
    const known = new Set(list.map((x) => x.id));
    const fieldwise = FIELDWISE.has(key);
    const merged = list
      .filter((x) => !removed.has(x.id))
      .map((x) => {
        const stored = change.upsert[x.id] as { id: string } | undefined;
        if (!stored) return x;
        return fieldwise ? { ...x, ...withoutPlaceholderSpond(x, stored) } : stored;
      });
    for (const [id, item] of Object.entries(change.upsert)) if (!known.has(id)) merged.push(item as { id: string });
    (db as unknown as Record<Collection, unknown[]>)[key] = merged;
  }
  for (const photo of db.photos) if (!photo.background && seededBackground.has(photo.id)) photo.background = seededBackground.get(photo.id);
  return withOccurrences(fixParticipantWording(pruneDangling(db)));
}

/**
 * The club record is stored whole, so a copy saved from admin carries the front page's member quotes as they were then and
 * hides the seed's. An example quote (`example: true`) that the seed has since dropped is a retired placeholder: it is
 * left out of the stored copy, so it goes when it goes from the code. Quotes without the flag, and examples the seed still
 * has, stay. Admin has no way to edit `Club.testimonials` (only anonymising a person or deleting a story changes it), so no
 * stored choice is lost.
 */
function withoutRetiredExamples(seed: Db["club"], stored: Db["club"]): Db["club"] {
  // The information pages (`Club.pages`, /klubben/<slug>), the sponsors, the address and phone number, the description (`about`,
  // also the site's meta description), the federations and the note under the disciplines on Om klubben, and the club's own pictures
  // (the front page hero, the join band on group pages, /bli-med and the youth page) cannot be edited in admin, so they always
  // follow the code: a text, a sponsor or a picture changed in the seed reaches the site even when the club record was saved
  // from admin before. (A copy saved before `joinPagePhotoId` existed kept /bli-med without a picture.)
  const club = {
    ...stored,
    ...(seed.pages && { pages: seed.pages }),
    // «Sånn kan du bidra» follows the code; its one field edited in admin, the Vippsnummer, is kept as stored.
    ...(seed.contribute && { contribute: seed.contribute }),
    ...(stored.vippsNumber === undefined && seed.vippsNumber && { vippsNumber: seed.vippsNumber }),
    ...(seed.sponsors && { sponsors: seed.sponsors }),
    ...(seed.address && { address: seed.address }),
    ...(seed.phone && { phone: seed.phone }),
    ...(seed.about && { about: seed.about }),
    ...(seed.federations && { federations: seed.federations }),
    ...(seed.disciplinesNote && { disciplinesNote: seed.disciplinesNote }),
    ...(seed.heroPhotoId && { heroPhotoId: seed.heroPhotoId }),
    ...(seed.joinPhotoId && { joinPhotoId: seed.joinPhotoId }),
    ...(seed.joinPagePhotoId && { joinPagePhotoId: seed.joinPagePhotoId }),
    ...(seed.youthPhotoId && { youthPhotoId: seed.youthPhotoId }),
    ...(!stored.bylaws && seed.bylaws && { bylaws: seed.bylaws }),
  }; // a club record saved before the bylaws existed would otherwise make /vedtekter a 404
  if (!club.testimonials?.some((t) => t.example)) return club;
  const inSeed = new Set((seed.testimonials ?? []).map((t) => t.personId));
  return { ...club, testimonials: club.testimonials.filter((t) => !t.example || inSeed.has(t.personId)) };
}

/**
 * Articles saved before the wording followed the sport say «en av spillerne» in
 * a cycling club. The anonymised wording is stored with each mention, so it is
 * put right here when the content is loaded: riders in cycling, athletes in any
 * sport but football.
 */
function fixParticipantWording(db: Db): Db {
  const byId = new Map(db.nodes.map((n) => [n.id, n]));
  const sportOf = (nodeId: string) => {
    for (let n = byId.get(nodeId); n; n = n.parentId ? byId.get(n.parentId) : undefined) if (n.kind === "sport") return n.id;
    return undefined;
  };
  const walk = (value: unknown, noun: string): void => {
    if (Array.isArray(value)) return value.forEach((v) => walk(v, noun));
    if (!value || typeof value !== "object") return;
    const o = value as Record<string, unknown>;
    if (o.type === "mention" && typeof o.neutral === "string") o.neutral = o.neutral.replace(/^(En|en) av spillerne$/, `$1 av ${noun}`);
    for (const v of Object.values(o)) walk(v, noun);
  };
  for (const article of db.articles) {
    const sport = sportOf(article.nodeId);
    if (sport === "fotball") continue;
    walk(article, sport === "sykkel" ? "rytterne" : "utøverne");
  }
  return db;
}

/**
 * An early version of the seed gave every group a bare «https://spond.com» as its Spond link, and a group record stored
 * whole then still carries it over the group's real invite link in the seed. A bare spond.com is never a link anyone
 * chose (admin has no field for it), so it is dropped from the stored record and the seed's own links stand instead.
 */
const PLACEHOLDER_SPOND = /^https:\/\/(www\.)?spond\.com\/?$/;
function withoutPlaceholderSpond(seeded: object, stored: { id: string }): { id: string } {
  const links = (stored as { externalLinks?: { kind: string; url: string }[] }).externalLinks;
  if (!links?.some((l) => l.kind === "spond" && PLACEHOLDER_SPOND.test(l.url))) return stored;
  const { externalLinks: _stale, ...rest } = stored as { id: string; externalLinks?: unknown };
  const kept = links.filter((l) => !(l.kind === "spond" && PLACEHOLDER_SPOND.test(l.url)));
  if (kept.length === 0) return rest;
  const own = (seeded as { externalLinks?: { kind: string }[] }).externalLinks?.filter((l) => l.kind === "spond") ?? [];
  return { ...rest, externalLinks: [...own, ...kept] } as { id: string };
}

/**
 * A group deleted in admin stays deleted, but the code may still describe
 * things that belong to it (a session, a date, a membership). Whatever points
 * at a group that is not there is dropped, so a page never meets a group id
 * it cannot find.
 */
export function pruneDangling(db: Db): Db {
  const ids = new Set(db.nodes.map((n) => n.id));
  const has = (x: { nodeId: string }) => ids.has(x.nodeId);
  db.series = db.series.filter(has);
  db.activities = db.activities.filter(has);
  db.races = db.races.filter(has);
  db.routes = (db.routes ?? []).filter(has);
  db.articles = db.articles.filter(has);
  for (const photo of db.photos) if (!ids.has(photo.nodeId)) photo.nodeId = db.nodes.find((n) => n.parentId === null)?.id ?? photo.nodeId;
  for (const person of db.people) person.memberships = person.memberships.filter(has);
  for (const user of db.users) user.roles = user.roles.filter(has);
  return db;
}
