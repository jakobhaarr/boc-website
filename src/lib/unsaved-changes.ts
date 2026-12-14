/**
 * Unsaved changes on an open page: an editor's form that differs from what is stored, or a film chosen but not yet
 * saved. Forms say so with useUnsavedChanges (components/admin/unsaved-changes.ts), which keeps one hold here while
 * they have changes. Two things follow from a hold:
 *
 * - The page is not refreshed under them (LiveRefresh waits until nothing is held). A refresh is not harmless: when the
 *   server answers it with an error, or from a newer deploy, Next.js loads the whole page again, and whatever was typed,
 *   ticked or chosen is gone. On the live site this is what wiped a film half-way through being added (December 2026).
 * - Leaving the page (closing it, reloading, going elsewhere) asks first, except for the reload that follows a save
 *   (`saved`): what the form held is stored by then, so the browser must not ask «Vil du forlate siden?».
 *
 * Plain state, no browser APIs, so it can be tested; one registry per page (`unsaved`).
 */
export function unsavedRegistry() {
  const held = new Set<symbol>();
  let saved = false;
  return {
    /** Marks unsaved changes; call the returned function when they are saved, discarded or gone. */
    hold(): () => void {
      const key = Symbol("unsaved");
      held.add(key);
      return () => void held.delete(key);
    },
    /** Whether anything on the page is unsaved: a live refresh waits while it is. */
    any: () => held.size > 0,
    /** Whether leaving now should ask first. */
    askBeforeLeaving: () => held.size > 0 && !saved,
    /** Everything is stored and the page is about to load again: leaving no longer asks. */
    saved() {
      saved = true;
    },
  };
}

export const unsaved = unsavedRegistry();
