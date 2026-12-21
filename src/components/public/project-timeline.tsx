"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { TimelineItem } from "@/lib/types";

type Filter = "all" | "done" | "planned";
const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Alt" },
  { id: "done", label: "Gjort" },
  { id: "planned", label: "Planlagt" },
];

/**
 * A project's whole course on one line, what is done and what is planned (InfoSection.timeline, Bærum Sykkelpark).
 *
 * The line fills with the club's colour as the reader scrolls past it, and each step slides in as it comes into view;
 * with reduced motion the line is drawn full and the steps stand still. A filled dot is done, a hollow one planned, and
 * «Nå» marks where the one turns into the other. A step opens on a press to show what it is about, with a link to where
 * the page describes it. «Gjort» and «Planlagt» narrow the list; the line keeps its place.
 */
export function ProjectTimeline({ items }: { items: TimelineItem[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(new Set());
  const [open, setOpen] = useState<number | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  // How far the reader has come: the line fills up to the point 60 % down the window.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    // With reduced motion the CSS draws the line full and shows every step (motion-reduce below); nothing to follow.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const r = list.getBoundingClientRect();
      const reach = window.innerHeight * 0.6 - r.top;
      setProgress(Math.min(1, Math.max(0, reach / r.height)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const io = new IntersectionObserver(
      (entries) => {
        const shown = entries.filter((e) => e.isIntersecting).map((e) => Number((e.target as HTMLElement).dataset.step));
        if (shown.length) setSeen((s) => new Set([...s, ...shown]));
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    list.querySelectorAll("[data-step]").forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [items]);

  const firstPlanned = items.findIndex((i) => i.state === "planned");
  const shown = (i: TimelineItem) => filter === "all" || i.state === filter;

  return (
    <div className="mt-6 max-w-[68ch]">
      <div role="group" aria-label="Vis" className="inline-flex rounded-full border border-line bg-surface p-1">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={cn(
              "rounded-full px-4 py-1.5 text-[14px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2",
              filter === f.id ? "bg-club-surface text-on-club" : "text-ink-2 hover:text-ink",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ol ref={listRef} className="relative mt-8">
        {/* The line, and its filled part. */}
        <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-0.5 rounded-full bg-line" />
        <span
          aria-hidden
          className="absolute top-2 left-[7px] w-0.5 origin-top rounded-full bg-club motion-reduce:![transform:none]"
          style={{ height: "calc(100% - 1rem)", transform: `scaleY(${progress})` }}
        />
        {items.map((item, i) => {
          const done = item.state === "done";
          const isOpen = open === i;
          const visible = seen.has(i);
          return (
            <li key={`${item.when}-${item.title}`} className={cn(!shown(item) && "hidden")}>
              {i === firstPlanned && firstPlanned > 0 && (
                <div className="relative flex items-center gap-3 py-3 pl-8">
                  <span aria-hidden className="absolute left-0 size-4 rounded-full bg-club ring-4 ring-club/20" />
                  <span className="rounded-full bg-club-surface px-3 py-1 text-[13px] font-semibold text-on-club">Nå</span>
                </div>
              )}
              <div
                data-step={i}
                className={cn(
                  "relative pb-6 pl-8 transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none",
                  visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1.5 left-0 size-4 rounded-full border-2",
                    done ? "border-club bg-club" : "border-line-strong bg-surface",
                  )}
                />
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`steg-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex w-full items-start justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <span>
                    <span className={cn("block text-[13px] font-semibold tracking-wide uppercase", done ? "text-club" : "text-ink-3")}>
                      {item.when}
                      <span className="sr-only">{done ? ", gjort" : ", planlagt"}</span>
                    </span>
                    <span className="mt-1 block t-h3 text-ink group-hover:text-club">{item.title}</span>
                  </span>
                  <ChevronDown aria-hidden className={cn("mt-6 size-5 shrink-0 text-ink-3 transition-transform duration-200", isOpen && "rotate-180")} />
                </button>
                <div id={`steg-${i}`} hidden={!isOpen} className="mt-2 t-body text-ink-2">
                  <p>{item.text}</p>
                  {item.href && (
                    <Link href={item.href} className="mt-2 inline-block font-medium text-club underline underline-offset-4 hover:text-club-hover">
                      {item.linkLabel ?? "Les mer"}
                    </Link>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
