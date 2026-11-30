"use client";

import { useState } from "react";
import { chipClass } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";
import { GroupCard, type CarouselItem } from "./group-carousel";

export interface GroupGridItem extends CarouselItem {
  /** The audiences (GroupGridFilter ids) this card answers to; a section card has those of all its groups. */
  audiences: string[];
}

export interface GroupGridFilter {
  id: string;
  label: string;
}

/**
 * The groups of a discipline in one grid, so all of them are seen at once
 * (a discipline has five or six, which a sliding row hid behind its edge).
 * Above it, when the groups are for more than one audience, a single choice
 * narrows the grid: «Alle», «For voksne», «For barn og ungdom». The choice
 * only hides cards, so every group is still in the page for a search engine
 * and for a reader without JavaScript.
 */
export function GroupGrid({ items, filters, label, className }: { items: GroupGridItem[]; filters: GroupGridFilter[]; label: string; className?: string }) {
  const [audience, setAudience] = useState<string | null>(null);
  const shown = (it: GroupGridItem) => !audience || it.audiences.includes(audience);
  const count = (id: string | null) => items.filter((it) => !id || it.audiences.includes(id)).length;
  const choices = [{ id: null, label: "Alle" }, ...filters];

  return (
    <div className={className}>
      {filters.length > 1 && (
        <div role="group" aria-label="Vis grupper" className="mb-6 flex flex-wrap gap-2">
          {choices.map((c) => (
            <button key={c.id ?? "alle"} type="button" aria-pressed={audience === c.id} onClick={() => setAudience(c.id)} className={chipClass(audience === c.id)}>
              {c.label}
              <span className={cn("tnum", audience === c.id ? "opacity-70" : "text-ink-3")}>{count(c.id)}</span>
            </button>
          ))}
        </div>
      )}
      <ul aria-label={label} className="grid gap-[var(--grid-gap)] sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <li key={it.id} hidden={!shown(it)}>
            <GroupCard
              item={it}
              ratio={5 / 4}
              mdRatio={4 / 5}
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
              lagoonClass="aspect-[5/4] md:aspect-[4/5]"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
