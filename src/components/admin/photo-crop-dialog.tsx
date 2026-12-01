"use client";

import { Minus, Plus } from "lucide-react";
import { useId, useRef, useState, useTransition, type KeyboardEvent, type PointerEvent } from "react";
import { Photo } from "@/components/public/photo";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/field";
import { cn } from "@/lib/cn";
import { cropOf, ZOOM_MAX, type PhotoCrop } from "@/lib/photo-crop";
import type { Photo as PhotoRecord } from "@/lib/types";

type View = "mobile" | "desktop";
type Frame = { focal: { x: number; y: number }; zoom: number };

/* The shapes a group's main picture has on its page (components/public/node/hero.tsx): 4:3 on a phone, 16:9 from md up. */
const RATIO: Record<View, number> = { mobile: 4 / 3, desktop: 16 / 9 };
const LABEL: Record<View, string> = { mobile: "Mobil", desktop: "PC og nettbrett" };

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/**
 * «Juster utsnitt»: choose which part of a picture its frames show. The picture
 * is dragged inside the frame (or moved with the sliders and arrow keys) and
 * zoomed; the frames are drawn with the public site's own Photo, so the preview
 * is what the page shows. Phone and computer share one crop unless «Eget
 * utsnitt på PC» is ticked (lib/photo-crop.ts).
 */
export function PhotoCropDialog({
  open,
  onClose,
  photo,
  uses,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  photo: PhotoRecord;
  /** Other places the same picture is shown, which change with it. */
  uses: number;
  onSave: (crop: PhotoCrop) => Promise<{ ok: true } | { ok: false; error: string }>;
}) {
  const start = cropOf(photo);
  const [mobile, setMobile] = useState<Frame>({ focal: start.focal, zoom: start.zoom });
  const [desktop, setDesktop] = useState<Frame>(start.desktop ?? { focal: start.focal, zoom: start.zoom });
  const [separate, setSeparate] = useState(!!start.desktop);
  const [view, setView] = useState<View>("mobile");
  const [pending, run] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const id = useId();

  const active: View = separate ? view : "mobile";
  const current = active === "desktop" ? desktop : mobile;
  const set = (next: Frame) => (active === "desktop" ? setDesktop(next) : setMobile(next));
  const frameOf = (v: View) => (separate && v === "desktop" ? desktop : mobile);

  const save = () =>
    run(async () => {
      setError(null);
      const res = await onSave({ ...mobile, ...(separate && { desktop }) });
      if (!res.ok) return setError(res.error);
      onClose();
    });

  const reset = () => {
    setMobile({ focal: { x: 50, y: 50 }, zoom: 1 });
    setDesktop({ focal: { x: 50, y: 50 }, zoom: 1 });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="lg"
      title="Juster utsnitt"
      description="Dra i bildet for å flytte det, og zoom inn hvis det som er viktig blir for lite. Rammen er slik bildet vises på gruppesiden."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={pending} className="max-sm:w-full">
            Avbryt
          </Button>
          <Button onClick={save} disabled={pending} className="max-sm:w-full">
            {pending ? "Lagrer …" : "Lagre utsnitt"}
          </Button>
        </>
      }
    >
      <div className="grid gap-5">
        {uses > 0 && (
          <p className="rounded-md bg-warning-surface px-3 py-2.5 t-small text-ink">
            Bildet brukes også {uses === 1 ? "ett annet sted" : `${uses} andre steder`} på nettsiden. Utsnittet endres der også.
          </p>
        )}

        <div className={cn("grid gap-4", separate && "sm:grid-cols-[3fr_4fr]")}>
          {(["mobile", "desktop"] as const).map((v) =>
            !separate && v === "desktop" ? null : (
              <CropFrame
                key={v}
                label={separate ? LABEL[v] : "Mobil, PC og nettbrett"}
                photo={photo}
                ratio={separate ? RATIO[v] : RATIO.mobile}
                frame={frameOf(v)}
                selected={separate && view === v}
                onFocus={() => setView(v)}
                onChange={(next) => (separate && v === "desktop" ? setDesktop(next) : setMobile(next))}
              />
            ),
          )}
        </div>
        {!separate && (
          <div>
            <p className="mb-1.5 t-meta text-ink-3">Slik blir det på PC</p>
            <div className="max-w-[18rem]">
              <Photo
                photo={{ ...photo, focal: mobile.focal, zoom: mobile.zoom, mdFocal: undefined, mdZoom: undefined, lgFocal: undefined, tall: undefined }}
                ratio={RATIO.desktop}
                sizes="18rem"
                className="rounded-md"
              />
            </div>
          </div>
        )}

        <Checkbox
          checked={separate}
          onChange={(e) => {
            const on = e.target.checked;
            setSeparate(on);
            if (on) setDesktop(mobile);
            setView(on ? "desktop" : "mobile");
          }}
          label="Eget utsnitt på PC og nettbrett"
          description="Bildet er bredere der. Velg dette hvis det samme utsnittet ikke passer begge steder."
        />

        <fieldset className="grid gap-3">
          <legend className="t-label text-ink">{separate ? `Juster ${LABEL[active].toLowerCase()}` : "Juster"}</legend>
          <Slider
            id={`${id}-x`}
            label="Vannrett"
            ends={["Venstre", "Høyre"]}
            min={0}
            max={100}
            step={1}
            value={current.focal.x}
            onChange={(x) => set({ ...current, focal: { ...current.focal, x } })}
          />
          <Slider
            id={`${id}-y`}
            label="Loddrett"
            ends={["Opp", "Ned"]}
            min={0}
            max={100}
            step={1}
            value={current.focal.y}
            onChange={(y) => set({ ...current, focal: { ...current.focal, y } })}
          />
          <Slider
            id={`${id}-zoom`}
            label="Zoom"
            ends={["Hele", "Nær"]}
            min={1}
            max={ZOOM_MAX}
            step={0.05}
            value={current.zoom}
            onChange={(zoom) => set({ ...current, zoom })}
            zoom
          />
        </fieldset>

        <div>
          <Button variant="ghost" size="sm" onClick={reset} disabled={pending}>
            Midtstill og vis hele
          </Button>
        </div>

        {error && (
          <p role="alert" className="t-small text-danger">
            {error}
          </p>
        )}
      </div>
    </Dialog>
  );
}

