"use client";

import { GroupLeader, type LeaderPerson } from "@/components/admin/group-leader";
import { ArrowUpRight, History, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, useTransition, type ReactNode } from "react";
import {
  chooseGroupPhoto,
  deleteGroupAction,
  deleteGroupDraft,
  removeGroupPhoto,
  restoreGroupVersion,
  saveGroupDraft,
  setGroupPhoto,
  setGroupPhotoCrop,
  updateGroup,
  updateGroupStructure,
} from "@/app/actions";
import { PhotoField } from "@/components/admin/photo-field";
import type { PhotographerOption } from "@/lib/photo-meta";
import { DangerZone } from "@/components/admin/danger-zone";
import { Panel } from "@/components/admin/bits";
import { announceChange } from "@/components/public/live-refresh";
import { Button } from "@/components/ui/button";
import { SaveBar } from "@/components/admin/save-bar";
import { Checkbox, Field, Input, Select, Textarea } from "@/components/ui/field";
import { Status } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import { ABOUT_FIELDS, FIRST_TRAINING_FIELDS, checkText, type FirstTrainingKey, type GroupEdit, type StructureEdit, type TextField, NAME_MAX } from "@/lib/group-fields";
import type { GroupImpact } from "@/lib/deletion";
import { ftpText, longRideText, REFERENCE_WEIGHT_KG, type PaceGuide } from "@/lib/rider-fit";
import type { Photo, WeeklySessionInput } from "@/lib/types";
import { newWeeklyInput, sameWeekly, WEEKDAYS, WEEKLY_LIMITS, weeklyRowProblem } from "@/lib/weekly-edit";

export interface HistoryRow {
  id: string;
  who: string;
  when: string;
  summary: string;
  fields: string[];
}

interface Values {
  summary: string;
  description: string;
  joinInfo: string;
  firstTraining: Record<FirstTrainingKey, string>;
}

/** The guide's numbers as text, so a field can be empty (an open end) while being typed. */
interface GuideForm {
  longRide: [string, string];
  ftp: [string, string];
  soloSpeed: [string, string];
}

const toForm = (g: PaceGuide): GuideForm => ({
  longRide: g.longRide.map((n) => String(n)) as [string, string],
  ftp: g.ftp.map((n) => (n === null ? "" : String(n))) as [string, string],
  soloSpeed: g.soloSpeed.map((n) => (n === null ? "" : String(n))) as [string, string],
});
const num = (s: string) => (s.trim() === "" ? null : Number(s.replace(",", ".")));
const fromForm = (f: GuideForm): PaceGuide => ({
  longRide: [num(f.longRide[0]) ?? NaN, num(f.longRide[1]) ?? NaN],
  ftp: [num(f.ftp[0]), num(f.ftp[1])],
  soloSpeed: [num(f.soloSpeed[0]), num(f.soloSpeed[1])],
});

type Tab = "om" | "ukeplan" | "forste" | "fart" | "historikk" | "innstillinger";

/** Everything the editor saves together: what is published, what a draft holds, and what the form shows. */
interface Form {
  values: Values;
  guide: GuideForm | null;
  weekly: WeeklySessionInput[];
}

const sameForm = (a: Form, b: Form) =>
  JSON.stringify(a.values) === JSON.stringify(b.values) && JSON.stringify(a.guide) === JSON.stringify(b.guide) && sameWeekly(a.weekly, b.weekly);

/** A saved draft as the editor gets it: the form it holds, and who saved it when, in words. */
export interface DraftView {
  values: Values;
  guide: PaceGuide | null;
  /** Left out when the draft does not change the weekly sessions. */
  weekly?: WeeklySessionInput[];
  savedBy: string;
  savedWhen: string;
}

/** A session the group has from the level above, shown but edited there. */
export interface SharedSession {
  id: string;
  text: string;
  from: string;
  /** The level's editor, for someone who may edit it. */
  editHref?: string;
}

export interface StructureView extends StructureEdit {
  impact: GroupImpact;
}

/**
 * One group's editor, built for a phone: one column, big controls, tabs that
 * scroll sideways and a save bar that stays above the tab bar. Everything is
 * saved together and goes live at once (updateGroup); the bar says what the
 * save does and the last save links straight to the page.
 *
 * Only what changed is sent. Each text shows its limit and where it appears
 * on the public site, and the first-training fields show what the page says
 * if the group leaves one empty (the level above's answer).
 */
