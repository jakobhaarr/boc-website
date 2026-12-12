import { Clock, MapPin, Users } from "lucide-react";
import { ActivityDate } from "@/components/public/activity";
import { SplitSection } from "@/components/public/node/shared";
import { ExternalButton } from "@/components/ui/button";
import { formatDateLong, formatTimeRange } from "@/lib/dates";
import { isSpond, peopleLabel } from "@/lib/dugnad";
import type { DugnadNeed, ISODate } from "@/lib/types";

/**
 * The dugnads groups need people for (lib/dugnad.ts), the soonest first: a date block as in the activity lists, what is to be
 * done, when, where and how many, and the button to the event in Spond where people sign up. Used on the groups' pages and on
 * «Sånn kan du bidra»; `groupsOf` names the groups a need is for where the list mixes groups.
 */
export function DugnadList({ needs, today, groupsOf }: { needs: DugnadNeed[]; today: ISODate; groupsOf?: (n: DugnadNeed) => string[] }) {
  return (
    <ul className="border-b border-guide">
      {needs.map((n) => {
        const groups = groupsOf?.(n) ?? [];
        return (
          <li key={n.id} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 gap-y-5 border-t border-guide py-7 md:grid-cols-[3rem_minmax(0,1fr)_auto] md:gap-x-8">
            <ActivityDate date={n.date} today={today} className="pt-0.5" />
            <div>
              {groups.length > 0 && <p className="mb-1 t-meta text-ink-3">For {listOf(groups)}</p>}
              <h3 className="t-h3">
                {n.title}
                <span className="sr-only">, {formatDateLong(n.date)}</span>
              </h3>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 t-small text-ink-2">
                {n.start && (
                  <li className="inline-flex items-center gap-1.5">
                    <Clock aria-hidden className="size-3.5 text-ink-3" />
                    {formatTimeRange(n.start, n.end)}
                  </li>
                )}
                {n.place && (
                  <li className="inline-flex items-center gap-1.5">
                    <MapPin aria-hidden className="size-3.5 text-ink-3" />
                    {n.place}
                  </li>
                )}
                {n.peopleNeeded && (
                  <li className="inline-flex items-center gap-1.5">
                    <Users aria-hidden className="size-3.5 text-ink-3" />
                    {peopleLabel(n.peopleNeeded)}
                  </li>
                )}
              </ul>
              <p className="mt-3 max-w-[60ch] t-body whitespace-pre-line text-ink-2">{n.summary}</p>
            </div>
            <div className="col-span-2 md:col-span-1 md:self-center">
              <ExternalButton href={n.href} variant="secondary" arrow className="max-md:w-full">
                {isSpond(n.href) ? "Meld deg på i Spond" : "Meld deg på"}
                <span className="sr-only">: {n.title}</span>
              </ExternalButton>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** On a group's page, the dugnads put out for that group in admin (lib/dugnad.ts). Nothing when there are none. */
export function GroupDugnad({ needs, today }: { needs: DugnadNeed[]; today: ISODate }) {
  if (!needs.length) return null;
  return (
    <SplitSection id="dugnad" eyebrow="Dugnad" title="Vi trenger hjelp." titleMuted="Kan du stille?">
      <DugnadList needs={needs} today={today} />
    </SplitSection>
  );
}

/** «A», «A og B», «A, B og C». */
const listOf = (names: string[]) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} og ${names[names.length - 1]}`);
