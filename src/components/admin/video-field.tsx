"use client";

import { Check, Film, Info, ShieldAlert, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { removeArticleVideo, setArticleVideo, startArticleVideoUpload } from "@/app/actions";
import { PeopleTagger, type TaggablePerson } from "@/components/admin/people-tagger";
import { PhotographerPicker } from "@/components/admin/photographer-picker";
import { announceChange } from "@/components/public/live-refresh";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/field";
import { videoAnswersProblem, videoProblem } from "@/lib/article-video";
import { parseChoice, type PhotographerOption } from "@/lib/photo-meta";
import { MAX_VIDEO_BYTES } from "@/lib/upload-limits";

/** iPhone films sometimes come without a type in the browser; the file name tells. */
const typeOf = (file: File) => file.type || (/\.mov$/i.test(file.name) ? "video/quicktime" : /\.mp4$/i.test(file.name) ? "video/mp4" : "");

/** A film chosen in the editor and not saved yet, with the answers asked for it. */
export interface VideoDraft {
  file: File;
  type: string;
  /** A local address for the preview; let go when the draft goes. */
  preview: string;
  /** The film's own shape, read from the file, so the article keeps it before the film has loaded. */
  width: number;
  height: number;
  /** `choiceKey` of who filmed it, empty until chosen. */
  photographer: string;
  tagged: string[];
  noPeople: boolean;
  consent: boolean;
}

/** Marked members who have not given consent: a film cannot be covered, so it cannot be used with them. */
const withoutConsent = (draft: VideoDraft, people: TaggablePerson[]) =>
  people.filter((p) => draft.tagged.includes(p.id) && (p.status === "restricted" || (p.consent !== undefined && p.consent !== "granted")));

/** Why the chosen film cannot be saved yet (lib/article-video.ts), or null. */
export const videoDraftProblem = (draft: VideoDraft, people: TaggablePerson[]) =>
  videoAnswersProblem({
    photographer: !!parseChoice(draft.photographer),
    tagged: draft.tagged.length,
    noPeople: draft.noPeople,
    consent: draft.consent,
    withoutConsent: withoutConsent(draft, people).map((p) => p.name),
  });

/** Sends the film to the signed address with a progress bar (fetch cannot report upload progress). */
const send = (url: string, file: File, type: string, onProgress: (percent: number) => void) =>
  new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url);
    xhr.setRequestHeader("Content-Type", type);
    xhr.setRequestHeader("cache-control", "max-age=31536000");
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error(`Opplastingen ble avvist (${xhr.status}).`)));
    xhr.onerror = () => reject(new Error("Opplastingen ble avbrutt. Sjekk nettforbindelsen og prøv igjen."));
    xhr.send(file);
  });

/**
 * Puts a chosen film on the article, as part of the editor's save: straight from the browser to the club's storage with
 * the progress in per cent, or with the request where there is no storage (development, previews; no per cent then).
 * The server checks access, the file and the answers again (startArticleVideoUpload, setArticleVideo).
 */
export async function saveArticleVideo(articleId: string, draft: VideoDraft, onProgress: (percent: number) => void): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const started = await startArticleVideoUpload(articleId, draft.type, draft.file.size);
    if (!started.ok) return started;
    const form = new FormData();
    form.set("articleId", articleId);
    form.set("width", String(draft.width));
    form.set("height", String(draft.height));
    form.set("photographer", JSON.stringify(parseChoice(draft.photographer)));
    form.set("tagged", JSON.stringify(draft.noPeople ? [] : draft.tagged));
    form.set("noPeople", draft.noPeople ? "true" : "false");
    form.set("consent", draft.consent || draft.noPeople ? "true" : "false");
    if (started.mode === "direct") {
      onProgress(0);
      await send(started.uploadUrl, draft.file, draft.type, onProgress);
      form.set("path", started.path);
    } else {
      form.set("file", new File([draft.file], draft.file.name, { type: draft.type }));
    }
    const res = await setArticleVideo(form);
    return res.ok ? { ok: true } : res;
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Kunne ikke laste opp videoen." };
  }
}

