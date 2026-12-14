"use client";

import { Check, Crop, Images, ImagePlus, Info, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { CensorEditor } from "@/components/admin/censor-editor";
import { censorDataUrl, type CensorRegion } from "@/components/admin/censor-image";
import { ConsentGate } from "@/components/admin/consent-gate";
import { PeopleTagger, type TaggablePerson } from "@/components/admin/people-tagger";
import { PhotoCropDialog } from "@/components/admin/photo-crop-dialog";
import { PhotoLibraryPicker } from "@/components/admin/photo-library-picker";
import { Photo } from "@/components/public/photo";
import { PhotographerPicker } from "@/components/admin/photographer-picker";
import { prepareImage, UPLOAD_BYTES } from "@/components/admin/prepare-image";
import { useUnsavedChanges } from "@/components/admin/unsaved-changes";
import { announceChange } from "@/components/public/live-refresh";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/field";
import { cn } from "@/lib/cn";
import type { PhotoCrop } from "@/lib/photo-crop";
import { parseChoice, photoAnswersProblem, type PhotographerOption } from "@/lib/photo-meta";
import type { Photo as PhotoRecord } from "@/lib/types";

const MAX_SIDE = 1800;

type UploadResult = { ok: true; [key: string]: unknown } | { ok: false; error: string };

/** A picture chosen and not stored yet, with the answers asked for it. */
export interface PhotoDraft {
  file: File;
  /** A local address for the preview; let go of it when the draft goes. */
  preview: string;
  /** `choiceKey` of who took it, empty until chosen. */
  photographer: string;
  consent: boolean;
  tagged: string[];
  noPeople: boolean;
  /** Ticked members to be covered up, and the boxes drawn over them. */
  censored: string[];
  regions: CensorRegion[];
}

/** Ticked members without consent who are not covered up: they must not be on the site. */
const withoutConsent = (draft: PhotoDraft, people: TaggablePerson[]) =>
  people.filter((p) => draft.tagged.includes(p.id) && !draft.censored.includes(p.id) && (p.status === "restricted" || (p.consent !== undefined && p.consent !== "granted")));

/** Why the chosen picture cannot be stored yet (photoAnswersProblem in lib/photo-meta.ts), or null. Without `people` (places) nobody is asked about. */
export const photoDraftProblem = (draft: PhotoDraft, people?: TaggablePerson[]) =>
  photoAnswersProblem({
    photographer: !!parseChoice(draft.photographer),
    asksPeople: !!people,
    tagged: draft.tagged.length,
    noPeople: draft.noPeople,
    withoutConsent: people ? withoutConsent(draft, people).map((p) => p.name) : [],
    covered: draft.censored.length,
    drawn: draft.regions.length,
    consent: draft.consent,
  });

/**
 * Stores a chosen picture through the field's action: scaled, stripped of its metadata and with the marked people
 * covered up on the device first (prepareImage), then sent with who took it and who is in it.
 */
export async function sendPhotoDraft(draft: PhotoDraft, onUpload: (form: FormData) => Promise<UploadResult>): Promise<UploadResult> {
  try {
    const { blob, width, height, ext } = await prepareImage(draft.file, MAX_SIDE, draft.regions, UPLOAD_BYTES.large);
    const form = new FormData();
    form.set("file", new File([blob], `bilde.${ext}`, { type: blob.type }));
    form.set("width", String(width));
    form.set("height", String(height));
    form.set("photographer", JSON.stringify(parseChoice(draft.photographer)));
    // «No identifiable people» leaves nobody to have said yes, so the confirmation is not asked for.
    form.set("consent", draft.consent || draft.noPeople ? "true" : "false");
    form.set("tagged", JSON.stringify(draft.tagged.filter((id) => !draft.censored.includes(id))));
    form.set("censored", String(draft.censored.length));
    form.set("noPeople", draft.noPeople ? "true" : "false");
    return await onUpload(form);
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Kunne ikke laste opp bildet." };
  }
}

/**
 * One photo that can be added, replaced and removed: a group's main photo, a
 * venue's, an article's. The file is scaled and stripped of metadata on the
 * device first (prepareImage); the uploader says who took it, and, for a
 * picture of people, who is in it (or that nobody who can be recognised is), so
 * anonymising one of them later hides the photo. The alt text is written by the
 * system. A club administrator checks the answers afterwards.
 *
 * A chosen picture goes live when «Bruk bildet» is pressed, or, when the form
 * keeps it (`draft`: the article editor), with the form's own save, together
 * with the rest, with no step of its own. A picture from the library, a new
 * crop and taking the picture away act at once. None of it loads the page
 * again: the form around may hold changes that are not saved. While a picture
 * is chosen and not stored, the page is not refreshed under it and leaving asks
 * first (useUnsavedChanges).
 */
export function PhotoField({
  label,
  current,
  photographers,
  clubName,
  people,
  showsPeople,
  onUpload,
  onRemove,
  onChoose,
  onUploaded,
  whole,
  crop,
  draft: kept,
}: {
  /** «Juster utsnitt»: the current picture as stored, how many other places show it, and how to save a new crop. */
  crop?: { photo: PhotoRecord; uses: number; onSave: (crop: PhotoCrop) => Promise<{ ok: true } | { ok: false; error: string }> };
  /** Show the preview whole, in the picture's own shape, as an article shows it; otherwise in the 16:9 crop of a group's or a venue's page. */
  whole?: boolean;
  label: string;
  current?: { src: string; alt: string };
  /** Who may be named as photographer for this picture. */
  photographers: PhotographerOption[];
  clubName: string;
  /** Members who can be ticked as recognisable. Left out for places. */
  people?: TaggablePerson[];
  /** Whether the picture is expected to show people, so the consent text says so. */
  showsPeople?: boolean;
  onUpload: (form: FormData) => Promise<UploadResult>;
  /** Called with the result instead of refreshing the page, for a picture that is not the field's own (one placed in a post's text). */
  onUploaded?: (result: { ok: true; [key: string]: unknown }) => void;
  onRemove: () => Promise<{ ok: true } | { ok: false; error: string }>;
  /** Use a picture from the library (every picture in the project) instead of uploading one. */
  onChoose?: (photoId: string) => Promise<{ ok: true } | { ok: false; error: string }>;
  /**
   * The chosen picture kept by the form around, which stores it with its own save (sendPhotoDraft) instead of «Bruk
   * bildet»: `saveLabel` names that save, `sending` is set while it uploads the picture.
   */
  draft?: { value: PhotoDraft | null; onChange: (draft: PhotoDraft | null) => void; saveLabel: string; sending: boolean };
}) {
  const router = useRouter();
  const [library, setLibrary] = useState(false);
  const [cropping, setCropping] = useState(false);
  const [pending, start] = useTransition();
  const input = useRef<HTMLInputElement>(null);
  const [own, setOwn] = useState<PhotoDraft | null>(null);
  const chosen = kept ? kept.value : own;
  const setChosen = kept ? kept.onChange : setOwn;
  const patch = (p: Partial<PhotoDraft>) => chosen && setChosen({ ...chosen, ...p });
  const [covered, setCovered] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const altId = useId();
  const keeps = !!kept;

  useUnsavedChanges(!!chosen);

  // A picture the field keeps itself is let go of here; one the form keeps, by the form (this field may be unmounted while it lasts).
  useEffect(() => () => void (own && URL.revokeObjectURL(own.preview)), [own]);

  // What the picture will look like once the marked people are covered, for the preview.
  const preview = chosen?.preview;
  const regions = chosen?.regions;
  useEffect(() => {
    if (!preview || !regions?.length) return setCovered(null);
    let live = true;
    censorDataUrl(preview, regions).then(
      (src) => live && setCovered(src),
      () => live && setCovered(null),
    );
    return () => {
      live = false;
    };
  }, [preview, regions]);

  const named = chosen ? (people?.filter((p) => chosen.tagged.includes(p.id)) ?? []) : [];
  const missing = chosen && people ? withoutConsent(chosen, people) : [];
  const coveredNames = named.filter((p) => chosen?.censored.includes(p.id));
  const problem = chosen && photoDraftProblem(chosen, people);
  const sending = !!kept?.sending;

  const choose = (file: File | undefined) => {
    if (!file) return;
    setError(null);
    setChosen({ file, preview: URL.createObjectURL(file), photographer: "", consent: false, tagged: [], noPeople: false, censored: [], regions: [] });
  };
  const reset = () => setChosen(null);
  /** After a change that acts at once: the page shows what is stored now, without loading again. */
  const changed = () => {
    announceChange();
    router.refresh();
  };

  const upload = () =>
    start(async () => {
      if (!chosen) return;
      setError(null);
      const res = await sendPhotoDraft(chosen, onUpload);
      if (!res.ok) return setError(res.error);
      reset();
      if (onUploaded) {
        announceChange();
        onUploaded(res);
        return;
      }
      changed();
    });

  const remove = () =>
    start(async () => {
      setError(null);
      const res = await onRemove();
      if (!res.ok) return setError(res.error);
      setConfirmRemove(false);
      changed();
    });

  return (
    <div className="grid gap-3">
      <p className="t-label text-ink">{label}</p>
      <div className={cn("overflow-hidden rounded-lg border border-line bg-sunken", !(chosen?.preview ?? current?.src) && "grid aspect-[16/9] place-items-center")}>
        {!chosen && crop && current ? (
          // The stored picture in the site's own frame, so the crop shows as on the page.
          <Photo photo={crop.photo} ratio={16 / 9} sizes="(min-width: 768px) 44rem, 100vw" />
        ) : chosen?.preview || current?.src ? (
          // A plain img: the preview is a local file, and the stored one may be a data address.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={covered ?? chosen?.preview ?? current!.src}
            alt={chosen ? "Forhåndsvisning" : current!.alt}
            className={whole ? "mx-auto h-auto max-h-[28rem] w-auto max-w-full" : "aspect-[16/9] w-full object-cover"}
          />
        ) : (
          <p className="t-small text-ink-3">Ingen bilde ennå</p>
        )}
      </div>
      {chosen && keeps && <p className="-mt-1 t-small text-ink-3">Forhåndsvisning. Bildet er ikke lagret ennå.</p>}

      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        id={`${altId}-file`}
        onChange={(e) => {
          choose(e.target.files?.[0]);
          // So the same file can be chosen again once the picture is dropped, here or by the form («Forkast»).
          e.target.value = "";
        }}
      />

      {!chosen ? (
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap max-sm:*:w-full">
          <Button variant="secondary" size="sm" disabled={pending} onClick={() => input.current?.click()}>
            <ImagePlus aria-hidden />
            {current ? "Bytt bilde" : "Last opp bilde"}
          </Button>
          {crop && current && (
            <Button variant="secondary" size="sm" disabled={pending} onClick={() => setCropping(true)}>
              <Crop aria-hidden />
              Juster utsnitt
            </Button>
          )}
          {onChoose && (
            <Button variant="secondary" size="sm" disabled={pending} onClick={() => setLibrary(true)}>
              <Images aria-hidden />
              Fra bildebiblioteket
            </Button>
          )}
          {current &&
            (confirmRemove ? (
              <>
                <Button variant="danger" size="sm" disabled={pending} onClick={remove}>
                  {pending ? "Fjerner …" : "Ja, fjern bildet"}
                </Button>
                <Button variant="ghost" size="sm" disabled={pending} onClick={() => setConfirmRemove(false)}>
                  Avbryt
                </Button>
              </>
            ) : (
              <Button variant="ghost" size="sm" disabled={pending} onClick={() => setConfirmRemove(true)}>
                <Trash2 aria-hidden />
                Fjern bildet
              </Button>
            ))}
        </div>
      ) : (
        <fieldset disabled={sending} className="grid gap-4 rounded-lg border border-line p-4">
          <PhotographerPicker
            id={`${altId}-photographer`}
            options={photographers}
            value={chosen.photographer}
            onChange={(photographer) => patch({ photographer })}
            clubName={clubName}
          />
          {people && (
            <PeopleTagger
              idPrefix={`${altId}-tag`}
              people={people}
              tagged={chosen.tagged}
              noPeople={chosen.noPeople}
              onChange={(ids, none) => patch({ tagged: ids, censored: chosen.censored.filter((id) => ids.includes(id)), noPeople: none })}
            />
          )}
          {people && (
            <ConsentGate
              missing={missing.map((p) => ({ id: p.id, name: p.name }))}
              covered={coveredNames.map((p) => ({ id: p.id, name: p.name }))}
              drawn={chosen.regions.length}
              canDraw
              onRemove={(id) => patch({ tagged: chosen.tagged.filter((x) => x !== id) })}
              onCover={(id) => {
                patch({ censored: [...chosen.censored, id] });
                setEditing(true);
              }}
              onUncover={(id) => patch({ censored: chosen.censored.filter((x) => x !== id) })}
              onDraw={() => setEditing(true)}
            />
          )}
          {!chosen.noPeople && (
            <Checkbox
              checked={chosen.consent}
              onChange={(e) => patch({ consent: e.target.checked })}
              label={
                showsPeople
                  ? "Alle som kan kjennes igjen på bildet har sagt ja til at det brukes på nettsiden."
                  : "Bildet viser ikke personer som kan kjennes igjen, eller de har sagt ja til at det brukes på nettsiden."
              }
            />
          )}
          {error && (
            <p role="alert" className="t-small text-danger">
              {error}
            </p>
          )}
          {kept ? (
            <>
              {sending ? (
                <p role="status" className="t-small text-ink-2">
                  Laster opp bildet …
                </p>
              ) : !problem ? (
                <p role="status" className="flex gap-2 t-small text-success">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0" />
                  <span>Klar. Bildet lastes opp og legges ut i saken når du trykker «{kept.saveLabel}».</span>
                </p>
              ) : (
                <p className="flex gap-2 t-small text-ink-2">
                  <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
                  <span>Svar på spørsmålene over. Bildet lastes opp og legges ut i saken når du trykker «{kept.saveLabel}», sammen med resten av endringene.</span>
                </p>
              )}
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <Button variant="ghost" size="sm" className="w-full sm:w-auto" onClick={reset}>
                  Ikke bruk bildet
                </Button>
              </div>
            </>
          ) : (
            <div className="flex flex-wrap gap-2">
              <Button size="sm" disabled={pending || !!problem} onClick={upload}>
                {pending ? "Laster opp …" : "Bruk bildet"}
              </Button>
              <Button variant="ghost" size="sm" disabled={pending} onClick={reset}>
                Avbryt
              </Button>
            </div>
          )}
        </fieldset>
      )}
      {chosen && editing && <CensorEditor open onClose={() => setEditing(false)} src={chosen.preview} regions={chosen.regions} onSave={(r) => patch({ regions: r })} />}
      {!chosen && error && (
        <p role="alert" className="t-small text-danger">
          {error}
        </p>
      )}
      {crop && cropping && (
        <PhotoCropDialog
          open
          onClose={() => setCropping(false)}
          photo={crop.photo}
          uses={crop.uses}
          onSave={async (c) => {
            const res = await crop.onSave(c);
            if (res.ok) changed();
            return res;
          }}
        />
      )}
      {onChoose && (
        <PhotoLibraryPicker
          open={library}
          onClose={() => setLibrary(false)}
          onPick={([photo]) =>
            start(async () => {
              setLibrary(false);
              setError(null);
              const res = await onChoose(photo.id);
              if (!res.ok) return setError(res.error);
              changed();
            })
          }
        />
      )}
    </div>
  );
}
