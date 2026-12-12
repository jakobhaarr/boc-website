"use client";

import { ArrowUpRight, Info, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { deleteDugnad, saveDugnad } from "@/app/actions";
import { Panel } from "@/components/admin/bits";
import { announceChange } from "@/components/public/live-refresh";
import { Button } from "@/components/ui/button";
import { Checkbox, Field, Input, Textarea } from "@/components/ui/field";
import { Status } from "@/components/ui/primitives";
import { MAX_PEOPLE, peopleLabel } from "@/lib/dugnad";

export interface DugnadRowView {
  id: string;
  title: string;
  summary: string;
  date: string;
  start: string;
  end: string;
  place: string;
  peopleNeeded: string;
  href: string;
  nodeIds: string[];
  /** «lørdag 14. mars, 10.00–14.00». */
  when: string;
  groupLabels: string[];
  /** Made only for groups this person runs, so theirs to change. */
  editable: boolean;
  /** On the site: its day has not passed. */
  upcoming: boolean;
  createdBy?: string;
}

export interface DugnadGroup {
  id: string;
  label: string;
}

type Draft = Pick<DugnadRowView, "title" | "summary" | "date" | "start" | "end" | "place" | "peopleNeeded" | "href" | "nodeIds">;

/**
 * Dugnad in admin: put out, change and delete what the groups need people for (lib/dugnad.ts). The groups to pick from are the
 * ones this person runs; a need for several groups is changed only by someone who runs them all. Past needs fold into one pale
 * list, kept until someone deletes them.
 */
export function DugnadManager({ rows, groups, today }: { rows: DugnadRowView[]; groups: DugnadGroup[]; today: string }) {
  const router = useRouter();
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [confirmRemove, setConfirmRemove] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  /** A delete that failed, shown in its own row. */
  const [rowError, setRowError] = useState<{ id: string; text: string } | null>(null);
  const [pending, start] = useTransition();

  const blank = (): Draft => ({ title: "", summary: "", date: "", start: "", end: "", place: "", peopleNeeded: "", href: "", nodeIds: groups.length === 1 ? [groups[0].id] : [] });
  const done = () => {
    announceChange();
    router.refresh();
  };
  const save = (id: string | undefined, draft: Draft, after: () => void) =>
    start(async () => {
      setError(null);
      const res = await saveDugnad({ id, ...draft });
      if (!res.ok) return setError(res.error);
      after();
      done();
    });
  const remove = (id: string) =>
    start(async () => {
      setRowError(null);
      const res = await deleteDugnad(id);
      setConfirmRemove(null);
      if (!res.ok) return setRowError({ id, text: res.error });
      done();
    });
  const edit = (id: string | null) => {
    setEditing(id);
    setCreating(false);
    setConfirmRemove(null);
    setError(null);
    setRowError(null);
  };

  const upcoming = rows.filter((r) => r.upcoming);
  const past = rows.filter((r) => !r.upcoming).reverse();

  return (
    <div className="grid gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex max-w-[70ch] items-start gap-2 t-small text-ink-2">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-ink-3" />
          Lag arrangementet i Spond først, og lim inn lenken. Der melder folk seg på og får påminnelser, og nettsiden lagrer ingen navn.
        </p>
        {!creating && (
          <Button
            className="shrink-0 max-sm:w-full"
            onClick={() => {
              edit(null);
              setCreating(true);
            }}
          >
            <Plus aria-hidden />
            Ny dugnad
          </Button>
        )}
      </div>

      {creating && (
        <Panel title="Ny dugnad">
          <div className="p-4 sm:p-5">
            <DugnadForm
              initial={blank()}
              groups={groups}
              minDate={today}
              pending={pending}
              error={error}
              submitLabel="Legg ut dugnaden"
              onSubmit={(d) => save(undefined, d, () => setCreating(false))}
              onCancel={() => {
                setCreating(false);
                setError(null);
              }}
            />
          </div>
        </Panel>
      )}

      <Panel title="Kommende dugnader">
        <ul className="divide-y divide-line">
          {upcoming.length === 0 && <li className="p-5 t-small text-ink-2">Ingen kommende dugnader. Legg ut den første med «Ny dugnad».</li>}
          {upcoming.map((r) => (
            <li key={r.id} className="px-4 py-4 sm:px-5">
              {editing === r.id ? (
                <DugnadForm
                  initial={r}
                  groups={groups}
                  minDate={r.date < today ? r.date : today}
                  pending={pending}
                  error={error}
                  submitLabel="Lagre"
                  onSubmit={(d) => save(r.id, d, () => setEditing(null))}
                  onCancel={() => edit(null)}
                />
              ) : (
                <div className="grid gap-3">
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 text-[16px] font-semibold tracking-[-0.01em] text-ink">
                      {r.title}
                      <Status tone="success">På nettsiden</Status>
                    </p>
                    <p className="mt-1 t-small text-ink-2">
                      {[r.when, r.place, r.peopleNeeded && peopleLabel(Number(r.peopleNeeded)).toLocaleLowerCase("nb")].filter(Boolean).join(" · ")}
                    </p>
                    <p className="mt-1 max-w-[70ch] t-small whitespace-pre-line text-ink-2">{r.summary}</p>
                    <p className="mt-1 t-small text-ink-3">
                      For {r.groupLabels.length ? r.groupLabels.join(", ") : "ingen grupper"}
                      {r.createdBy && ` · lagt ut av ${r.createdBy}`}
                    </p>
                    <a href={r.href} target="_blank" rel="noreferrer noopener" className="mt-1 inline-flex items-center gap-1 t-small font-medium text-club hover:text-club-hover">
                      Påmeldingen i Spond
                      <ArrowUpRight aria-hidden className="size-3.5" />
                    </a>
                  </div>
                  {!r.editable ? (
                    <p className="t-small text-ink-3">Gjelder også grupper du ikke er admin for, så du kan ikke endre den.</p>
                  ) : confirmRemove === r.id ? (
                    <Confirm title={r.title} pending={pending} onYes={() => remove(r.id)} onNo={() => setConfirmRemove(null)} />
                  ) : (
                    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                      <Button size="sm" variant="secondary" className="max-sm:w-full" onClick={() => edit(r.id)}>
                        Rediger
                      </Button>
                      <Button size="sm" variant="ghost" className="max-sm:w-full" onClick={() => setConfirmRemove(r.id)}>
                        Slett
                      </Button>
                    </div>
                  )}
                  {rowError?.id === r.id && (
                    <p role="alert" className="t-small text-danger">
                      {rowError.text}
                    </p>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      </Panel>

      {past.length > 0 && (
        <section aria-label="Tidligere dugnader" className="grid gap-2">
          <h2 className="t-label font-semibold text-ink-3">Tidligere</h2>
          <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-sunken/50">
            {past.map((r) => (
              <li key={r.id} className="flex flex-col gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:gap-3">
                <p className="min-w-0 flex-1 truncate t-small text-ink-2 opacity-80">
                  <span className="font-medium">{r.title}</span>
                  <span className="text-ink-3"> · {r.when}</span>
                </p>
                {r.editable &&
                  (confirmRemove === r.id ? (
                    <Button size="sm" variant="danger" disabled={pending} className="max-sm:w-full" onClick={() => remove(r.id)}>
                      Bekreft sletting
                    </Button>
                  ) : (
                    <Button size="sm" variant="ghost" className="max-sm:w-full" onClick={() => setConfirmRemove(r.id)}>
                      Slett
                    </Button>
                  ))}
              </li>
            ))}
          </ul>
          {rowError && past.some((r) => r.id === rowError.id) && (
            <p role="alert" className="t-small text-danger">
              {rowError.text}
            </p>
          )}
        </section>
      )}
    </div>
  );
}

function Confirm({ title, pending, onYes, onNo }: { title: string; pending: boolean; onYes: () => void; onNo: () => void }) {
  return (
    <div className="grid gap-2 rounded-md bg-danger-surface p-3 t-small">
      <p className="text-ink">Slette «{title}»? Den forsvinner fra nettsiden. Arrangementet i Spond blir liggende.</p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button size="sm" variant="danger" disabled={pending} className="max-sm:w-full" onClick={onYes}>
          Slett
        </Button>
        <Button size="sm" variant="secondary" disabled={pending} className="max-sm:w-full" onClick={onNo}>
          Behold
        </Button>
      </div>
    </div>
  );
}

function DugnadForm({
  initial,
  groups,
  minDate,
  pending,
  error,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial: Draft;
  groups: DugnadGroup[];
  minDate: string;
  pending: boolean;
  error: string | null;
  submitLabel: string;
  onSubmit: (d: Draft) => void;
  onCancel: () => void;
}) {
  const [d, setD] = useState<Draft>({
    title: initial.title,
    summary: initial.summary,
    date: initial.date,
    start: initial.start,
    end: initial.end,
    place: initial.place,
    peopleNeeded: initial.peopleNeeded,
    href: initial.href,
    nodeIds: initial.nodeIds,
  });
  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setD((x) => ({ ...x, [key]: value }));
  const [uid] = useState(() => `dg-${Math.random().toString(36).slice(2, 8)}`);
  const [filter, setFilter] = useState("");
  const shown = groups.filter((g) => g.label.toLocaleLowerCase("nb").includes(filter.trim().toLocaleLowerCase("nb")));
  // Someone who runs one group only has nothing to choose: the need is for that group.
  const only = groups.length === 1 ? groups[0] : undefined;

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(d);
      }}
    >
      <Field label="Tittel" htmlFor={`${uid}-tittel`} hint="For eksempel «Kiosk på klubbløpet» eller «Rigging av løypa».">
        <Input id={`${uid}-tittel`} value={d.title} onChange={(e) => set("title", e.target.value)} maxLength={90} required />
      </Field>
      <Field label="Hva skal gjøres?" htmlFor={`${uid}-tekst`} hint="Noen linjer om oppgaven, og hva folk bør ha med seg.">
        <Textarea id={`${uid}-tekst`} rows={3} value={d.summary} onChange={(e) => set("summary", e.target.value)} maxLength={500} required />
      </Field>
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Dato" htmlFor={`${uid}-dato`}>
          <Input id={`${uid}-dato`} type="date" value={d.date} min={minDate} onChange={(e) => set("date", e.target.value)} required />
        </Field>
        <Field label="Fra" htmlFor={`${uid}-fra`} optional>
          <Input id={`${uid}-fra`} type="time" value={d.start} onChange={(e) => set("start", e.target.value)} />
        </Field>
        <Field label="Til" htmlFor={`${uid}-til`} optional>
          <Input id={`${uid}-til`} type="time" value={d.end} min={d.start || undefined} onChange={(e) => set("end", e.target.value)} />
        </Field>
      </div>
      <div className="grid gap-3 sm:grid-cols-[2fr_1fr]">
        <Field label="Sted" htmlFor={`${uid}-sted`} optional>
          <Input id={`${uid}-sted`} value={d.place} onChange={(e) => set("place", e.target.value)} maxLength={120} />
        </Field>
        <Field label="Antall personer" htmlFor={`${uid}-antall`} optional hint="Hvor mange dere trenger.">
          <Input id={`${uid}-antall`} type="number" inputMode="numeric" min={1} max={MAX_PEOPLE} value={d.peopleNeeded} onChange={(e) => set("peopleNeeded", e.target.value)} />
        </Field>
      </div>
      <Field label="Lenke til arrangementet i Spond" htmlFor={`${uid}-lenke`} hint="Begynner med https://. Knappen på nettsiden går hit.">
        <Input id={`${uid}-lenke`} type="url" inputMode="url" value={d.href} onChange={(e) => set("href", e.target.value)} placeholder="https://" required />
      </Field>

      {only ? (
        <p className="t-small text-ink-2">
          Vises på siden til <span className="font-medium text-ink">{only.label}</span> og på «Sånn kan du bidra».
        </p>
      ) : (
        <fieldset className="grid gap-2">
          <legend className="mb-1 t-label text-ink">Hvilke grupper gjelder det?</legend>
          <p className="t-small text-ink-3">Dugnaden vises på siden til hver gruppe du velger, og på «Sånn kan du bidra».</p>
          {groups.length > 8 && <Input aria-label="Søk blant gruppene" placeholder="Søk blant gruppene" value={filter} onChange={(e) => setFilter(e.target.value)} />}
          <div className="grid max-h-64 gap-2 overflow-y-auto rounded-md border border-line p-3 sm:grid-cols-2">
            {shown.length === 0 && <p className="t-small text-ink-3">Ingen grupper passer.</p>}
            {shown.map((g) => (
              <Checkbox
                key={g.id}
                checked={d.nodeIds.includes(g.id)}
                onChange={(e) => set("nodeIds", e.target.checked ? [...d.nodeIds, g.id] : d.nodeIds.filter((id) => id !== g.id))}
                label={g.label}
              />
            ))}
          </div>
          <p className="t-small text-ink-3">{d.nodeIds.length === 0 ? "Ingen grupper valgt." : `${d.nodeIds.length} ${d.nodeIds.length === 1 ? "gruppe" : "grupper"} valgt.`}</p>
        </fieldset>
      )}

      {error && (
        <p role="alert" className="t-small text-danger">
          {error}
        </p>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" disabled={pending} className="max-sm:w-full">
          {pending ? "Lagrer …" : submitLabel}
        </Button>
        <Button type="button" variant="secondary" disabled={pending} className="max-sm:w-full" onClick={onCancel}>
          Avbryt
        </Button>
      </div>
    </form>
  );
}
