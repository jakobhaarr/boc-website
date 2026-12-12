import { formatDateLong, formatTimeRange } from "./dates";
import type { Db, DugnadNeed, ISODate } from "./types";

/**
 * Dugnad: what the groups need people for (DugnadNeed in lib/types.ts), made in admin by whoever runs a group
 * (`canPostDugnad` in lib/permissions.ts), for one or more of the groups they run. The site shows a need from the day it is
 * made until its own day is over, on the pages of its groups and on «Sånn kan du bidra»; after that it stays in admin under
 * «Tidligere» until someone deletes it. People sign up in Spond (`href`): the site publishes the need and keeps no names, as
 * sign-ups, reminders and last-minute changes belong in the club's planning tool.
 */

export const MAX_DUGNADS = 150;
export const MAX_PEOPLE = 200;

/** On the site while its day has not passed (the day itself included). */
export const isUpcoming = (n: Pick<DugnadNeed, "date">, today: ISODate) => n.date >= today;

const byTime = (a: DugnadNeed, b: DugnadNeed) => a.date.localeCompare(b.date) || (a.start ?? "").localeCompare(b.start ?? "") || a.title.localeCompare(b.title, "nb");

/** Every need the site shows today, the soonest first. */
export const shownDugnads = (db: Pick<Db, "dugnads">, today: ISODate): DugnadNeed[] => db.dugnads.filter((n) => isUpcoming(n, today)).sort(byTime);

/** The needs on one group's page: those made for that group itself (as sign-ups are placed, not inherited down the tree). */
export const dugnadsOnNode = (db: Pick<Db, "dugnads">, today: ISODate, nodeId: string): DugnadNeed[] => shownDugnads(db, today).filter((n) => n.nodeIds.includes(nodeId));

/** A Spond address: the button then says so. */
export const isSpond = (href: string) => {
  try {
    const host = new URL(href).hostname;
    return host === "spond.com" || host.endsWith(".spond.com");
  } catch {
    return false;
  }
};

/** «lørdag 14. mars, 10.00–14.00». */
export const dugnadWhen = (n: Pick<DugnadNeed, "date" | "start" | "end">) => [formatDateLong(n.date), n.start && formatTimeRange(n.start, n.end)].filter(Boolean).join(", ");

/** «Trenger 6 personer». */
export const peopleLabel = (count: number) => `Trenger ${count} ${count === 1 ? "person" : "personer"}`;

/** What the form in admin sends: every field as text, as typed. */
export interface DugnadInput {
  title: string;
  summary: string;
  date: string;
  start: string;
  end: string;
  place: string;
  peopleNeeded: string;
  href: string;
  nodeIds: string[];
}

export type DugnadFields = Pick<DugnadNeed, "title" | "summary" | "date" | "start" | "end" | "place" | "peopleNeeded" | "href" | "nodeIds">;

const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00Z`)) && new Date(`${v}T00:00:00Z`).toISOString().startsWith(v);
const isTime = (v: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(v);

/**
 * Checks what someone wrote in admin and returns the clean fields, or the first problem in plain words. `allowed` is the groups the
 * person may put a dugnad out for; a need for any other group is refused, not quietly trimmed. A new date may not be in the past;
 * an edit may keep the date it had (`keepDate`), so a need can be corrected on its own day.
 */
export function validateDugnad(input: DugnadInput, allowed: Set<string>, today: ISODate, keepDate?: ISODate): { ok: true; value: DugnadFields } | { ok: false; error: string } {
  const t = (v: unknown, max: number) =>
    String(v ?? "")
      .trim()
      .replace(/[ \t]+/g, " ")
      .slice(0, max);
  const title = t(input.title, 90);
  if (!title) return { ok: false, error: "Gi dugnaden en tittel." };
  const summary = String(input.summary ?? "")
    .trim()
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .slice(0, 500);
  if (!summary) return { ok: false, error: "Skriv noen linjer om hva som skal gjøres." };
  const date = t(input.date, 10);
  if (!isDate(date)) return { ok: false, error: "Velg en gyldig dato." };
  if (date < today && date !== keepDate) return { ok: false, error: "Datoen har vært. Velg i dag eller en dag fremover." };
  const start = t(input.start, 5);
  const end = t(input.end, 5);
  if (start && !isTime(start)) return { ok: false, error: "Skriv starttiden som tt:mm, for eksempel 10:00." };
  if (end && !isTime(end)) return { ok: false, error: "Skriv sluttiden som tt:mm, for eksempel 14:00." };
  if (end && !start) return { ok: false, error: "Fyll inn når dugnaden starter, eller fjern sluttiden." };
  if (start && end && end <= start) return { ok: false, error: "Sluttiden må være etter starttiden." };
  const place = t(input.place, 120);
  const peopleText = t(input.peopleNeeded, 4);
  const peopleNeeded = peopleText ? Number(peopleText) : undefined;
  if (peopleNeeded !== undefined && !(Number.isInteger(peopleNeeded) && peopleNeeded >= 1 && peopleNeeded <= MAX_PEOPLE))
    return { ok: false, error: `Antall personer må være et helt tall fra 1 til ${MAX_PEOPLE}.` };
  const href = t(input.href, 500);
  if (!/^https:\/\/\S+\.\S+$/.test(href)) return { ok: false, error: "Lim inn lenken til arrangementet i Spond. Den begynner med https://." };
  const nodeIds = [...new Set((input.nodeIds ?? []).map(String))];
  if (nodeIds.length === 0) return { ok: false, error: "Velg hvilke grupper dugnaden gjelder." };
  if (nodeIds.some((id) => !allowed.has(id))) return { ok: false, error: "Du kan bare legge ut dugnad for grupper du er admin for." };
  return {
    ok: true,
    value: {
      title,
      summary,
      date,
      ...(start && { start }),
      ...(start && end && { end }),
      ...(place && { place }),
      ...(peopleNeeded !== undefined && { peopleNeeded }),
      href,
      nodeIds,
    },
  };
}
