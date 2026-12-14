"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { unsaved } from "@/lib/unsaved-changes";

export const CHANGE_CHANNEL = "klubbnettside";

/** Tell other tabs in this browser that content changed. */
export function announceChange() {
  if (typeof BroadcastChannel === "undefined") return;
  const bc = new BroadcastChannel(CHANGE_CHANNEL);
  bc.postMessage({ at: Date.now() });
  bc.close();
}

/**
 * Keeps an open page in step with the mock store. Same-browser tabs update
 * instantly via BroadcastChannel; other devices pick changes up by polling
 * the store version. Visitors to the public site poll slowly (they only need
 * to see a change in time); admin polls faster. Each poll is a request to
 * Supabase at most every few seconds (currentVersion).
 *
 * While a form on the page has unsaved changes (lib/unsaved-changes.ts) it
 * waits: a refresh that meets a server error or a newer deploy loads the whole
 * page again, and the changes would be lost. The first poll after they are
 * saved or discarded catches up.
 */
export function LiveRefresh({ version, intervalMs = 3000 }: { version: number; intervalMs?: number }) {
  const router = useRouter();
  const known = useRef(version);

  useEffect(() => {
    known.current = version;
  }, [version]);

  useEffect(() => {
    let busy = false;
    const check = async () => {
      if (busy || document.hidden || unsaved.any()) return;
      busy = true;
      try {
        const res = await fetch("/api/version", { cache: "no-store" });
        const { version: latest } = (await res.json()) as { version: number };
        if (latest !== known.current) {
          known.current = latest;
          router.refresh();
        }
      } catch {
        /* offline or server restarting — try again next tick */
      } finally {
        busy = false;
      }
    };

    const interval = window.setInterval(check, intervalMs);
    document.addEventListener("visibilitychange", check);
    const bc = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel(CHANGE_CHANNEL) : null;
    // Held while something is unsaved; the version poll refreshes once it is not (`known` is still the old version).
    bc?.addEventListener("message", () => !unsaved.any() && router.refresh());

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", check);
      bc?.close();
    };
  }, [router, intervalMs]);

  return null;
}
