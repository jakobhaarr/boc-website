"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * The bar an editor saves from. On a phone it sits above the tab bar, on
 * desktop at the foot of the page. Saving publishes at once, so it says so;
 * after a save it confirms and links to the public page.
 *
 * An editor that keeps drafts (the group editor) also passes `draft`: a second
 * button saves the changes without publishing them. `dirty` is then whether
 * the form differs from the published page, and `draft.dirty` whether it
 * differs from what is saved (the draft, or the page when there is none).
 */
export function SaveBar({
  dirty,
  pending,
  error,
  done,
  onSave,
  onDiscard,
  href,
  label = "Lagre og publiser",
  draft,
}: {
  dirty: boolean;
  pending: boolean;
  error: string | null;
  done: string | null;
  onSave: () => void;
  onDiscard: () => void;
  href?: string;
  label?: string;
  draft?: { dirty: boolean; onSave: () => void };
}) {
  const unsaved = draft ? draft.dirty : dirty;
  return (
    <div className="sticky bottom-0 z-30 -mx-4 border-t border-line bg-surface px-4 py-3 sm:mx-0 sm:rounded-lg sm:border md:bottom-4">
      {error && (
        <p role="alert" className="mb-2 t-small text-danger">
          {error}
        </p>
      )}
      {done && !unsaved && (
        <p role="status" className="mb-2 inline-flex items-center gap-1.5 t-small text-success">
          <Check aria-hidden className="size-4" />
          {done}
        </p>
      )}
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <Button onClick={onSave} disabled={!dirty || pending} className="min-w-40 max-sm:w-full">
          {pending ? "Lagrer …" : label}
        </Button>
        {draft && (
          <Button variant="secondary" onClick={draft.onSave} disabled={!draft.dirty || pending} className="max-sm:w-full">
            Lagre utkast
          </Button>
        )}
        <div className="flex items-center gap-2 sm:contents">
          {unsaved && (
            <Button variant="ghost" onClick={onDiscard} disabled={pending}>
              Forkast
            </Button>
          )}
          {href && (
            <a href={href} target="_blank" rel="noreferrer" className="ml-auto inline-flex items-center gap-1 t-small font-medium text-ink-2 hover:text-ink">
              Se siden
              <ArrowUpRight aria-hidden className="size-3.5" />
            </a>
          )}
        </div>
      </div>
      {unsaved && (
        <p className={draft ? "mt-2 t-meta text-ink-3 max-sm:hidden" : "mt-2 t-meta text-ink-3"}>
          {draft
            ? "Du har endringer som ikke er lagret. «Lagre utkast» tar vare på dem uten at noe endres på nettsiden. Publiserer du, er de synlige med en gang."
            : "Du har endringer som ikke er lagret. Lagrer du, er de synlige på nettsiden med en gang."}
        </p>
      )}
    </div>
  );
}
