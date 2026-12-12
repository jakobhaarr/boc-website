import { SignupBands } from "@/components/public/signup-band";
import { isFull, signupsOnFront } from "@/lib/signups";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { ClubYearView } from "@/components/public/club-year";
import { GlossaryText } from "@/components/public/glossary";
import { GroupCard } from "@/components/public/group-carousel";
import { groupCount } from "@/components/public/node/section-page";
import { GroupFinder } from "@/components/public/group-finder";
import { JerseyShowcase } from "@/components/public/jersey-showcase";
import { Photo } from "@/components/public/photo";
import { Sponsors } from "@/components/public/sponsors";
import { QuoteStage } from "@/components/public/quote-stage";
import { RideEntry } from "@/components/public/ride-entry";
import { StoryCard } from "@/components/public/story";
import { FactStrip } from "@/components/public/node/hero";
import { ButtonLink, HoverArrow } from "@/components/ui/button";
import { Section } from "@/components/ui/guides";
import { SectionHeader, TextLink } from "@/components/ui/primitives";
import { contactsFor, DEFAULT_NEWS_KINDS, fullName, heroPhotoFor, homepageArticles, membershipTitle, photoById, publishedArticles, testimonialsFor } from "@/lib/content";
import { buildClubYear } from "@/lib/club-year";
import { CONTRIBUTE_HREF, hasContributePage } from "@/lib/contribute";
import { firstTrainingFact } from "@/lib/first-training";
import { loadSite } from "@/lib/data/queries";
import { buildExplorer, youthExplorer } from "@/lib/finder";
import { cn } from "@/lib/cn";
import { navSports } from "@/lib/nav";
import { toStoryView } from "@/lib/views";

const upperFirst = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Front page, built around the two reasons people join a club: finding a
 * group to train with, and having people to race and travel with.
 *
 * The order is an argument, not a menu. The photograph and the statement
 * come first, because an adult comparing the club to the free social rides
 * nearby needs a reason before they will answer anything; the finder's
 * three questions follow once they have it; the club year and every group
 * come after. Nothing is asked of anyone above the fold.
 *
 * 1 who the club is · 2 three questions · 3 the club year: races, trips and
 * winter programmes · 4 every group · 5 this week · 6–7 stories · 8 the rest
 * of the club · 9 partners.
 */
