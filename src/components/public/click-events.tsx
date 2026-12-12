"use client";

import { useEffect } from "react";

/**
 * Click events for the statistics, in line with the consent banner (analytics-consent.tsx): `window.gtag` exists only after
 * the visitor has said yes to statistics on the live site, so without that yes nothing is sent and nothing is loaded.
 *
 * One listener for the page: a link or button with `data-event` sends that event to Google Analytics, with `data-way` (which
 * way to contribute, ContributeWay.id) and `data-target` (which link) as its parameters. Nothing the visitor typed or copied
 * and nothing about who they are goes with it. Events: `contribute_click` (a link to Norsk Tipping or Vipps on Sånn kan du
 * bidra) and `contribute_copy` (a number copied there).
 */
export function trackEvent(name: string, params: Record<string, string> = {}) {
  window.gtag?.("event", name, params);
}

export function ClickEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-event]") : null;
      const name = el?.dataset.event;
      if (!name) return;
      trackEvent(name, { ...(el.dataset.way && { way: el.dataset.way }), ...(el.dataset.target && { target: el.dataset.target }) });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