export function GroupEditor({
  group,
  values,
  inherited,
  guide,
  history,
  photo,
  crop,
  members,
  photographers,
  clubName,
  structure,
  leaders,
  leaderChoices,
  weekly,
  shared,
  venues,
  today,
  draft: storedDraft,
}: {
  group: { id: string; name: string; href: string };
  values: Values;
  inherited: Partial<Record<FirstTrainingKey, { value: string; from: string }>>;
  guide: PaceGuide | null;
  history: HistoryRow[];
  /** The group's main photo, if it has one. */
  photo?: { src: string; alt: string };
  /** The main photo as stored, for «Juster utsnitt», and how many other places show it. */
  crop?: { photo: Photo; uses: number };
  /** Members who can be ticked as recognisable in a new photo. */
  members: { id: string; name: string; consent: "granted" | "declined" | "unknown"; other?: boolean }[];
  photographers: PhotographerOption[];
  clubName: string;
  /** Present for those who run the level above: name, ages and deleting. */
  structure?: StructureView;
  /** The group's team leaders now, and everyone who can be chosen; only for those who manage its members. */
  leaders?: LeaderPerson[];
  leaderChoices?: LeaderPerson[];
  /** The group's own weekly sessions, as published. */
  weekly: WeeklySessionInput[];
  /** Sessions from the level above that the group's page also shows. */
  shared: SharedSession[];
  venues: { id: string; name: string }[];
  today: string;
  /** A saved, unpublished draft, which the editor opens on. */
  draft?: DraftView;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [tab, setTab] = useState<Tab>("om");
  const published: Form = { values, guide: guide ? toForm(guide) : null, weekly };
  const fromDraft = (d: DraftView): Form => ({ values: d.values, guide: d.guide ? toForm(d.guide) : published.guide, weekly: d.weekly ?? weekly });
  // What is published, and what is saved (the draft, or the published page when there is none): «changed» is measured against these.
  const [live, setLive] = useState<Form>(published);
  const [stored, setStored] = useState<{ form: Form; by: string; when: string } | null>(
    storedDraft ? { form: fromDraft(storedDraft), by: storedDraft.savedBy, when: storedDraft.savedWhen } : null,
  );
  const [form, setForm] = useState<Form>(stored?.form ?? published);
  const draft = form.values;
  const guideDraft = form.guide;
  const setDraft = (fn: (v: Values) => Values) => setForm((f) => ({ ...f, values: fn(f.values) }));
  const setGuideDraft = (g: GuideForm) => setForm((f) => ({ ...f, guide: g }));
  const setWeekly = (fn: (w: WeeklySessionInput[]) => WeeklySessionInput[]) => setForm((f) => ({ ...f, weekly: fn(f.weekly) }));
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [confirmDrop, setConfirmDrop] = useState(false);

  const tabs: { id: Tab; label: string }[] = [
    { id: "om", label: "Om gruppa" },
    { id: "ukeplan", label: "Ukeplan" },
    { id: "forste", label: "Første trening" },
    ...(guideDraft ? [{ id: "fart" as const, label: "Fart og FTP" }] : []),
    { id: "historikk", label: "Historikk" },
    ...(structure ? [{ id: "innstillinger" as const, label: "Navn og sletting" }] : []),
  ];

  /* ── What changed ─────────────────────────────────────────────────── */
  const saved = live.values;
  const savedGuide = live.guide;
  const edit = useMemo(() => {
    const out: GroupEdit = {};
    for (const f of ABOUT_FIELDS) if (draft[f.key] !== saved[f.key]) out[f.key] = draft[f.key];
    const ft = FIRST_TRAINING_FIELDS.filter((f) => draft.firstTraining[f.key] !== saved.firstTraining[f.key]);
    if (ft.length) out.firstTraining = Object.fromEntries(FIRST_TRAINING_FIELDS.map((f) => [f.key, draft.firstTraining[f.key]]));
    if (guideDraft && savedGuide && JSON.stringify(guideDraft) !== JSON.stringify(savedGuide)) out.paceGuide = fromForm(guideDraft);
    if (!sameWeekly(form.weekly, live.weekly)) out.weekly = form.weekly;
    return out;
  }, [draft, saved, guideDraft, savedGuide, form.weekly, live.weekly]);
  // Publishing is possible when the form differs from the page, or when a draft is waiting (publishing it ends it).
  const dirty = Object.keys(edit).length > 0 || !!stored;
  const unsaved = !sameForm(form, stored?.form ?? live);
  const weeklyError = form.weekly.map((r, i) => weeklyRowProblem(r, venues, i + 1)).find(Boolean) ?? null;

  // Leaving with unsaved changes asks first.
  useEffect(() => {
    if (!unsaved) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);

  const save = () =>
    start(async () => {
      setError(null);
      setDone(null);
      if (weeklyError) return setError(weeklyError);
      const res = await updateGroup(group.id, edit);
      if (!res.ok) return setError(res.error);
      // New weekly sessions got their ids on the server: the form takes them, so the next save changes them instead of adding them again.
      const next = res.weekly ? { ...form, weekly: res.weekly } : form;
      setLive(next);
      setForm(next);
      setStored(null);
      setDone("Publisert. Endringen er synlig på nettsiden nå.");
      announceChange();
      router.refresh();
    });

  const saveDraft = () =>
    start(async () => {
      setError(null);
      setDone(null);
      if (weeklyError) return setError(weeklyError);
      const res = await saveGroupDraft(group.id, {
        ...form.values,
        ...(form.guide && { paceGuide: fromForm(form.guide) }),
        ...(!sameWeekly(form.weekly, live.weekly) && { weekly: form.weekly }),
      });
      if (!res.ok) return setError(res.error);
      setStored({ form, by: "deg", when: "nå nettopp" });
      setDone("Utkastet er lagret. Ingenting er endret på nettsiden.");
      router.refresh();
    });

  const dropDraft = () =>
    start(async () => {
      setError(null);
      const res = await deleteGroupDraft(group.id);
      if (!res.ok) return setError(res.error);
      setStored(null);
      setForm(live);
      setConfirmDrop(false);
      setDone("Utkastet er slettet. Skjemaet viser det som er publisert.");
      router.refresh();
    });

  const discard = () => {
    setForm(stored?.form ?? live);
    setError(null);
  };

  const restore = (id: string) =>
    start(async () => {
      setError(null);
      const res = await restoreGroupVersion(id);
      if (!res.ok) return setError(res.error);
      setDone("Tidligere versjon er gjenopprettet.");
      announceChange();
      // The editor starts over from the restored values.
      window.location.reload();
    });

  return (
    <div>
      {stored && (
        <div role="status" className="mb-4 grid gap-3 rounded-lg bg-warning-surface px-4 py-3.5 sm:flex sm:items-center sm:justify-between">
          <p className="t-small text-ink">
            <span className="font-semibold">Upublisert utkast</span>, lagret av {stored.by} {stored.when}. Nettsiden viser fortsatt det som er publisert.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:shrink-0">
            {confirmDrop ? (
              <>
                <Button size="sm" variant="danger" disabled={pending} onClick={dropDraft} className="max-sm:w-full">
                  Ja, slett utkastet
                </Button>
                <Button size="sm" variant="secondary" onClick={() => setConfirmDrop(false)} className="max-sm:w-full">
                  Avbryt
                </Button>
              </>
            ) : (
              <>
                <a
                  href={`${group.href}?utkast=1`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center justify-center gap-1 rounded-md border border-line-strong bg-surface px-3 t-small font-medium text-ink hover:bg-sunken max-sm:w-full"
                >
                  Forhåndsvis
                  <ArrowUpRight aria-hidden className="size-3.5" />
                </a>
                <Button size="sm" variant="secondary" disabled={pending || unsaved} onClick={() => setConfirmDrop(true)} className="max-sm:w-full">
                  Slett utkastet
                </Button>
              </>
            )}
          </div>
          {unsaved && <p className="t-meta text-ink-2 sm:basis-full">Du har endret noe siden utkastet ble lagret. Lagre utkastet på nytt for å forhåndsvise endringene.</p>}
        </div>
      )}
      <div
        role="tablist"
        aria-label="Deler av gruppen"
        className="-mx-4 flex gap-1 overflow-x-auto overflow-y-hidden border-b border-line px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "relative shrink-0 px-3 py-3 t-label whitespace-nowrap transition-colors",
              tab === t.id ? "text-ink after:absolute after:inset-x-3 after:bottom-[-1px] after:h-0.5 after:bg-ink" : "text-ink-3 hover:text-ink",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid max-w-[44rem] gap-5 pb-6">
        {tab === "om" && (
          <>
            <PhotoField
              label="Hovedbilde"
              current={photo}
              photographers={photographers}
              clubName={clubName}
              people={members.map((m) => ({ ...m, status: "visible" as const }))}
              showsPeople
              onUpload={(f) => {
                f.set("nodeId", group.id);
                return setGroupPhoto(f);
              }}
              onRemove={() => removeGroupPhoto(group.id)}
              onChoose={(photoId) => chooseGroupPhoto(group.id, photoId)}
              crop={crop && { ...crop, onSave: (c) => setGroupPhotoCrop(group.id, c) }}
            />
            <p className="-mt-1 t-small text-ink-3">Bilde og utsnitt lagres og vises med en gang. Det er bare tekstene og ukeplanen som kan lagres som utkast.</p>
            {leaders && leaderChoices && <GroupLeader groupId={group.id} groupName={group.name} leaders={leaders} people={leaderChoices} />}
            {ABOUT_FIELDS.map((f) => (
              <TextControl key={f.key} def={f} value={draft[f.key]} onChange={(v) => setDraft((d) => ({ ...d, [f.key]: v }))} optional={f.key === "joinInfo"} />
            ))}
          </>
        )}

        {tab === "ukeplan" && <WeeklyTab rows={form.weekly} onChange={setWeekly} shared={shared} venues={venues} today={today} groupName={group.name} />}

        {tab === "forste" && (
          <>
            <p className="t-small text-ink-2">
              Dette er det nye medlemmer vil vite før de kommer første gang. La et felt stå tomt hvis det ikke gjelder, eller hvis svaret fra nivået over er riktig for dere.
            </p>
            {FIRST_TRAINING_FIELDS.map((f) => (
              <TextControl
                key={f.key}
                def={f}
                value={draft.firstTraining[f.key]}
                onChange={(v) => setDraft((d) => ({ ...d, firstTraining: { ...d.firstTraining, [f.key]: v } }))}
                optional
                inherited={inherited[f.key]}
              />
            ))}
          </>
        )}

        {tab === "fart" && guideDraft && <PaceGuideForm value={guideDraft} onChange={setGuideDraft} />}

        {tab === "historikk" && <HistoryList rows={history} onRestore={restore} pending={pending} />}

        {tab === "innstillinger" && structure && <StructureTab group={group} structure={structure} />}
      </div>

      {tab !== "innstillinger" && (
        <SaveBar
          dirty={dirty}
          pending={pending}
          error={error}
          done={done}
          onSave={save}
          onDiscard={discard}
          href={group.href}
          label={stored && !unsaved ? "Publiser utkastet" : "Publiser"}
          draft={{ dirty: unsaved, onSave: saveDraft }}
        />
      )}
    </div>
  );
}

/* ── One text field: label, where it shows, a counter and any inherited answer ── */

function TextControl({
  def,
  value,
  onChange,
  optional,
  inherited,
}: {
  def: TextField;
  value: string;
  onChange: (v: string) => void;
  optional?: boolean;
  inherited?: { value: string; from: string };
}) {
  const id = useId();
  const error = value ? checkText(def.label, value, def.max) : null;
  const left = def.max - value.length;
  return (
    <Field
      label={def.label}
      htmlFor={id}
      optional={optional}
      error={error ?? undefined}
      hint={
        <>
          {def.shownAt}
          {inherited && !value && (
            <span className="mt-1 block">
              Nå står det: «{inherited.value}» (fra {inherited.from}).
            </span>
          )}
          <span className={cn("mt-1 block tnum", left < 0 ? "text-danger" : left < 20 ? "text-warning" : "")}>{left} tegn igjen</span>
        </>
      }
    >
      {def.rows <= 1 ? (
        <Input id={id} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} />
      ) : (
        <Textarea id={id} value={value} rows={def.rows} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} />
      )}
    </Field>
  );
}

/* ── Pace and FTP ─────────────────────────────────────────────────────── */

function PaceGuideForm({ value, onChange }: { value: GuideForm; onChange: (v: GuideForm) => void }) {
  const set = (key: keyof GuideForm, i: 0 | 1, v: string) => onChange({ ...value, [key]: i === 0 ? [v, value[key][1]] : [value[key][0], v] });
  const guide = fromForm(value);
  const ok = !Number.isNaN(guide.longRide[0]) && !Number.isNaN(guide.longRide[1]);
  return (
    <>
      <p className="t-small text-ink-2">
        Tallene brukes i gruppefinderen: farten vises på resultatet, og FTP og vekt avgjør hvilken gruppe en rytter anbefales. Svar ut fra hva gruppa faktisk gjør.
      </p>
      <Pair
        title="Fart på langtur i gruppa"
        hint="Snittfart på søndagens langtur, i km/t."
        unit="km/t"
        value={value.longRide}
        onChange={(i, v) => set("longRide", i, v)}
        labels={["Fra", "Til"]}
      />
      <Pair
        title={`FTP i gruppa, for en mann på ${REFERENCE_WEIGHT_KG} kg`}
        hint="Typisk FTP i watt. La «Fra» stå tomt for «opp til», og «Til» tomt for «over»."
        unit="watt"
        value={value.ftp}
        onChange={(i, v) => set("ftp", i, v)}
        labels={["Fra", "Til"]}
      />
      <Pair
        title="Fart alene som passer til gruppa"
        hint="Fart på rolig langtur alene, i km/t. Lavere enn gruppefarten, siden man ligger i le i en gruppe. Brukes i den enkle velgeren."
        unit="km/t"
        value={value.soloSpeed}
        onChange={(i, v) => set("soloSpeed", i, v)}
        labels={["Fra", "Til"]}
      />
      {ok && (
        <div className="rounded-lg bg-sunken px-4 py-3 shadow-[inset_0_0_0_1px_var(--border)]">
          <p className="t-meta text-ink-3">Slik står det på siden</p>
          <p className="mt-1 t-small text-ink">
            Langtur søndag: {longRideText(guide.longRide)}
            {ftpText(guide.ftp) && ` · Gruppas FTP ved ${REFERENCE_WEIGHT_KG} kg: ${ftpText(guide.ftp)}`}
          </p>
        </div>
      )}
    </>
  );
}

function Pair({
  title,
  hint,
  unit,
  value,
  onChange,
  labels,
}: {
  title: string;
  hint: string;
  unit: string;
  value: [string, string];
  onChange: (i: 0 | 1, v: string) => void;
  labels: [string, string];
}) {
  const id = useId();
  return (
    <fieldset className="grid gap-1.5">
      <legend className="t-label text-ink">{title}</legend>
      <div className="mt-1.5 grid grid-cols-2 gap-3">
        {([0, 1] as const).map((i) => (
          <div key={i} className="relative">
            <label htmlFor={`${id}-${i}`} className="sr-only">
              {title}, {labels[i].toLowerCase()}
            </label>
            <Input id={`${id}-${i}`} inputMode="decimal" value={value[i]} onChange={(e) => onChange(i, e.target.value)} placeholder={labels[i]} className="pr-14 tnum" />
            <span aria-hidden className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 t-meta text-ink-3">
              {unit}
            </span>
          </div>
        ))}
      </div>
      <p className="t-small text-ink-3">{hint}</p>
    </fieldset>
  );
}

/* ── History ──────────────────────────────────────────────────────────── */

export function HistoryList({ rows, onRestore, pending }: { rows: HistoryRow[]; onRestore: (id: string) => void; pending: boolean }) {
  const [confirm, setConfirm] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  if (!rows.length)
    return (
      <p className="rounded-lg border border-dashed border-line-strong px-4 py-6 text-center t-small text-ink-3">
        Ingen endringer er gjort i admin ennå. Når noen endrer noe, står det her, og du kan gå tilbake til forrige versjon.
      </p>
    );
  return (
    <Panel title="Siste endringer">
      <ul className="divide-y divide-line">
        {rows.map((r) => (
          <li key={r.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3.5 sm:px-5">
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1.5 t-label font-semibold">
                <History aria-hidden className="size-4 text-ink-3" />
                {r.who}
              </span>
              <span className="mt-0.5 block t-small text-ink-2">{r.summary}</span>
              <span className="mt-0.5 block t-meta text-ink-3">{r.when}</span>
            </span>
            {confirm === r.id ? (
              <span className="flex items-center gap-2">
                <Button size="sm" disabled={pending} onClick={() => onRestore(r.id)}>
                  Ja, gå tilbake
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setConfirm(null)}>
                  Avbryt
                </Button>
              </span>
            ) : (
              <Button size="sm" variant="secondary" disabled={pending} onClick={() => setConfirm(r.id)}>
                Gå tilbake til før denne
              </Button>
            )}
          </li>
        ))}
      </ul>
    </Panel>
  );
}

/* ── Name, ages and deleting: for those who run the level above ─────────── */

function StructureTab({ group, structure }: { group: { id: string; name: string }; structure: StructureView }) {
  const [form, setForm] = useState<StructureEdit>({ name: structure.name, ageLabel: structure.ageLabel, ageFrom: structure.ageFrom, ageTo: structure.ageTo });
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const nameId = useId();
  const labelId = useId();
  const dirty = JSON.stringify(form) !== JSON.stringify({ name: structure.name, ageLabel: structure.ageLabel, ageFrom: structure.ageFrom, ageTo: structure.ageTo });
  const { impact } = structure;

  const save = () =>
    start(async () => {
      setError(null);
      setDone(false);
      const res = await updateGroupStructure(group.id, form);
      if (!res.ok) return setError(res.error);
      announceChange();
      window.location.reload();
    });

  const parts = [
    impact.members && `${impact.members} ${impact.members === 1 ? "medlem tas" : "medlemmer tas"} ut av gruppen (de blir i registeret)`,
    impact.weekly && `${impact.weekly} ${impact.weekly === 1 ? "fast trening" : "faste treninger"}`,
    impact.activities && `${impact.activities} ${impact.activities === 1 ? "aktivitet" : "aktiviteter"}`,
    impact.races && `${impact.races} ${impact.races === 1 ? "ritt" : "ritt"}`,
    impact.articles && `${impact.articles} ${impact.articles === 1 ? "innlegg (til «Slettet», i 30 dager)" : "innlegg (til «Slettet», i 30 dager)"}`,
    impact.access && `${impact.access} ${impact.access === 1 ? "tilgang" : "tilganger"} gitt på gruppen`,
    impact.quotes && `${impact.quotes} ${impact.quotes === 1 ? "sitat" : "sitater"}`,
  ].filter(Boolean) as string[];

  return (
    <>
      <p className="t-small text-ink-2">
        Navn og alder bestemmer hvor gruppen står og hvem den er for. Nettadressen endres ikke når navnet endres, så lenker som er delt fortsetter å virke.
      </p>
      <Field label="Navn" htmlFor={nameId} hint={`${NAME_MAX - form.name.length} tegn igjen`}>
        <Input id={nameId} value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
      </Field>
      <Field label="Aldersbeskrivelse" htmlFor={labelId} optional hint="Slik alderen står på siden, for eksempel «13–16 år», «Fra 17 år» eller «Født 2015».">
        <Input id={labelId} value={form.ageLabel} onChange={(e) => setForm((f) => ({ ...f, ageLabel: e.target.value }))} />
      </Field>
      <fieldset className="grid gap-1.5">
        <legend className="t-label text-ink">Alder gruppen er for</legend>
        <div className="mt-1.5 grid grid-cols-2 gap-3">
          <Input
            aria-label="Laveste alder"
            inputMode="numeric"
            placeholder="Fra"
            value={form.ageFrom}
            onChange={(e) => setForm((f) => ({ ...f, ageFrom: e.target.value }))}
            className="tnum"
          />
          <Input
            aria-label="Høyeste alder"
            inputMode="numeric"
            placeholder="Til"
            value={form.ageTo}
            onChange={(e) => setForm((f) => ({ ...f, ageTo: e.target.value }))}
            className="tnum"
          />
        </div>
        <p className="t-small text-ink-3">Brukes i gruppefinderen. Bruk 99 for «og oppover». La begge stå tomme hvis gruppen er for alle.</p>
      </fieldset>
      {error && (
        <p role="alert" className="t-small text-danger">
          {error}
        </p>
      )}
      <div className="flex items-center gap-3">
        <Button onClick={save} disabled={!dirty || pending}>
          {pending ? "Lagrer …" : "Lagre og publiser"}
        </Button>
        {done && <span className="t-small text-success">Lagret.</span>}
      </div>

      <DangerZone
        className="mt-6"
        title="Slett gruppen"
        action="Slett gruppen for godt"
        blocked={impact.blockers.length ? impact.blockers : undefined}
        undo="Dette kan ikke angres. Skal gruppen bare skjules en periode, la den stå og endre innholdet i stedet."
        confirmName={group.name}
        what={
          <>
            <p>Gruppen og siden dens fjernes fra nettsiden med en gang.{parts.length ? " Dette følger med:" : " Ingenting annet er knyttet til den."}</p>
            {parts.length > 0 && (
              <ul className="mt-2 list-disc pl-5">
                {parts.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </>
        }
        onDelete={async (typed) => {
          const res = await deleteGroupAction(group.id, typed);
          if (res.ok) {
            announceChange();
            window.location.href = "/admin/grupper";
          }
          return res;
        }}
      />
    </>
  );
}

/* ── Ukeplan: the group's weekly sessions ─────────────────────────────── */

const clock = (t: string) => t.replace(":", ".");

/** «Tirsdag kl. 18.00–19.30, Bekkestua» for a row's heading. */
function rowSummary(r: WeeklySessionInput, venues: { id: string; name: string }[]) {
  const place = [venues.find((v) => v.id === r.venueId)?.name, r.locationNote.trim()].filter(Boolean).join(", ");
  return `${WEEKDAYS[r.weekday - 1] ?? "Ukedag"} kl. ${r.startApprox ? "ca. " : ""}${clock(r.start)}–${clock(r.end)}${place ? `, ${place}` : ""}`;
}

const dateText = (iso: string) => (iso ? new Date(`${iso}T12:00:00`).toLocaleDateString("nb-NO", { day: "numeric", month: "short", year: "numeric" }) : "");

function WeeklyTab({
  rows,
  onChange,
  shared,
  venues,
  today,
  groupName,
}: {
  rows: WeeklySessionInput[];
  onChange: (fn: (w: WeeklySessionInput[]) => WeeklySessionInput[]) => void;
  shared: SharedSession[];
  venues: { id: string; name: string }[];
  today: string;
  groupName: string;
}) {
  // The row that is open for editing, by position; a new row opens at once.
  const [open, setOpen] = useState<number | null>(null);
  const [confirm, setConfirm] = useState<number | null>(null);
  const update = (i: number, patch: Partial<WeeklySessionInput>) => onChange((w) => w.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const add = () => {
    onChange((w) => [...w, newWeeklyInput(today)]);
    setOpen(rows.length);
  };
  const remove = (i: number) => {
    onChange((w) => w.filter((_, j) => j !== i));
    setConfirm(null);
    setOpen(null);
  };

  return (
    <>
      <p className="t-small text-ink-2">
        Ukeplanen er de faste treningene som vises under «Faste treninger» på gruppesiden og i treningsoversikten under Aktiviteter. Avlysninger, påmelding og endringer for én dag
        gjør dere i Spond, ikke her.
      </p>

      {rows.length === 0 ? (
        <p className="rounded-lg border border-dashed border-line-strong px-4 py-6 text-center t-small text-ink-3">{groupName} har ingen egne faste treninger ennå.</p>
      ) : (
        <Panel title="Faste treninger">
          <ul className="divide-y divide-line">
            {rows.map((r, i) => {
              const problem = weeklyRowProblem(r, venues);
              const ended = !!r.to && r.to < today;
              return (
                <li key={r.id ?? `ny-${i}`} className="px-4 py-3.5 sm:px-5">
                  <div className="flex items-start gap-3">
                    <button type="button" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="min-w-0 flex-1 text-left">
                      <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="t-label font-semibold text-ink">{rowSummary(r, venues)}</span>
                        {!r.id && <Status tone="club">Ny</Status>}
                        {ended && <Status>Avsluttet</Status>}
                      </span>
                      <span className="mt-0.5 block t-small text-ink-2">
                        {r.title.trim() && r.title.trim() !== "Trening" ? `${r.title.trim()} · ` : ""}
                        {dateText(r.from)} til {dateText(r.to)}
                      </span>
                      {problem && open !== i && <span className="mt-0.5 block t-small text-danger">{problem}</span>}
                    </button>
                    <Button size="sm" variant="ghost" onClick={() => setOpen(open === i ? null : i)}>
                      {open === i ? "Lukk" : "Endre"}
                    </Button>
                  </div>
                  {open === i && (
                    <WeeklyRowForm
                      row={r}
                      venues={venues}
                      problem={problem}
                      onChange={(patch) => update(i, patch)}
                      footer={
                        confirm === i ? (
                          <div className="flex flex-col gap-2 sm:flex-row">
                            <Button size="sm" variant="danger" onClick={() => remove(i)} className="max-sm:w-full">
                              Ja, fjern treningen
                            </Button>
                            <Button size="sm" variant="secondary" onClick={() => setConfirm(null)} className="max-sm:w-full">
                              Avbryt
                            </Button>
                          </div>
                        ) : (
                          <Button size="sm" variant="secondary" onClick={() => setConfirm(i)} className="max-sm:w-full">
                            <Trash2 aria-hidden />
                            Fjern treningen
                          </Button>
                        )
                      }
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </Panel>
      )}

      <div>
        <Button variant="secondary" onClick={add} disabled={rows.length >= WEEKLY_LIMITS.rows} className="max-sm:w-full">
          <Plus aria-hidden />
          Legg til fast trening
        </Button>
      </div>

      {shared.length > 0 && (
        <Panel title="Fra nivået over">
          <ul className="divide-y divide-line">
            {shared.map((s) => (
              <li key={s.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3.5 sm:px-5">
                <span className="min-w-0 flex-1">
                  <span className="block t-label text-ink">{s.text}</span>
                  <span className="mt-0.5 block t-small text-ink-3">Felles for {s.from}. Vises også på denne gruppens side.</span>
                </span>
                {s.editHref && (
                  <a href={s.editHref} className="t-small font-medium text-ink-2 underline underline-offset-2 hover:text-ink">
                    Rediger under {s.from}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </>
  );
}

function WeeklyRowForm({
  row,
  venues,
  problem,
  onChange,
  footer,
}: {
  row: WeeklySessionInput;
  venues: { id: string; name: string }[];
  problem: string | null;
  onChange: (patch: Partial<WeeklySessionInput>) => void;
  footer: ReactNode;
}) {
  const id = useId();
  return (
    <div className="mt-4 grid gap-4 border-t border-line pt-4">
      <Field label="Ukedag" htmlFor={`${id}-day`}>
        <Select id={`${id}-day`} value={row.weekday} onChange={(e) => onChange({ weekday: Number(e.target.value) })}>
          {WEEKDAYS.map((d, i) => (
            <option key={d} value={i + 1}>
              {d}
            </option>
          ))}
        </Select>
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Start" htmlFor={`${id}-start`}>
          <Input id={`${id}-start`} type="time" value={row.start} onChange={(e) => onChange({ start: e.target.value })} className="tnum" />
        </Field>
        <Field label="Slutt" htmlFor={`${id}-end`}>
          <Input id={`${id}-end`} type="time" value={row.end} onChange={(e) => onChange({ end: e.target.value })} className="tnum" />
        </Field>
      </div>
      <Checkbox
        checked={row.startApprox}
        onChange={(e) => onChange({ startApprox: e.target.checked })}
        label="Starttiden er omtrentlig"
        description="Den nøyaktige tiden avtales i Spond hver uke. Siden viser «ca.» foran klokkeslettet."
      />
      <Field label="Arena" htmlFor={`${id}-venue`} hint="Velg «Ingen arena» for treninger på nett, som Zwift, eller steder klubben bare låner.">
        <Select id={`${id}-venue`} value={row.venueId} onChange={(e) => onChange({ venueId: e.target.value })}>
          <option value="">Ingen arena</option>
          {venues.map((v) => (
            <option key={v.id} value={v.id}>
              {v.name}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Sted" htmlFor={`${id}-place`} optional hint="Hvor på arenaen, eller stedet når det ikke er en arena. For eksempel «parkeringsplassen ved hovedinngangen».">
        <Input id={`${id}-place`} value={row.locationNote} maxLength={WEEKLY_LIMITS.locationNote + 20} onChange={(e) => onChange({ locationNote: e.target.value })} />
      </Field>
      <Field label="Navn på treningen" htmlFor={`${id}-title`} hint="«Trening» vises ikke. Skriv noe annet, som «Intervaller» eller «Teknikk», så står det ved treningen på siden.">
        <Input id={`${id}-title`} value={row.title} onChange={(e) => onChange({ title: e.target.value })} />
      </Field>
      <Field label="Merknad" htmlFor={`${id}-note`} optional hint="Vises i treningsoversikten. For eksempel «Som regel 9, 9.30 eller 10».">
        <Input id={`${id}-note`} value={row.note} onChange={(e) => onChange({ note: e.target.value })} />
      </Field>
      <fieldset className="grid gap-1.5">
        <legend className="t-label text-ink">Periode</legend>
        <div className="mt-1.5 grid grid-cols-2 gap-3">
          <div className="grid gap-1">
            <label htmlFor={`${id}-from`} className="t-small text-ink-2">
              Fra
            </label>
            <Input id={`${id}-from`} type="date" value={row.from} onChange={(e) => onChange({ from: e.target.value })} className="tnum" />
          </div>
          <div className="grid gap-1">
            <label htmlFor={`${id}-to`} className="t-small text-ink-2">
              Til
            </label>
            <Input id={`${id}-to`} type="date" value={row.to} onChange={(e) => onChange({ to: e.target.value })} className="tnum" />
          </div>
        </div>
        <p className="t-small text-ink-3">Treningen vises på siden til og med til-datoen. Etter det står den som avsluttet her.</p>
      </fieldset>
      {problem && (
        <p role="alert" className="t-small text-danger">
          {problem}
        </p>
      )}
      <div>{footer}</div>
    </div>
  );
}