export default async function HomePage() {
  const { db, org, today, now } = await loadSite();
  const { club } = db;
  const kitPhoto = photoById(db, club.kit?.photoId);
  const hero = photoById(db, club.heroPhotoId);
  const heroMobile = club.id === "boc" ? photoById(db, "b-ph-hero-mobile") : undefined;
  // Dusk cuts of the same photograph for the visitor's dark mode (BOC only, like heroMobile).
  const heroDark = club.id === "boc" ? photoById(db, "b-ph-hero-dark") : undefined;
  const heroMobileDark = club.id === "boc" ? photoById(db, "b-ph-hero-mobile-dark") : undefined;

  const groups = org.nodes.filter((n) => n.kind !== "club" && org.isLeaf(n.id));
  const minAge = Math.min(...groups.map((g) => g.ageRange?.[0] ?? 99));

  /* Stories */
  const withPhoto = (id?: string) => {
    const p = photoById(db, id);
    return !!p && !p.withdrawn;
  };
  const leadArticle = homepageArticles(db).find((a) => withPhoto(a.heroPhotoId));
  const lead = leadArticle ? toStoryView(leadArticle, db, org, now) : undefined;
  const rest = publishedArticles(db)
    .filter((a) => a.id !== leadArticle?.id)
    .map((a) => toStoryView(a, db, org, now));
  const photoStories = rest.filter((s) => s.photo).slice(0, 2);
  const listStories = rest.filter((s) => !photoStories.includes(s)).slice(0, 4);

  /* Finder: in a one-sport club the second question is the branch, otherwise the sport. */
  const explorer = buildExplorer(db, org, today);
  const singleSport = explorer.length === 1;
  const finderChoices = singleSport
    ? explorer[0].branches.map((b) => ({ id: b.id, name: b.name, groups: b.groups, levelOptions: b.levelOptions }))
    : explorer.map((s) => ({ id: s.id, name: s.name, groups: s.branches.flatMap((b) => b.groups) }));

  /* The club year */
  const year = buildClubYear(db, org, today);
  const showYear = !!club.identity.year && year.lanes.length > 0;

  const branches = org.sports().length === 1 ? org.children(org.sports()[0].id).filter((c) => !org.isLeaf(c.id)) : [];
  const heroFacts = [
    { value: groups.length, label: "lag og grupper" },
    { value: "Hele året", label: "fellestreninger" },
    club.identity.reach ?? { value: `${minAge} år`, label: "yngste gruppe" },
    branches.length ? { value: branches.length, label: "disipliner" } : { value: org.sports().length, label: org.sports().length === 1 ? "idrett" : "idretter" },
  ];

  const admin = contactsFor(db, org, org.root.id, { inherit: false });
  const hasYouth = youthExplorer(db, org, today).youth.length > 0;
  const venues = db.venues.filter((v) => v.id !== "klubbhuset");

  /* That trying comes before joining, in the club's own words: the first
     sentence of the sport's firstTraining.trial, where the club has said it. */
  const trial = org.sports().length === 1 ? firstTrainingFact(org, org.sports()[0].id, "trial") : undefined;
  const tryFirst = trial ? `${trial.split(". ")[0].replace(/\.$/, "")}.` : undefined;

  // The same finder twice: on the hero's panel from lg, under the band below it.
  const finderProps = {
    title: singleSport ? `Finn ${explorer[0].name.toLowerCase()}gruppen for deg` : "Finn gruppen for deg",
    choices: finderChoices,
    choiceNoun: singleSport ? "disiplin" : "idrett",
    allHref: "#finn-aktivitet",
    note: tryFirst,
    helpHref: "/bli-med#kontakt",
  };

  /* The sections under the hero alternate white and light grey, counted over
     the ones this club actually shows — the club year, the editorial story
     and the kit only appear when there is something for them — so no two
     neighbours ever share a ground. */
  const testimonials = testimonialsFor(db, org, today);
  const shown = [
    "partnere",
    ...(testimonials.length ? ["medlemmer"] : []),
    "finn-gruppen",
    "finn-aktivitet",
    ...(db.races.length ? ["ritt"] : []),
    ...(showYear && club.identity.year ? ["klubbaret"] : []),
    ...(lead?.photo ? ["sak"] : []),
    "nyheter",
    ...(club.kit ? ["drakt"] : []),
    "om",
  ];
  const tone = (section: string) => (shown.indexOf(section) % 2 ? ("sunken" as const) : ("default" as const));

  /* Structured data for search engines (schema.org SportsClub): what the club does and which federations it belongs to,
     so a search for a triathlon or cycling club in Bærum can find it. Everything comes from the club's own record. */
  const sports = org.sports();
  const disciplines = sports.length === 1 ? org.children(sports[0].id).filter((c) => !org.isLeaf(c.id)) : sports;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsClub",
    name: club.name,
    alternateName: club.shortName,
    description: club.about,
    foundingDate: String(club.founded),
    email: club.email,
    telephone: club.phone,
    address: { "@type": "PostalAddress", streetAddress: club.address.street, postalCode: club.address.postalCode, addressLocality: club.address.city, addressCountry: "NO" },
    sport: disciplines.map((d) => d.name),
    ...(club.federations?.length ? { memberOf: club.federations.map((f) => ({ "@type": "SportsOrganization", name: f.name, alternateName: f.short, url: f.url })) } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      {/* 1 ── Who the club is ──────────────────────────────────────────────
          One band: the photograph, with the statement on it.

          It did not always work. With the finder riding on the band as well
          and a headline that ran to five lines, the treatment needed to keep
          white type legible swallowed the picture — and the picture is what
          says what kind of club this is, faster than any sentence. Both of
          those are gone: the finder has a section of its own, and the
          statement is three short lines. It ends at 56% of the width while
          the riders in club kit sit from 62% out, so the scrim treats the
          bottom-left corner and leaves them alone (.hero-scrim in
          globals.css).

          The band runs edge to edge up to 1728 px — the width a 16" MacBook
          Pro reports. Past that the photograph stops growing and the band
          carries on in the header's colour to the screen edges, square and
          flush under the header. Its height is fixed from lg, and the
          statement is lifted off the foot of the band so it sits closer to
          the optical centre than to the bottom edge.

          Below lg, a club with a portrait cut of its own (heroMobile) keeps
          the statement on the photograph, lifted off its foot the same way,
          behind a scrim that fades to clear by the top third instead of the
          desktop's corner treatment (.hero-scrim-mobile). Without one the
          band comes apart into three instead: the photograph on its own,
          then the statement and its actions on the header's colour, then the
          numbers — a narrow screen's statement would otherwise cover most of
          a landscape crop, so it moves off it and needs no scrim. */}
      <section aria-label={club.name} className="relative bg-[var(--header-bg,var(--surface-inverse))]">
        <div className="relative mx-auto max-w-[1728px]">
          <div className="relative isolate overflow-hidden lg:h-[calc(100svh-var(--header-h))] lg:min-h-[38rem] lg:max-h-[52rem] lg:bg-inverse min-[1729px]:h-[38rem] min-[1729px]:min-h-0">
            {/* Grouped so that below lg — where it is a plain, relatively
                positioned box — its height comes only from the photograph,
                and the statement can be pinned to the foot of that box
                rather than of the whole band (which also holds FactStrip).
                From lg it turns to display: contents and disappears, so the
                photograph, scrim and statement rejoin the band directly,
                exactly as if this wrapper were never there. */}
            <div className="relative lg:contents">
              <div className={cn("relative overflow-hidden bg-inverse lg:absolute lg:inset-0 lg:-z-20 lg:aspect-auto", heroMobile ? "aspect-[256/420]" : "aspect-[5/3]")}>
                {club.heroVideoUrl ? (
                  <video className="size-full object-cover" src={club.heroVideoUrl} poster={hero?.src} autoPlay muted loop playsInline aria-label={hero?.alt} />
                ) : (
                  hero && (
                    <>
                      {/* Daylight cuts, swapped for the dusk cuts in dark mode. The
                          dusk cuts are lazy, so a hidden one is never fetched:
                          light mode loads nothing extra. */}
                      {heroMobile && (
                        <Photo
                          photo={heroMobile}
                          priority
                          sizes="(max-width: 1024px) 100vw, 0px"
                          className={cn("!aspect-auto size-full min-[1025px]:hidden", heroMobileDark && "[:root[data-theme=dark]_&]:hidden")}
                        />
                      )}
                      <Photo
                        photo={hero}
                        ratio={4 / 5}
                        mdRatio={16 / 9}
                        priority
                        sizes={heroMobile ? "(min-width: 1025px) min(1728px, 100vw), 0px" : "(min-width: 1728px) 1728px, 100vw"}
                        className={cn(heroMobile ? "!aspect-auto size-full max-[1024px]:hidden" : "!aspect-auto size-full", heroDark && "[:root[data-theme=dark]_&]:hidden")}
                      />
                      {heroMobileDark && (
                        <Photo
                          photo={heroMobileDark}
                          sizes="(max-width: 1024px) 100vw, 0px"
                          className="!hidden !aspect-auto size-full [:root[data-theme=dark]_&]:max-[1024px]:!block"
                        />
                      )}
                      {heroDark && (
                        <Photo
                          photo={heroDark}
                          ratio={4 / 5}
                          mdRatio={16 / 9}
                          sizes="(min-width: 1025px) min(1728px, 100vw), 0px"
                          className={cn("!hidden !aspect-auto size-full", heroMobileDark ? "[:root[data-theme=dark]_&]:min-[1025px]:!block" : "[:root[data-theme=dark]_&]:!block")}
                        />
                      )}
                    </>
                  )
                )}
              </div>
              {heroMobile && <div aria-hidden className="hero-scrim-mobile lg:hidden" />}
              <div aria-hidden className="hero-scrim max-lg:hidden" />

              <div className={cn("page grid-page lg:h-full", heroMobile && "absolute inset-x-0 bottom-0 lg:static lg:inset-auto")}>
                <div className={cn("col-span-full flex flex-col justify-center pt-10 pb-12 md:pt-12 md:pb-14 lg:col-span-7 lg:pt-10 lg:pb-28", heroMobile && "max-lg:pb-8")}>
                  {/* On a phone's portrait cut the eyebrow would sit over the riders;
                      it moves under the actions instead, where the scrim is darkest. */}
                  <p className={cn("t-eyebrow !text-white/75", club.logo === "wordmark" && "ml-0.5", heroMobile && "max-lg:order-last max-lg:mt-6")}>
                    {club.name} · siden {club.founded}
                  </p>
                  <h1 className={cn("t-display text-white max-lg:text-[1.9rem] lg:mt-3 lg:!text-[2.75rem] xl:!text-[3.25rem]", !heroMobile && "mt-3")}>
                    {club.identity.headline} <span className="text-white/85">{club.identity.headlineMuted}</span>
                  </h1>
                  <p className={cn("mt-5 max-w-[46ch] t-body-lg text-white/82", heroMobile && "max-lg:hidden")}>{club.identity.intro}</p>
                  {/* One low-commitment action — look at what the club does, the way
                      ODP says "scout the routes" rather than "join" — and one door
                      for the other audience, which the main menu also carries. */}
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7">
                    <ButtonLink
                      href="#finn-gruppen"
                      size="lg"
                      brand
                      className="!bg-club-surface !text-on-club hover:!bg-[var(--club-primary-hover)] max-sm:h-[3.25rem] max-sm:w-full max-sm:text-[16px]"
                      arrow
                    >
                      Finn gruppen din
                    </ButtonLink>
                    {hasYouth && (
                      <Link
                        href="/barn-og-ungdom"
                        className="inline-flex items-center t-small font-medium text-white hover:text-white/80 max-sm:h-[3.25rem] max-sm:w-full max-sm:justify-center max-sm:rounded-[var(--radius-button)] max-sm:text-[16px] max-sm:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.45)]"
                      >
                        Til barn og ungdom
                        <HoverArrow />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <FactStrip facts={heroFacts} overlay />
          </div>
        </div>
      </section>

      {/* The sign-ups placed on the front page in admin (Påmeldinger). */}
      <SignupBands signups={signupsOnFront(db, today)} full={db.signups.filter((s) => isFull(db, s)).map((s) => s.id)} />

      {/* 1b ── Partners ──────────────────────────────────────────────────
          Straight under the hero's numbers: the first thing after the club
          says who it is, is who stands behind it. The footer repeats them. */}
      <Section tone={tone("partnere")}>
        <div className="page">
          <Sponsors sponsors={club.sponsors} />
        </div>
      </Section>

      {/* 1c ── Members' own words ─────────────────────────────────────────
          Right under the partners: who stands behind the club, then what it
          is like to be in it, before the finder asks anything. */}
      {testimonials.length > 0 && (
        <Section labelledBy="medlemmer-tittel" tone={tone("medlemmer")} rule="top" className="py-16 lg:py-24">
          <div className="page">
            <QuoteStage
              items={testimonials}
              heading={
                <>
                  <p className="t-eyebrow">Fra medlemmene</p>
                  <h2 id="medlemmer-tittel" className="mt-3 t-h1">
                    Derfor er de med i {club.shortName}.
                  </h2>
                </>
              }
            />
          </div>
        </Section>
      )}

      {/* 2 ── Three questions ───────────────────────────────────────────────
          The finder used to ride on the hero, where it asked "how old are
          you?" before the page had given anyone a reason to answer — and it
          covered the photograph doing it. It sits here instead, under the
          statement and the club's numbers: whoever is still reading has the
          reason, and the question is now worth their time. ODP puts its own
          levels below the fold for the same reason. */}
      <Section
        id="finn-gruppen"
        labelledBy="finn-gruppen-tittel"
        tone={tone("finn-gruppen")}
        rule="top"
        className="scroll-mt-[var(--header-h)] py-20 max-lg:scroll-mt-[calc(var(--header-h)-2.5rem)] lg:py-28"
      >
        <div className="page grid-page items-center gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <p className="t-eyebrow">Ny i klubben?</p>
            <h2 id="finn-gruppen-tittel" className="mt-3 t-h1">
              Tre spørsmål, <span className="text-ink-3">så vet du hvor du passer inn.</span>
            </h2>
            <p className="mt-6 max-w-[42ch] t-body text-ink-2 max-lg:hidden">
              <GlossaryText
                text={
                  singleSport
                    ? "Alder, disiplin og hvor mye du har syklet. Du trenger ikke kunne klubbens ord for noe. Vi viser hvilken gruppe som passer, når den trener og hva du bør vite før første gang."
                    : "Alder, idrett og hvor mye du har trent. Du trenger ikke vite hva du leter etter. Vi viser hvilken gruppe som passer, når den trener og hva du bør vite før første gang."
                }
              />
            </p>
            <div className="max-lg:hidden">
              <TextLink href="#finn-aktivitet" className="mt-6 t-small">
                Eller bla gjennom alle {groups.length} gruppene
              </TextLink>
            </div>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <GroupFinder {...finderProps} />
            {/* On a phone the way round the finder stands under it, as a button. */}
            <Link
              href="#finn-aktivitet"
              className="mt-6 inline-flex items-center justify-center gap-1.5 font-medium text-club hover:text-club-hover max-sm:h-[3.25rem] max-sm:w-full max-sm:rounded-[var(--radius-button)] max-sm:text-[16px] max-sm:shadow-[inset_0_0_0_1px_var(--border-strong)] sm:t-small lg:hidden"
            >
              Eller bla gjennom alle {groups.length} gruppene
              <ChevronRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </Section>

      {/* 3 ── Every group ─────────────────────────────────────────────────── */}
      <Section id="finn-aktivitet" labelledBy="finn-aktivitet-tittel" tone={tone("finn-aktivitet")} rule="top" className="scroll-mt-[var(--header-h)] py-20 lg:py-28">
        <div className="page">
          <div className="grid-page gap-y-6">
            <div className="col-span-4 md:col-span-8 lg:col-span-9">
              <p className="t-eyebrow">Finn din aktivitet</p>
              <h2 id="finn-aktivitet-tittel" className="mt-3 t-h1">
                {groups.length} lag og grupper.{" "}
                <span className="text-ink-3">Velg {singleSport ? "disiplin" : "idrett"}, så ser du hvilke grupper som finnes og når de trener.</span>
              </h2>
            </div>
            <p className="col-span-4 self-end t-small text-ink-2 md:col-span-8 lg:col-span-3 lg:col-start-10">
              {tryFirst && `${tryFirst} `}Hver gruppe har en egen side med det du bør vite før første trening.{" "}
              <Link href="/bli-med" className="inline-flex items-center font-medium text-club hover:text-club-hover">
                Om medlemskap
                <HoverArrow />
              </Link>
            </p>
          </div>
          {/* One large picture per discipline (per sport in a club with several), the
              same entries as the «Grupper» menu (navSports): most visitors come for
              their own discipline, so it is one tap from the front page to its page,
              where all its groups stand in a grid with a filter by age. */}
          <ul aria-label={singleSport ? "Disipliner" : "Idretter"} className="mt-10 grid gap-[var(--grid-gap)] sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {navSports(db, org, singleSport).map((entry) => (
              <li key={entry.id}>
                <GroupCard
                  item={{
                    id: entry.id,
                    name: entry.name,
                    href: entry.href,
                    eyebrow: [groupCount(org, entry.id, org.groups(entry.id).length), entry.ages].filter(Boolean).join(" · "),
                    photo: heroPhotoFor(db, org, entry.id),
                  }}
                  ratio={3 / 2}
                  mdRatio={4 / 3}
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  lagoonClass="aspect-[3/2] md:aspect-[4/3]"
                  compact
                />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 3b ── Entering a ride: a short pointer to «Slik blir du med på ritt» on the rides page, with its race-number picture. */}
      {db.races.length > 0 && (
        <Section id="ritt" labelledBy="ritt-tittel" tone={tone("ritt")} rule="top" className="py-14 lg:py-20">
          <div className="page grid-page items-center gap-y-8">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <p className="t-eyebrow">Sykkelritt</p>
              <h2 id="ritt-tittel" className="mt-3 t-h2">
                Bli med på sykkelritt! <span className="text-ink-3">Vi kjører sammen gjennom hele sesongen.</span>
              </h2>
              <p className="mt-4 max-w-[52ch] t-body text-ink-2">Se hvilke ritt klubben kjører, og hvordan du blir med.</p>
              <ButtonLink href="/sykkelritt#lisens" size="lg" variant="secondary" arrow className="mt-6 max-sm:w-full">
                Les mer
              </ButtonLink>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-4 lg:col-start-9">
              <RideEntry className="mx-auto w-full max-w-[19rem]" />
            </div>
          </div>
        </Section>
      )}

      {/* 4 ── The club year ───────────────────────────────────────────────
          After the groups: once someone knows where they might fit, the
          year shows what being in the club looks like around it. */}
      {showYear && club.identity.year && (
        <Section id="klubbaret" labelledBy="klubbaret-tittel" tone={tone("klubbaret")} rule="top" className="scroll-mt-[var(--header-h)] py-20 lg:py-28">
          <div className="page">
            <div className="grid-page gap-y-6">
              <div className="col-span-4 md:col-span-8 lg:col-span-8">
                <p className="t-eyebrow">Klubbåret</p>
                <h2 id="klubbaret-tittel" className="mt-3 t-h1">
                  {/* The second sentence on a line of its own, so a short first
                      one never leaves «Å» hanging at the end of its line. */}
                  {club.identity.year.headline} <span className="block text-ink-3">{club.identity.year.headlineMuted}</span>
                </h2>
              </div>
              <p className="col-span-4 self-end t-small text-ink-2 md:col-span-8 lg:col-span-4">{club.identity.year.note}</p>
            </div>
            <div className="mt-10 lg:mt-14">
              <ClubYearView year={year} categories={singleSport ? explorer[0].branches.map((b) => b.name) : explorer.map((s) => s.name)} />
            </div>
          </div>
        </Section>
      )}

      {/* 6 ── Editorial story ───────────────────────────────────────────── */}
      {lead?.photo && (
        <Section guides="edges" tone={tone("sak")} rule="both" labelledBy="sak-tittel" className="overflow-hidden">
          <div className="page">
            <div className="grid-page items-center gap-y-8 pt-16 lg:py-0">
              <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:py-24 lg:pr-[var(--grid-gap)]">
                <p className="t-eyebrow">Fra klubben</p>
                <Link href={lead.kickerHref} className="mt-5 inline-flex rounded-sm t-small font-medium text-ink-2 hover:text-ink">
                  {lead.kicker}
                </Link>
                <h2 id="sak-tittel" className="mt-1.5 t-h1">
                  <Link href={lead.href} className="decoration-club/30 decoration-2 underline-offset-[6px] hover:underline">
                    {lead.title}
                  </Link>
                </h2>
                {lead.lead && <p className="mt-5 max-w-[46ch] t-body-lg text-ink-2">{lead.lead}</p>}
                <p className="mt-5 t-small text-ink-3">
                  {upperFirst(lead.date)} · {lead.author}
                </p>
                <ButtonLink href={lead.href} variant="secondary" arrow className="mt-8">
                  Les saken
                </ButtonLink>
              </div>
              <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
                <div className="edge-media">
                  <Photo photo={lead.photo} ratio={4 / 3} sizes="(min-width: 1024px) 60vw, 100vw" className="lg:aspect-auto lg:h-[42rem]" />
                </div>
              </div>
            </div>
          </div>
        </Section>
      )}

      {/* 7 ── More stories ──────────────────────────────────────────────── */}
      <Section labelledBy="nyheter-tittel" tone={tone("nyheter")} rule="top" className="py-20 lg:py-28">
        <div className="page">
          <SectionHeader
            id="nyheter-tittel"
            eyebrow="Nyheter"
            title="Fra lag og grupper."
            titleMuted={`${club.identity.newsKinds ?? DEFAULT_NEWS_KINDS}.`}
            href="/nyheter"
            linkLabel="Alle nyheter"
          />
          <div className="mt-10 grid-page gap-y-10 lg:mt-14">
            {photoStories.map((s) => (
              <StoryCard key={s.id} story={s} ratio={4 / 5} className="col-span-4 md:col-span-4 lg:col-span-3" sizes="(min-width: 1024px) 300px, 50vw" />
            ))}
            <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
              <div className="border-t border-line">
                {listStories.map((s) => (
                  <StoryCard key={s.id} story={s} variant="row" headingLevel={3} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 7b ── The club kit ─────────────────────────────────────────────
          Fixed, not news: how a member gets the kit, which BOC sells in
          periodic drops announced in Spond, and the partner benefits that
          go with membership. Shown for clubs that have written `kit`. */}
      {club.kit && (
        <Section labelledBy="drakt-tittel" tone={tone("drakt")} rule="top" className="py-20 lg:py-28">
          <div className="page grid-page items-center gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <p className="t-eyebrow">Klubbdrakt</p>
              <h2 id="drakt-tittel" className="mt-3 t-h1">
                {club.kit.headline} {club.kit.headlineMuted && <span className="text-ink-3">{club.kit.headlineMuted}</span>}
              </h2>
              <div className="mt-6 max-w-[52ch] space-y-3 t-body text-ink-2">
                {club.kit.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {club.kit.links.map((l) => (
                  <TextLink key={l.href} href={l.href} className="t-small">
                    {l.label}
                  </TextLink>
                ))}
              </div>
            </div>
            {club.kit.jerseys ? (
              <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
                <JerseyShowcase jerseys={club.kit.jerseys} />
              </div>
            ) : (
              kitPhoto && (
                <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
                  <Photo photo={kitPhoto} ratio={11 / 4} sizes="(min-width: 1024px) 640px, 100vw" className="rounded-lg md:rounded-xl" />
                </div>
              )
            )}
          </div>
        </Section>
      )}

      {/* 8 ── The club ──────────────────────────────────────────────────── */}
      <Section tone={tone("om")} rule="top" labelledBy="om-tittel" className="py-20 lg:py-28">
        <div className="page">
          <div className="grid-page gap-y-4">
            <p className="col-span-4 t-eyebrow md:col-span-8 lg:col-span-3 lg:pt-2">Om klubben</p>
            <h2 id="om-tittel" className="col-span-4 t-h2 md:col-span-8 lg:col-span-9">
              {club.identity.aboutHeadline} <span className="text-ink-3">{club.identity.aboutMuted}</span>
            </h2>
          </div>
          <div className="mt-14 grid-page gap-y-10 lg:mt-20">
            <div className="col-span-4 border-t border-guide pt-5 lg:col-span-3">
              <h3 className="t-label font-semibold">Medlemskap</h3>
              <dl className="mt-3 space-y-1.5 t-small">
                {club.membership.rates.map((r) => (
                  <div key={r.label} className="flex justify-between gap-4">
                    <dt className="text-ink-2">{r.label}</dt>
                    <dd className="tnum text-ink">{r.amount} kr</dd>
                  </div>
                ))}
              </dl>
              <TextLink href="/bli-med" className="mt-4 t-small">
                Bli medlem og se vilkår
              </TextLink>
              {hasContributePage(club) && (
                <TextLink href={CONTRIBUTE_HREF} className="mt-2 t-small">
                  Sånn kan du bidra
                </TextLink>
              )}
            </div>
            <div className="col-span-4 border-t border-guide pt-5 lg:col-span-3">
              <h3 className="t-label font-semibold">Arenaer</h3>
              <ul className="mt-3 space-y-1.5 t-small">
                {venues.map((v) => (
                  <li key={v.id} className="flex justify-between gap-4">
                    {v.pageHref ? (
                      <Link href={v.pageHref} className="link text-ink">
                        {v.name.replace(" kunstgress", "")}
                      </Link>
                    ) : (
                      <span className="text-ink">{v.name.replace(" kunstgress", "")}</span>
                    )}
                    <span className="text-ink-3">{v.area}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-4 border-t border-guide pt-5 lg:col-span-3">
              <h3 className="t-label font-semibold">Kontakt</h3>
              <address className="mt-3 space-y-3 t-small not-italic text-ink-2">
                <p>
                  {club.address.street}
                  <br />
                  {club.address.postalCode} {club.address.city}
                </p>
                <p>
                  <a href={`mailto:${club.email}`} className="link text-ink">
                    {club.email}
                  </a>
                  <br />
                  <a href={`tel:${club.phone.replace(/\s/g, "")}`} className="link tnum text-ink">
                    {club.phone}
                  </a>
                </p>
              </address>
            </div>
            <div className="col-span-4 border-t border-guide pt-5 lg:col-span-3">
              <h3 className="t-label font-semibold">Administrasjon</h3>
              <ul className="mt-3 space-y-3 t-small">
                {admin.map((c) => (
                  <li key={c.person.id}>
                    <span className="block text-ink">{fullName(c.person)}</span>
                    <span className="block text-ink-3">{membershipTitle(c.membership.role, c.membership.title)}</span>
                  </li>
                ))}
              </ul>
              <TextLink href="/om-klubben" className="mt-4 t-small">
                Mer om klubben
              </TextLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