/**
 * The film of an article (lib/article-video.ts), shown at the top of the article in the main picture's place, with the
 * main picture as its poster. A chosen film is one of the editor's unsaved changes (`draft`, kept by the editor): it
 * shows in the frame as a preview, the uploader says who filmed it and who is in it (or that nobody can be recognised)
 * under it, and it is uploaded and goes live with the editor's «Lagre og publiser», with the rest. There is no step of
 * its own to press. A film cannot be covered over, so someone without consent must be taken out (another film used);
 * anonymising someone in it later takes it down and deletes the file. Taking a film off acts at once, after a confirm.
 */
export function VideoField({
  articleId,
  current,
  draft,
  onDraft,
  sending,
  saveLabel,
  photographers,
  clubName,
  people,
}: {
  articleId: string;
  current?: { src: string; width: number; height: number; credit: string };
  /** The chosen film, until it is saved or dropped. */
  draft: VideoDraft | null;
  onDraft: (draft: VideoDraft | null) => void;
  /** Set while the editor saves the film: how far the upload has come, in per cent when that is known. */
  sending: { percent: number | null } | null;
  /** The editor's save button, named in the help text. */
  saveLabel: string;
  photographers: PhotographerOption[];
  clubName: string;
  people: TaggablePerson[];
}) {
  const id = useId();
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [pending, start] = useTransition();
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const preview = draft?.preview;
  useEffect(() => () => void (preview && URL.revokeObjectURL(preview)), [preview]);

  const missing = draft ? withoutConsent(draft, people) : [];
  const ready = !!draft && !videoDraftProblem(draft, people);
  const patch = (p: Partial<VideoDraft>) => draft && onDraft({ ...draft, ...p });

  const choose = (file: File | undefined) => {
    if (!file) return;
    setError(null);
    const type = typeOf(file);
    const problem = videoProblem(type, file.size);
    if (problem) return setError(problem);
    const url = URL.createObjectURL(file);
    const chosen = (width: number, height: number) => onDraft({ file, type, preview: url, width, height, photographer: "", tagged: [], noPeople: false, consent: false });
    // The film's own shape, read from the file.
    const probe = document.createElement("video");
    probe.preload = "metadata";
    probe.onloadedmetadata = () => {
      chosen(probe.videoWidth || 16, probe.videoHeight || 9);
      probe.removeAttribute("src");
    };
    probe.onerror = () => chosen(16, 9);
    probe.src = url;
  };

  const remove = () =>
    start(async () => {
      setError(null);
      const res = await removeArticleVideo(articleId);
      if (!res.ok) return setError(res.error);
      setConfirmRemove(false);
      announceChange();
      // Not a reload: the rest of the editor may hold unsaved changes.
      router.refresh();
    });

  const shown = draft ?? current;
  return (
    <div className="grid gap-3">
      <div>
        <p className="t-label text-ink">Video</p>
        <p className="mt-1 t-small text-ink-2">
          Valgfritt. Vises øverst i saken i stedet for bildet, og bildet blir forhåndsbildet. MP4 eller video fra iPhone, høyst {MAX_VIDEO_BYTES / 1_000_000} MB.
        </p>
      </div>
      {shown && (
        <div className="overflow-hidden rounded-lg border border-line bg-sunken">
          <video
            controls
            playsInline
            preload="metadata"
            src={draft?.preview ?? current!.src}
            className="mx-auto block h-auto max-h-[28rem] w-full"
            style={{ aspectRatio: `${shown.width} / ${shown.height}` }}
          />
        </div>
      )}
      {draft ? <p className="t-small text-ink-3">Forhåndsvisning. Videoen er ikke lagret ennå.</p> : current && <p className="t-small text-ink-3">Video: {current.credit}</p>}

      <input
        ref={input}
        type="file"
        accept="video/mp4,video/quicktime,.mp4,.mov"
        className="sr-only"
        id={`${id}-file`}
        onChange={(e) => {
          choose(e.target.files?.[0]);
          // So the same file can be chosen again after «Ikke bruk videoen».
          e.target.value = "";
        }}
      />

      {!draft ? (
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Button variant="secondary" size="sm" className="w-full sm:w-auto" disabled={pending} onClick={() => input.current?.click()}>
            <Film aria-hidden />
            {current ? "Bytt video" : "Last opp video"}
          </Button>
          {current &&
            (confirmRemove ? (
              <>
                <Button variant="danger" size="sm" className="w-full sm:w-auto" disabled={pending} onClick={remove}>
                  {pending ? "Fjerner …" : "Ja, fjern videoen"}
                </Button>
                <Button variant="ghost" size="sm" className="w-full sm:w-auto" disabled={pending} onClick={() => setConfirmRemove(false)}>
                  Avbryt
                </Button>
              </>
            ) : (
              <Button variant="ghost" size="sm" className="w-full sm:w-auto" disabled={pending} onClick={() => setConfirmRemove(true)}>
                <Trash2 aria-hidden />
                Fjern videoen
              </Button>
            ))}
        </div>
      ) : (
        <fieldset disabled={!!sending} className="grid gap-4 rounded-lg border border-line p-4">
          <PhotographerPicker
            id={`${id}-photographer`}
            options={photographers}
            value={draft.photographer}
            onChange={(photographer) => patch({ photographer })}
            clubName={clubName}
            subject="video"
          />
          <PeopleTagger
            idPrefix={`${id}-tag`}
            people={people}
            tagged={draft.tagged}
            noPeople={draft.noPeople}
            onChange={(tagged, noPeople) => patch({ tagged, noPeople })}
            subject="video"
          />
          {missing.length > 0 && (
            <div aria-live="polite" className="grid gap-2 rounded-md bg-danger-surface px-3.5 py-3 t-small text-ink">
              <p className="flex gap-2.5">
                <ShieldAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-danger" />
                <span>
                  {missing.map((p) => p.name).join(", ")} har ikke samtykket til bilder og video. En video kan ikke dekkes til, så bruk en annen video, eller ta dem bort fra
                  merkingen hvis de ikke kan kjennes igjen.
                </span>
              </p>
            </div>
          )}
          {!draft.noPeople && (
            <Checkbox
              checked={draft.consent}
              onChange={(e) => patch({ consent: e.target.checked })}
              label="Alle som kan kjennes igjen i videoen har sagt ja til at den brukes på nettsiden."
            />
          )}
          {sending ? (
            <div className="grid gap-1.5">
              {sending.percent !== null && (
                <div
                  className="h-2 overflow-hidden rounded-full bg-sunken"
                  role="progressbar"
                  aria-valuenow={sending.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Opplasting"
                >
                  <div className="h-full bg-club transition-[width]" style={{ width: `${sending.percent}%` }} />
                </div>
              )}
              <p role="status" className="t-small text-ink-2 tnum">
                {sending.percent === null ? "Laster opp videoen …" : sending.percent < 100 ? `Laster opp … ${sending.percent} %` : "Sjekker videoen …"}
              </p>
            </div>
          ) : ready ? (
            <p role="status" className="flex gap-2 t-small text-success">
              <Check aria-hidden className="mt-0.5 size-4 shrink-0" />
              <span>Klar. Videoen lastes opp og legges ut i saken når du trykker «{saveLabel}».</span>
            </p>
          ) : (
            <p className="flex gap-2 t-small text-ink-2">
              <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
              <span>Svar på spørsmålene over. Videoen lastes opp og legges ut i saken når du trykker «{saveLabel}», sammen med resten av endringene.</span>
            </p>
          )}
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <Button variant="ghost" size="sm" className="w-full sm:w-auto" onClick={() => onDraft(null)}>
              Ikke bruk videoen
            </Button>
          </div>
        </fieldset>
      )}
      {error && (
        <p role="alert" className="t-small text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
