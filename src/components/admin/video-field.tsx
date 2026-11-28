"use client";

import { Film, ShieldAlert, Trash2 } from "lucide-react";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { removeArticleVideo, setArticleVideo, startArticleVideoUpload } from "@/app/actions";
import { PeopleTagger, type TaggablePerson } from "@/components/admin/people-tagger";
import { PhotographerPicker } from "@/components/admin/photographer-picker";
import { announceChange } from "@/components/public/live-refresh";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/field";
import { videoProblem } from "@/lib/article-video";
import { parseChoice, type PhotographerOption } from "@/lib/photo-meta";
import { MAX_VIDEO_BYTES } from "@/lib/upload-limits";

/** iPhone films sometimes come without a type in the browser; the file name tells. */
const typeOf = (file: File) => file.type || (/\.mov$/i.test(file.name) ? "video/quicktime" : /\.mp4$/i.test(file.name) ? "video/mp4" : "");

/**
 * The film of an article (lib/article-video.ts), shown at the top of the article in the main picture's place, with the
 * main picture as its poster. The film is sent straight from the browser to the club's storage, with a progress bar,
 * and goes live when it is there and the server has checked it. As for a photo, the uploader says who took it and who is
 * in it, or that nobody can be recognised. A film cannot be covered over, so someone without consent must be taken out
 * (another film used); anonymising someone in it later takes it down and deletes the file.
 */