/** One frame the picture can be dragged in. Arrow keys move it, plus and minus zoom. */
function CropFrame({
  label,
  photo,
  ratio,
  frame,
  selected,
  onFocus,
  onChange,
}: {
  label: string;
  photo: PhotoRecord;
  ratio: number;
  frame: Frame;
  selected: boolean;
  onFocus: () => void;
  onChange: (f: Frame) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; frame: Frame } | null>(null);

  /* How far the picture can move inside the frame, in px, at this zoom (the frame's CSS in globals.css: .photo-canvas). */
  const slack = () => {
    const r = box.current!.getBoundingClientRect();
    const ar = photo.width / photo.height;
    const w = Math.max(r.width, r.height * ar) * frame.zoom;
    return { x: w - r.width, y: w / ar - r.height };
  };

  const down = (e: PointerEvent<HTMLDivElement>) => {
    onFocus();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, frame };
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const s = slack();
    // Dragging the picture right shows more of its left side: the focal point moves left.
    const x = s.x > 0.5 ? clamp(d.frame.focal.x - ((e.clientX - d.x) / s.x) * 100, 0, 100) : d.frame.focal.x;
    const y = s.y > 0.5 ? clamp(d.frame.focal.y - ((e.clientY - d.y) / s.y) * 100, 0, 100) : d.frame.focal.y;
    onChange({ ...d.frame, focal: { x, y } });
  };
  const up = () => {
    drag.current = null;
  };
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (moves[e.key]) {
      e.preventDefault();
      onChange({ ...frame, focal: { x: clamp(frame.focal.x + moves[e.key][0], 0, 100), y: clamp(frame.focal.y + moves[e.key][1], 0, 100) } });
    } else if (e.key === "+" || e.key === "=") onChange({ ...frame, zoom: clamp(frame.zoom + 0.1, 1, ZOOM_MAX) });
    else if (e.key === "-") onChange({ ...frame, zoom: clamp(frame.zoom - 0.1, 1, ZOOM_MAX) });
  };

  return (
    <div className="grid content-start gap-1.5">
      <p className={cn("t-meta", selected ? "font-semibold text-ink" : "text-ink-3")}>{label}</p>
      <div
        ref={box}
        role="group"
        tabIndex={0}
        aria-label={`${label}: dra for å flytte bildet. Piltaster flytter, pluss og minus zoomer.`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={key}
        onFocus={onFocus}
        style={{ touchAction: "none" }}
        className={cn(
          "cursor-grab rounded-md select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:cursor-grabbing",
          selected && "ring-2 ring-ink ring-offset-2 ring-offset-surface",
        )}
      >
        {/* Only the base focal point and zoom: the frame must show this crop at any screen width, not the md one. */}
        <Photo
          photo={{ ...photo, focal: frame.focal, zoom: frame.zoom, mdFocal: undefined, mdZoom: undefined, lgFocal: undefined, tall: undefined }}
          ratio={ratio}
          sizes="(min-width: 640px) 440px, 100vw"
          className="pointer-events-none rounded-md"
          imgClassName="pointer-events-none"
        />
      </div>
    </div>
  );
}

function Slider({
  id,
  label,
  ends,
  min,
  max,
  step,
  value,
  onChange,
  zoom,
}: {
  id: string;
  label: string;
  ends: [string, string];
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  zoom?: boolean;
}) {
  const nudge = zoom ? 0.25 : 5;
  return (
    <div className="grid gap-1">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="t-small text-ink">
          {label}
        </label>
        <span className="t-meta text-ink-3 tnum">{zoom ? `${Math.round(value * 100)} %` : `${Math.round(value)} %`}</span>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={`${label}: ${ends[0].toLowerCase()}`}
          onClick={() => onChange(clamp(value - nudge, min, max))}
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-md text-ink-3 hover:bg-sunken hover:text-ink"
        >
          <Minus aria-hidden className="size-4" />
        </button>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-2 flex-1 cursor-pointer accent-[var(--action)]"
        />
        <button
          type="button"
          aria-label={`${label}: ${ends[1].toLowerCase()}`}
          onClick={() => onChange(clamp(value + nudge, min, max))}
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-md text-ink-3 hover:bg-sunken hover:text-ink"
        >
          <Plus aria-hidden className="size-4" />
        </button>
      </div>
    </div>
  );
}
