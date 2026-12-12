import { ArrowDown } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClickEvents } from "@/components/public/click-events";
import { ContributeSection } from "@/components/public/contribute";
import { DugnadList } from "@/components/public/dugnad-needs";
import { Grasrotandelen } from "@/components/public/grasrotandelen";
import { Section } from "@/components/ui/guides";
import { Breadcrumb } from "@/components/ui/primitives";
import { contributeWays } from "@/lib/contribute";
import { loadSite } from "@/lib/data/queries";
import { shownDugnads } from "@/lib/dugnad";
import { grasrotStats } from "@/lib/grasrotandelen";

export async function generateMetadata(): Promise<Metadata> {
  const { db } = await loadSite();
  // The title follows the site's own template («Sånn kan du bidra – Bærum og Omegn Cykleklubb», app/layout.tsx).
  return db.club.contribute ? { title: "Sånn kan du bidra", description: db.club.contribute.description } : {};
}

const NUMBER = ["Ingen", "Én", "To", "Tre", "Fire", "Fem", "Seks", "Sju", "Åtte"];

/**
 * «Sånn kan du bidra»: the ways to support the club, under Om klubben. The club's own words at the top with a list of the
 * ways to jump to, then a section per way (ContributeSection), from `Club.contribute` in the club's data, so a new way is
 * data, not code. Grasrotandelen has the club's own panel (components/public/grasrotandelen.tsx): its figures read from
 * Norsk Tipping (lib/grasrotandelen.ts) with the seed's copy as fallback, dated, and the button to its recipient page.
 * Last, while any group needs people, the dugnads put out in admin (lib/dugnad.ts), each with its button to Spond.
 * A club without ways has no page.
 */
export default async function ContributePage() {
  const { db, org, today } = await loadSite();
  const { club } = db;
  const ways = contributeWays(club);
  if (!club.contribute || !ways.length) notFound();
  const needs = shownDugnads(db, today);
  const entries = [
    ...ways.map((w) => ({ id: w.id, name: w.name, summary: w.summary })),
    ...(needs.length
      ? [{ id: "dugnad", name: "Dugnad", summary: `${NUMBER[needs.length] ?? needs.length} ${needs.length === 1 ? "dugnad trenger" : "dugnader trenger"} folk nå` }]
      : []),
  ];
  const grasrot = ways.some((w) => w.live === "grasrotandelen") ? await grasrotStats(club.grasrotandelenOrgNumber, club.grasrotandelenStats, today) : undefined;

  return (
    <>
      <ClickEvents />
      <Section className="pb-14 lg:pb-20">
        <div className="page pt-6 lg:pt-10">
          <Breadcrumb items={[{ label: club.name, href: "/" }, { label: "Om klubben", href: "/om-klubben" }, { label: "Sånn kan du bidra" }]} />
          <div className="mt-8 grid-page gap-y-10 lg:mt-12">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <p className="t-eyebrow">Støtt klubben</p>
              <h1 className="mt-3 t-h1">Sånn kan du bidra</h1>
              <div className="mt-5 max-w-[60ch] space-y-4 t-body-lg text-ink-2">
                {club.contribute.lead.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <nav aria-labelledby="bidra-oversikt" className="col-span-4 md:col-span-8 lg:col-span-4 lg:col-start-9 lg:self-end">
              <p id="bidra-oversikt" className="t-meta text-ink-3">
                {`${NUMBER[entries.length] ?? entries.length} ${entries.length === 1 ? "måte" : "måter"} å bidra på`}
              </p>
              <ul className="mt-3">
                {entries.map((w) => (
                  <li key={w.id} className="border-t border-guide last:border-b">
                    <a href={`#${w.id}`} className="group flex min-h-16 items-center justify-between gap-4 py-3.5">
                      <span>
                        <span className="block t-label font-semibold text-ink transition-colors group-hover:text-club">{w.name}</span>
                        <span className="mt-0.5 block t-small text-ink-3">{w.summary}</span>
                      </span>
                      <ArrowDown
                        aria-hidden
                        className="size-4 shrink-0 text-ink-3 transition-[color,transform] group-hover:translate-y-0.5 group-hover:text-club motion-reduce:transition-none"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </Section>

      {ways.map((way, i) => (
        <ContributeSection
          key={way.id}
          way={way}
          club={club}
          tone={i % 2 === 0 ? "sunken" : "default"}
          panel={
            way.live === "grasrotandelen" && club.grasrotandelenOrgNumber ? (
              <Grasrotandelen orgNumber={club.grasrotandelenOrgNumber} clubName={club.shortName} stats={grasrot} logo={false} way={way.id} />
            ) : undefined
          }
        />
      ))}

      {needs.length > 0 && (
        <Section id="dugnad" labelledBy="dugnad-tittel" tone={ways.length % 2 === 0 ? "sunken" : "default"} rule="top" className="scroll-mt-[var(--header-h)] py-16 lg:py-24">
          <div className="page grid-page gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-4">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
                <p className="t-eyebrow">Dugnad</p>
                <h2 id="dugnad-tittel" className="mt-3 t-h2">
                  Still opp når gruppene trenger folk
                </h2>
                <p className="mt-5 max-w-[52ch] t-body-lg text-ink-2">Gruppene legger ut det de trenger hjelp til. Du melder deg på i Spond, så vet de hvem som kommer.</p>
              </div>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
              <DugnadList needs={needs} today={today} groupsOf={(n) => n.nodeIds.flatMap((id) => org.get(id)?.name ?? [])} />
            </div>
          </div>
        </Section>
      )}
    </>
  );
}
