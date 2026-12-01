import { withOccurrences } from "./data/seed";
import { FIRST_TRAINING_FIELDS } from "./group-fields";
import type { Db } from "./types";
import { applyWeekly } from "./weekly-edit";

/**
 * A copy of the database with a group's saved draft (OrgNode.draft) laid over
 * the published content, for the preview of the group's page (`?utkast=1`).
 * The stored content is not touched. Null when the group has no draft.
 */
export function withDraft(db: Db, nodeId: string): Db | null {
  const node = db.nodes.find((n) => n.id === nodeId);
  const draft = node?.draft;
  if (!node || !draft) return null;
  const copy = structuredClone(db);
  const n = copy.nodes.find((x) => x.id === nodeId)!;
  n.summary = draft.summary.trim();
  n.description = draft.description.trim();
  n.joinInfo = draft.joinInfo.trim();
  const firstTraining = { ...n.firstTraining };
  for (const f of FIRST_TRAINING_FIELDS) {
    const value = draft.firstTraining[f.key]?.trim();
    if (value) firstTraining[f.key] = value;
    else delete firstTraining[f.key];
  }
  n.firstTraining = firstTraining;
  if (draft.paceGuide) n.paceGuide = draft.paceGuide;
  if (draft.weekly) {
    copy.series = applyWeekly(copy.series, nodeId, draft.weekly, (i) => `utkast-${nodeId}-${i}`);
    withOccurrences(copy);
  }
  return copy;
}
