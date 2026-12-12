import { SignupBands } from "@/components/public/signup-band";
import { GroupDugnad } from "@/components/public/dugnad-needs";
import { dugnadsOnNode } from "@/lib/dugnad";
import { isFull, signupsOnNode } from "@/lib/signups";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ActivityRow } from "@/components/public/activity";
import { GroupGrid } from "@/components/public/group-grid";
import { JoinBand } from "@/components/public/join-band";
import { ContactPerson } from "@/components/public/people";
import { SpondNote } from "@/components/public/schedule-explorer";
import { StoryAccordion } from "@/components/public/story-accordion";
import { Section } from "@/components/ui/guides";
import { EmptyState, SectionHeader } from "@/components/ui/primitives";
import { inSubtree } from "@/lib/activities";
import { articlesInSubtree, contactsFor, fullName, heroPhotoFor, membershipTitle, portraitOf, slugify } from "@/lib/content";
import { terminlisteSeasons } from "@/lib/club-year";
import type { Site } from "@/lib/data/queries";
import { YOUTH_MAX_AGE } from "@/lib/finder";
import type { Org } from "@/lib/org";
import { groupNamesLabel, meetUpPlan } from "@/lib/meet-up";
import { terminliste } from "@/lib/timetable";
import type { OrgNode } from "@/lib/types";
import { toActivityView, toStoryView } from "@/lib/views";
import { NodeHero, type HeroFact } from "./hero";
import { MeetUpPlan } from "./meet-up";
import { Blocks } from "@/components/public/blocks";
import { RidingRules } from "./riding-rules";
import { ContactGrid, SeasonRow, SplitSection, WinterOffer } from "./shared";

/** "2 lag", "3 grupper" — counted in the sport's own word for a group. */
export function groupCount(org: Org, nodeId: string, n: number) {
  const word = (org.sportOf(nodeId)?.levelLabels?.team ?? "Gruppe").toLowerCase();
  if (n === 1) return `1 ${word}`;
  return `${n} ${word === "lag" ? "lag" : word.endsWith("e") ? `${word}r` : `${word}er`}`;
}

