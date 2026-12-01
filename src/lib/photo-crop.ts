import type { Photo } from "./types";

/**
 * How a picture is cropped in its frames, as set with «Juster utsnitt» in
 * admin. The frame keeps its shape; the focal point (percent of the picture,
 * from the left and from the top) decides which part of the picture shows,
 * and the zoom how close (1 = the whole frame filled, no closer). See
 * components/public/photo.tsx for how a frame uses them.
 *
 * `desktop` is a crop of its own from md (768 px) up, where the frames are
 * wider (a group's main picture is 4:3 on a phone and 16:9 on a computer).
 * Left out, computers use the phone's crop.
 */
export interface PhotoCrop {
  focal: { x: number; y: number };
  zoom: number;
  desktop?: { focal: { x: number; y: number }; zoom: number };
}

export const ZOOM_MAX = 3;

export function cropOf(photo: Pick<Photo, "focal" | "zoom" | "mdFocal" | "mdZoom">): PhotoCrop {
  const base = { focal: { ...photo.focal }, zoom: photo.zoom ?? 1 };
  const desktop = photo.mdFocal || photo.mdZoom ? { focal: { ...(photo.mdFocal ?? photo.focal) }, zoom: photo.mdZoom ?? base.zoom } : undefined;
  return desktop ? { ...base, desktop } : base;
}

const point = (p: unknown): p is { x: number; y: number } => {
  const o = p as { x?: unknown; y?: unknown } | null;
  return !!o && typeof o.x === "number" && typeof o.y === "number" && o.x >= 0 && o.x <= 100 && o.y >= 0 && o.y <= 100;
};
const zoomOk = (z: unknown): z is number => typeof z === "number" && Number.isFinite(z) && z >= 1 && z <= ZOOM_MAX;

export function cropProblem(crop: PhotoCrop): string | null {
  if (!point(crop?.focal) || !zoomOk(crop.zoom)) return "Kunne ikke lese utsnittet.";
  if (crop.desktop && (!point(crop.desktop.focal) || !zoomOk(crop.desktop.zoom))) return "Kunne ikke lese utsnittet for PC.";
  return null;
}

const round = (n: number) => Math.round(n * 10) / 10;
const roundZoom = (n: number) => Math.round(n * 100) / 100;

/**
 * The photo with the crop set. A zoom of 1 is left out, as in the seed. The
 * crop replaces any earlier one for wide screens (mdFocal, mdZoom and the
 * hero's lgFocal), so what was previewed is what shows.
 */
export function withCrop(photo: Photo, crop: PhotoCrop): Photo {
  const next: Photo = { ...photo, focal: { x: round(crop.focal.x), y: round(crop.focal.y) } };
  delete next.zoom;
  delete next.mdFocal;
  delete next.mdZoom;
  delete next.lgFocal;
  if (crop.zoom > 1) next.zoom = roundZoom(crop.zoom);
  if (crop.desktop) {
    next.mdFocal = { x: round(crop.desktop.focal.x), y: round(crop.desktop.focal.y) };
    // The md zoom falls back to the base zoom, so it is set whenever it differs, including back to 1.
    if (roundZoom(crop.desktop.zoom) !== (next.zoom ?? 1)) next.mdZoom = roundZoom(crop.desktop.zoom);
  }
  return next;
}