export function VideoField({
  articleId,
  current,
  photographers,
  clubName,
  people,
}: {
  articleId: string;
  current?: { src: string; width: number; height: number; credit: string };
  photographers: PhotographerOption[];
  clubName: string;
  people: TaggablePerson[];
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [pending, start] = useTransition();
  const [chosen, setChosen] = useState<{ file: File; type: string; preview: string; width: number; height: number } | null>(null);
  const [photographer, setPhotographer] = useState("");
  const [tagged, setTagged] = useState<string[]>([]);
  const [noPeople, setNoPeople] = useState(false);
  const [consent, setConsent] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => () => void (chosen && URL.revokeObjectURL(chosen.preview)), [chosen]);

  const named = people.filter((p) => tagged.includes(p.id));
  const missing = named.filter((p) => p.status === "restricted" || (p.consent !== undefined && p.consent !== "granted"));
  const ready = !!chosen && !!parseChoice(photographer) && (noPeople || (tagged.length > 0 && consent)) && missing.length === 0;

  const choose = (file: File | undefined) => {
    if (!file) return;
    setError(null);
    const type = typeOf(file);
    const problem = videoProblem(type, file.size);
    if (problem) {
      if (input.current) input.current.value = "";
      return setError(problem);
    }
    const preview = URL.createObjectURL(file);
    // The film's own shape, read from the file, so the article keeps it before the film has loaded.
    const probe = document.createElement("video");
    probe.preload = "metadata";
    probe.onloadedmetadata = () => setChosen({ file, type, preview, width: probe.videoWidth || 16, height: probe.videoHeight || 9 });
    probe.onerror = () => setChosen({ file, type, preview, width: 16, height: 9 });
    probe.src = preview;
  };

  const reset = () => {
    setChosen(null);
    setPhotographer("");
    setTagged([]);
    setNoPeople(false);
    setConsent(false);
    setProgress(null);
    if (input.current) input.current.value = "";
  };

  /** Sends the film to the signed address with a progress bar (fetch cannot report upload progress). */
  const send = (url: string, file: File, type: string) =>
    new Promise<void>((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open("PUT", url);
      xhr.setRequestHeader("Content-Type", type);
      xhr.setRequestHeader("cache-control", "max-age=31536000");
      xhr.upload.onprogress = (e) => e.lengthComputable && setProgress(Math.round((e.loaded / e.total) * 100));
      xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error(`Opplastingen ble avvist (${xhr.status}).`)));
      xhr.onerror = () => reject(new Error("Opplastingen ble avbrutt. Sjekk nettforbindelsen og prøv igjen."));
      xhr.send(file);
    });

  const upload = () =>
    start(async () => {
      if (!chosen) return;
      setError(null);
      try {
        const started = await startArticleVideoUpload(articleId, chosen.type, chosen.file.size);
        if (!started.ok) return setError(started.error);
        const form = new FormData();
        form.set("articleId", articleId);
        form.set("width", String(chosen.width));
        form.set("height", String(chosen.height));
        form.set("photographer", JSON.stringify(parseChoice(photographer)));
        form.set("tagged", JSON.stringify(noPeople ? [] : tagged));
        form.set("noPeople", noPeople ? "true" : "false");
        form.set("consent", consent || noPeople ? "true" : "false");
        if (started.mode === "direct") {
          setProgress(0);
          await send(started.uploadUrl, chosen.file, chosen.type);
          form.set("path", started.path);
        } else {
          form.set("file", new File([chosen.file], chosen.file.name, { type: chosen.type }));
        }
        const res = await setArticleVideo(form);
        if (!res.ok) {
          setProgress(null);
          return setError(res.error);
        }
        announceChange();
        window.location.reload();
      } catch (e) {
        setProgress(null);
        setError(e instanceof Error ? e.message : "Kunne ikke laste opp videoen.");
      }
    });

  const remove = () =>
    start(async () => {
      setError(null);
      const res = await removeArticleVideo(articleId);
      if (!res.ok) return setError(res.error);
      announceChange();
      window.location.reload();
    });

  const shown = chosen ?? current;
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
            src={chosen?.preview ?? current!.src}
            className="mx-auto block h-auto max-h-[28rem] w-full"
            style={{ aspectRatio: `${shown.width} / ${shown.height}` }}
          />
        </div>
      )}
      {current && !chosen && <p className="t-small text-ink-3">Video: {current.credit}</p>}

      <input ref={input} type="file" accept="video/mp4,video/quicktime,.mp4,.mov" className="sr-only" id={`${id}-file`} onChange={(e) => choose(e.target.files?.[0])} />

      {!chosen ? (
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Button variant="secondary" size="sm" className="w-full sm:w-auto" disabled={pending} onClick={() => input.current?.click()}>
            <Film aria-hidden />
            {current ? "Bytt video" : "Last opp video"}
          </Button>
          {current &&
            (confirmRemove ? (
              <>
                <Button variant="danger" size="sm" className="w-full sm:w-auto" disabled={pending} onClick={remove}>
                  Ja, fjern videoen
                </Button>
                <Button variant="ghost" size="sm" className="w-full sm:w-auto" onClick={() => setConfirmRemove(false)}>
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
        <div className="grid gap-4 rounded-lg border border-line p-4">
          <PhotographerPicker id={`${id}-photographer`} options={photographers} value={photographer} onChange={setPhotographer} clubName={clubName} />
          <PeopleTagger
            idPrefix={`${id}-tag`}
            people={people}
            tagged={tagged}
            noPeople={noPeople}
            onChange={(ids, none) => {
              setTagged(ids);
              setNoPeople(none);
            }}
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
          {!noPeople && (
            <Checkbox checked={consent} onChange={(e) => setConsent(e.target.checked)} label="Alle som kan kjennes igjen i videoen har sagt ja til at den brukes på nettsiden." />
          )}
          {progress !== null && (
            <div className="grid gap-1.5">
              <div className="h-2 overflow-hidden rounded-full bg-sunken" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Opplasting">
                <div className="h-full bg-club transition-[width]" style={{ width: `${progress}%` }} />
              </div>
              <p className="t-small text-ink-2 tnum">{progress < 100 ? `Laster opp … ${progress} %` : "Sjekker videoen …"}</p>
            </div>
          )}
          {error && (
            <p role="alert" className="t-small text-danger">
              {error}
            </p>
          )}
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <Button size="sm" className="w-full sm:w-auto" disabled={!ready || pending} onClick={upload}>
              {pending ? "Laster opp …" : "Bruk videoen"}
            </Button>
            <Button variant="ghost" size="sm" className="w-full sm:w-auto" disabled={pending} onClick={reset}>
              Avbryt
            </Button>
          </div>
        </div>
      )}
      {!chosen && error && (
        <p role="alert" className="t-small text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
