"use client";

import { useEffect } from "react";
import { unsaved } from "@/lib/unsaved-changes";

/**
 * While `active` (the form has changes that are not saved), leaving the page asks first and the page is not refreshed
 * under the form (lib/unsaved-changes.ts says why).
 */
export function useUnsavedChanges(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const release = unsaved.hold();
    const warn = (e: BeforeUnloadEvent) => {
      if (unsaved.askBeforeLeaving()) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => {
      release();
      window.removeEventListener("beforeunload", warn);
    };
  }, [active]);
}

/** Loads the page again after a save, without asking «Vil du forlate siden?»: nothing is lost, it is all stored. */
export function reloadAfterSave() {
  unsaved.saved();
  window.location.reload();
}
