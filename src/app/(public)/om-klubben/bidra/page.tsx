import { ArrowDown } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClickEvents } from "@/components/public/click-events";
import { ContributeSection } from "@/components/public/contribute";
import { Grasrotandelen } from "@/components/public/grasrotandelen";
import { Section } from "@/components/ui/guides";
import { Breadcrumb } from "@/components/ui/primitives";
import { contributeWays } from "@/lib/contribute";
import { loadSite } from "@/lib/data/queries";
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
 * A club without ways has no page.
 */
export default async function ContributePage() {
  const { db, today } = await loadSite();
  const { club } = db;
  const ways = contributeWays(club);
  if (!club.contribute || !ways.length) notFound();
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
                {`${NUMBER[ways.length] ?? ways.length} ${ways.length === 1 ? "måte" : "måter"} å bidra på`}
              </p>
              <ul className="mt-3">
                {ways.map((w) => (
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
    </>
  );
}
