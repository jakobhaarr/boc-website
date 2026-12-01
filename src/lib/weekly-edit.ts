import { checkText } from "./group-fields";
import type { ISODate, TrainingSeries, Venue, WeeklySessionInput } from "./types";

/**
 * A group's weekly sessions as edited in admin (the «Ukeplan» tab in the group
 * editor). These are the club's published rhythm, «Faste treninger» on the
 * group's page and the timetable under Aktiviteter: one row per weekday and
 * time, for a period. Single sessions, sign-up and last-minute changes stay
 * in Spond, so nothing here cancels or moves one date.
 *
 * The editor sends the group's whole list of its own sessions; sessions shared
 * from the level above are edited there. A row with an `id` changes that
 * session and keeps what the form does not show (seasonal bands on the club
 * year); a row without one is new.
 */

export const WEEKDAYS = ["Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag", "Lørdag", "Søndag"] as const;

export const WEEKLY_LIMITS = { rows: 30, title: 60, locationNote: 80, note: 200 } as const;

const CLOCK = /^([01]\d|2[0-3]):[0-5]\d$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** The form's row for a session the group has. «Trening» is the default title and shows as nothing on the page. */
export function toWeeklyInput(s: TrainingSeries): WeeklySessionInput {
  return {
    id: s.id,
    title: s.title,
    weekday: s.weekday,
    start: s.start,
    end: s.end,
    startApprox: !!s.startApprox,
    venueId: s.venueId ?? "",
    locationNote: s.locationNote ?? "",
    note: s.note ?? "",
    from: s.from,
    to: s.to,
  };
}

/** A new row: Tuesday evening, from today and a year on. */
export function newWeeklyInput(today: ISODate): WeeklySessionInput {
  const year = Number(today.slice(0, 4));
  return {
    title: "Trening",
    weekday: 2,
    start: "18:00",
    end: "19:30",
    startApprox: false,
    venueId: "",
    locationNote: "",
    note: "",
    from: today,
    to: `${year + 1}${today.slice(4)}`,
  };
}

/** The first problem with one row, or null. `n` is the row's number in the list, for the message. */
export function weeklyRowProblem(row: WeeklySessionInput, venues: Pick<Venue, "id">[], n?: number): string | null {
  const at = n ? `Trening ${n}: ` : "";
  if (!Number.isInteger(row.weekday) || row.weekday < 1 || row.weekday > 7) return `${at}velg en ukedag.`;
  if (!CLOCK.test(row.start) || !CLOCK.test(row.end)) return `${at}skriv klokkeslett som 18:00.`;
  if (row.end <= row.start) return `${at}slutt må være etter start.`;
  if (!DATE.test(row.from) || !DATE.test(row.to)) return `${at}velg fra- og til-dato.`;
  if (row.to < row.from) return `${at}til-datoen kan ikke være før fra-datoen.`;
  if (row.venueId && !venues.some((v) => v.id === row.venueId)) return `${at}fant ikke arenaen.`;
  if (!row.title.trim()) return `${at}gi treningen et navn, for eksempel «Trening».`;
  return (
    checkText(`${at}Navn`, row.title, WEEKLY_LIMITS.title) ??
    checkText(`${at}Sted`, row.locationNote, WEEKLY_LIMITS.locationNote) ??
    checkText(`${at}Merknad`, row.note, WEEKLY_LIMITS.note)
  );
}

/** The first problem with the whole list, or null. Ids must be sessions the group has (`own`). */
export function weeklyProblem(rows: WeeklySessionInput[], own: Pick<TrainingSeries, "id">[], venues: Pick<Venue, "id">[]): string | null {
  if (!Array.isArray(rows)) return "Kunne ikke lese ukeplanen.";
  if (rows.length > WEEKLY_LIMITS.rows) return `En gruppe kan ha opptil ${WEEKLY_LIMITS.rows} faste treninger.`;
  const ids = new Set(own.map((s) => s.id));
  const seen = new Set<string>();
  for (const [i, row] of rows.entries()) {
    if (row.id && (!ids.has(row.id) || seen.has(row.id))) return "Ukeplanen er endret et annet sted. Last siden på nytt.";
    if (row.id) seen.add(row.id);
    const problem = weeklyRowProblem(row, venues, i + 1);
    if (problem) return problem;
  }
  return null;
}

/**
 * The club's sessions with the group's own replaced by `rows`. A kept session
 * keeps its other fields (seasonal, club-year band); a new one gets an id from
 * `newId`. Other groups' sessions are not touched.
 */
export function applyWeekly(all: TrainingSeries[], nodeId: string, rows: WeeklySessionInput[], newId: (i: number) => string): TrainingSeries[] {
  const old = new Map(all.filter((s) => s.nodeId === nodeId).map((s) => [s.id, s]));
  const next = rows.map((row, i): TrainingSeries => {
    const base = row.id ? old.get(row.id) : undefined;
    const session: TrainingSeries = {
      ...base,
      id: base?.id ?? newId(i),
      nodeId,
      title: row.title.trim(),
      weekday: row.weekday,
      start: row.start,
      end: row.end,
      from: row.from,
      to: row.to,
    };
    // Optional fields are left out rather than stored empty, as in the seed.
    for (const [key, value] of [
      ["venueId", row.venueId],
      ["locationNote", row.locationNote.trim()],
      ["note", row.note.trim()],
    ] as const) {
      if (value) session[key] = value;
      else delete session[key];
    }
    if (row.startApprox) session.startApprox = true;
    else delete session.startApprox;
    return session;
  });
  // The group's sessions stay where they were in the list, so other pages keep their order.
  const at = all.findIndex((s) => s.nodeId === nodeId);
  const others = all.filter((s) => s.nodeId !== nodeId);
  const index = at < 0 ? others.length : all.slice(0, at).filter((s) => s.nodeId !== nodeId).length;
  return [...others.slice(0, index), ...next, ...others.slice(index)];
}

/** The rows as they would be compared: what the form shows, trimmed, so «nothing changed» is exact. */
export function sameWeekly(a: WeeklySessionInput[], b: WeeklySessionInput[]): boolean {
  const norm = (rows: WeeklySessionInput[]) =>
    JSON.stringify(rows.map((r) => ({ ...r, id: r.id ?? null, title: r.title.trim(), locationNote: r.locationNote.trim(), note: r.note.trim() })));
  return norm(a) === norm(b);
}