/** Intermediate levels — a discipline, an age group with several teams. */
export function SectionPage({ node, site }: { node: OrgNode; site: Site }) {
  const { db, org, today, now } = site;
  const parent = org.parent(node.id);
  const sport = org.sportOf(node.id);
  const children = org.children(node.id);
  const groups = org.groups(node.id);
  const steady = groups.filter((g) => g.simpleSchedule);
  const meetUp = meetUpPlan(db, org, steady.map((g) => g.id));
  const meetUpNames = groupNamesLabel(steady.map((g) => g.name));
  const youthGroups = groups.filter((g) => g.ageRange && g.ageRange[1] <= YOUTH_MAX_AGE);
  const adultGroups = groups.filter((g) => !youthGroups.includes(g) && (g.ageRange?.[0] ?? 0) >= 17);
  const mixedGroups = groups.filter((g) => !youthGroups.includes(g) && !adultGroups.includes(g));
  const audiences = [
    { id: "voksne", groups: adultGroups, label: "For voksne" },
    { id: "ungdom-og-voksne", groups: mixedGroups, label: "For ungdom og voksne" },
    { id: "barn-og-ungdom", groups: youthGroups, label: "For barn og ungdom" },
  ].filter((a) => a.groups.length);
  // A card answers to every audience of the groups under it (a section such as Landevei's «Barn og ungdom» has several).
  const audiencesOf = (nodeId: string) => {
    const under = org.isLeaf(nodeId) ? [nodeId] : org.groups(nodeId).map((g) => g.id);
    return audiences.filter((a) => a.groups.some((g) => under.includes(g.id))).map((a) => a.id);
  };
  const dates = terminliste(inSubtree(db.activities, org, node.id), today)
    .slice(0, 6)
    .map((a) => toActivityView(a, db, org));
  const seasons = terminlisteSeasons(db, org, node.id, today);
  const listed = [
    ...dates.map((a) => ({ key: a.id, date: a.date, activity: a })),
    ...seasons.map((s) => ({ key: s.id, date: s.start, season: s })),
  ].sort((a, b) => a.date.localeCompare(b.date));
  const stories = articlesInSubtree(db, org, node.id)
    .slice(0, 5)
    .map((a) => toStoryView(a, db, org, now));
  const contacts = contactsFor(db, org, node.id);
  const venueIds = [...new Set([node, ...groups].flatMap((g) => g.venueIds ?? []))];
  const venues = venueIds.flatMap((id) => db.venues.filter((v) => v.id === id));

  // Clubs that sign members up elsewhere (BOC uses Spond) send people there.
  const joinFallback = db.club.signupUrl
    ? { href: db.club.signupUrl, label: `Meld deg inn i ${db.club.shortName}`, external: true }
    : { href: "/bli-med", label: "Slik blir du medlem" };

  /* «Gren i Fotball» places a discipline in a club with several sports. In a club with one
     sport that line only repeats the club's sport («Disiplin i Sykkel»), so it keeps the age alone, if any. */
  const singleSport = org.sports().length === 1;
  const eyebrow = [singleSport ? undefined : parent && parent.kind !== "club" ? `${org.levelLabel(node)} i ${parent.name}` : org.levelLabel(node), node.ageLabel].filter(Boolean).join(" · ") || undefined;
  /* Who the groups are for is not counted here: it is the filter over the
     grid of groups right below («For voksne», «For barn og ungdom»), which
     both says it and lets you act on it. A group is for children and youth
     when its age range ends by YOUTH_MAX_AGE, as on /barn-og-ungdom; for
     adults when it starts at 17; and for both when it starts young and runs
     on, like BMX Gruppe 3 from 11. */
  const facts: HeroFact[] = [
    ...(node.ageLabel ? [{ value: node.ageLabel, label: "Alder" }] : []),
    /* Landevei names its two meeting places with their times: the adult
       groups ride from Bekkestua torg on weekdays and from Kaffebrenneriet
       on Sundays. Other disciplines name their venues. */
    ...(node.id === "b-landevei"
      ? [
          { value: "Bekkestua torg", label: "Tirsdag og torsdag kl. 18.00" },
          { value: "Kaffebrenneriet Sandvika", label: "Søndag kl. 10.00" },
        ]
      : venues.length && venues.length <= 2
      ? // One fact for each place («Gjønneshallen», «Zwift-appen»), as Landevei does with its meeting places.
        venues.map((v) => ({ value: v.name.replace(" kunstgress", ""), label: "Treningssted" }))
      : venues.length
      ? [{ value: venues[0].name.replace(" kunstgress", ""), label: `og ${venues.length - 1} steder til` }]
      : []),
  ];

  return (
    <>
      <NodeHero
        breadcrumb={org
          .lineage(node.id)
          // In a club with one sport, the club and the sport are understood: the trail starts at the discipline.
          .filter((n) => !(org.sports().length === 1 && (n.id !== node.id) && (n.kind === "club" || n.kind === "sport")))
          .map((n) => ({ label: n.name, href: org.href(n.id) }))}
        eyebrow={eyebrow}
        title={node.name}
        description={node.description ?? node.summary}
        photo={heroPhotoFor(db, org, node.id)}
        /* No buttons: a discipline is a choice between groups, and the groups
           come right under the hero. How to join is on each group's page and in
           «Bli med» at the foot of this one. */
        facts={facts}
      />

      {/* The sign-ups placed on this page in admin (Påmeldinger). */}
      <SignupBands signups={signupsOnNode(db, today, node.id)} full={db.signups.filter((s) => isFull(db, s)).map((s) => s.id)} />

      {/* The dugnads put out for this page in admin (Dugnad); people sign up in Spond. */}
      <GroupDugnad needs={dugnadsOnNode(db, today, node.id)} today={today} />

      <Section labelledBy="grupper" rule="top" className="py-16 lg:py-24">
        <div className="page">
          <SectionHeader
            id="grupper"
            eyebrow="Lag og grupper"
            title={`${groupCount(org, node.id, groups.length)} i ${node.name}.`}
          />
          <GroupGrid
            label={`Lag og grupper i ${node.name}`}
            className="mt-8"
            filters={audiences.map((a) => ({ id: a.id, label: a.label }))}
            items={children.map((c) => {
              const leaf = org.isLeaf(c.id);
              return {
                id: c.id,
                name: c.name,
                href: org.href(c.id),
                eyebrow: leaf ? c.ageLabel : [groupCount(org, c.id, org.groups(c.id).length), c.ageLabel].filter(Boolean).join(" · "),
                text: c.summary,
                photo: heroPhotoFor(db, org, c.id),
                audiences: audiencesOf(c.id),
              };
            })}
          />
        </div>
      </Section>

      {/* The groups under a branch that keep one simple rhythm (BOC 1–4 on
          Landevei) meet at the same places and times, so the branch shows
          their «Når og hvor» too: where to turn up, without picking a group first. */}
      {meetUp.slots.length > 0 && (
        <SplitSection id="nar-og-hvor" eyebrow="Når og hvor" title="Møt opp og bli med" titleMuted={`For ${meetUpNames}.`}>
          <MeetUpPlan slots={meetUp.slots} months={meetUp.months} today={today}>
            {seasons.length > 0 && <WinterOffer seasons={seasons} today={today} />}
          </MeetUpPlan>
          {node.joinGroup?.kind === "spond" && <SpondNote url={node.joinGroup.url} label={node.joinGroup.label} className="mt-8" />}
        </SplitSection>
      )}

      {node.externalLinks?.length ? (
        <SplitSection id="lenker" eyebrow="Mer om tilbudet" title="Nyttige lenker">
          <div className="grid gap-3 sm:grid-cols-2">
            {node.externalLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center justify-between gap-4 rounded-lg bg-sunken p-4 t-small font-medium text-ink-2 ring-1 ring-line hover:text-ink"
              >
                {link.label}
                <ArrowUpRight aria-hidden className="size-4 shrink-0" />
              </a>
            ))}
          </div>
        </SplitSection>
      ) : null}

      <RidingRules org={org} nodeId={node.id} />

      {/* The club's own sections for this page (OrgNode.sections), e.g. BMX's «Løp og konkurranser». */}
      {node.sections?.map((sec) => (
        <SplitSection key={sec.title} id={sec.id ?? slugify(sec.title)} eyebrow={sec.eyebrow} title={sec.title}>
          <Blocks blocks={sec.blocks} />
        </SplitSection>
      ))}

      <SplitSection
        id="neste"
        eyebrow="Datoer"
        title="Terminliste"
        link={{ href: `/aktiviteter/treningsaret?gruppe=${node.id}#treningstider`, label: "Treningstider for gruppene" }}
      >
        {/* With «Når og hvor» on the page the winter offer stands under its month strip instead. */}
        {meetUp.slots.length === 0 && <WinterOffer seasons={seasons} today={today} className="mb-8" />}
        {listed.length ? (
          listed.map((item) =>
            "activity" in item ? (
              <ActivityRow key={item.key} activity={item.activity} today={today} leading="date" />
            ) : (
              <SeasonRow key={item.key} season={item.season} today={today} />
            ),
          )
        ) : (
          <EmptyState>Ingen datoer er publisert for {node.name} ennå.</EmptyState>
        )}
      </SplitSection>

      <SplitSection id="nyheter" eyebrow="Nyheter" title={`Siste fra ${node.name}`} link={{ href: "/nyheter", label: "Alle nyheter" }}>
        {stories.length ? <StoryAccordion stories={stories} /> : <EmptyState>Ingen innlegg fra {node.name} ennå.</EmptyState>}
      </SplitSection>

      <JoinBand
        title={`Bli med i ${node.name}`}
        text={node.joinInfo ?? sport?.joinInfo}
        photo={heroPhotoFor(db, org, sport?.id ?? node.id)}
        action={
          node.joinGroup
            ? { href: node.joinGroup.url, label: node.joinGroup.label, external: true }
            : joinFallback
        }
        options={groups.map((g) => ({ id: g.id, name: g.name, href: org.href(g.id) }))}
        footnote={
          node.joinGroup && (
            <>
              Velg «I&apos;m a member» i Spond, selv om du ikke har meldt deg inn ennå. Medlemskap kan komme senere.{" "}
              <Link href="/bli-med" className="link text-white">
                Slik blir du medlem
              </Link>
            </>
          )
        }
      />

      {contacts.length > 0 && (
        <SplitSection id="kontakt" eyebrow="Kontakt" title="Hvem du kan spørre">
          <ContactGrid>
            {contacts.slice(0, 6).map((c) => (
              <ContactPerson
                key={`${c.person.id}-${c.membership.nodeId}`}
                name={fullName(c.person)}
                photo={portraitOf(db, c.person)}
                title={membershipTitle(c.membership.role, c.membership.title)}
                note={org.get(c.membership.nodeId)?.name}
                phone={c.person.publicContact?.phone}
                className="py-5"
              />
            ))}
          </ContactGrid>
        </SplitSection>
      )}
    </>
  );
}
