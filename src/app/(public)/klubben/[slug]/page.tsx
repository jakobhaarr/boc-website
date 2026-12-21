import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/public/blocks";
import { NodeHero } from "@/components/public/node/hero";
import { BackerList, SponsorRow } from "@/components/public/sponsors";
import { ProjectTimeline } from "@/components/public/project-timeline";
import { StipendCertificate } from "@/components/public/stipend-certificate";
import { SplitSection } from "@/components/public/node/shared";
import { ExternalButton } from "@/components/ui/button";
import { Section } from "@/components/ui/guides";
import { StoryAccordion } from "@/components/public/story-accordion";
import { Breadcrumb, EmptyState } from "@/components/ui/primitives";
import { articlesAbout, slugify } from "@/lib/content";
import { loadSite } from "@/lib/data/queries";
import { toStoryView } from "@/lib/views";

type Props = { params: Promise<{ slug: string }> };

async function findPage(slug: string) {
  const { db, org, now } = await loadSite();
  const page = db.club.pages?.find((p) => p.slug === slug);
  // The latest posts about the page's subject (InfoPage.newsAbout), so news published in admin reaches the page.
  const stories = page?.newsAbout
    ? articlesAbout(db, page.newsAbout.words)
        .slice(0, 5)
        .map((a) => toStoryView(a, db, org, now))
    : [];
  return { club: db.club, photos: db.photos, page, stories };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await findPage((await params).slug);
  return page ? { title: page.title, description: page.lead } : {};
}

/**
 * One of the club's information pages (Club.pages): the police certificate
 * guide, the sports grant. The club's own words, a lead and an action at the
 * top, then one section per part, set like the group pages.
 */
export default async function InfoPageRoute({ params }: Props) {
  const { club, photos, page, stories } = await findPage((await params).slug);
  if (!page) notFound();

  // The latest news about the page's subject: at the top with newsFirst, else after the sections.
  const news = page.newsAbout && (
    <SplitSection id="nyheter" eyebrow="Nyheter" title={page.newsAbout.title} link={{ href: "/nyheter", label: "Alle nyheter" }}>
      {stories.length ? <StoryAccordion stories={stories} /> : <EmptyState>Ingen nyheter om dette ennå.</EmptyState>}
    </SplitSection>
  );

  const breadcrumb = [{ label: club.name, href: "/" }, { label: "Om klubben", href: "/om-klubben" }, { label: page.navLabel }];
  const heroPhoto = page.hero && photos.find((p) => p.id === page.hero?.photoId);
  // Every backer named in the page's sections (InfoSection.backers), once each: the logos under the hero, like the club's partners under the front page's hero.
  const backers = [...new Map(page.sections.flatMap((s) => s.backers ?? []).flatMap((g) => g.items.map((i) => [i.sponsor.name, i.sponsor] as const))).values()];

  return (
    <>
      {page.hero && heroPhoto ? (
        <>
          <NodeHero
            breadcrumb={breadcrumb}
            eyebrow={page.eyebrow}
            title={page.title}
            description={page.lead}
            photo={heroPhoto}
            primaryHref={page.hero.primary?.href}
            primaryLabel={page.hero.primary?.label}
            joinHref={page.hero.secondary?.href}
            joinLabel={page.hero.secondary?.label}
            facts={[]}
            tall
            photoCredit={page.hero.credit}
          />
          {backers.length > 0 && (
            <Section>
              <div className="page py-8 lg:py-10">
                <h2 className="t-small font-medium text-ink">Med støtte fra</h2>
                <SponsorRow sponsors={backers} className="mt-4 xl:justify-between xl:gap-x-4 xl:pr-3" />
              </div>
            </Section>
          )}
        </>
      ) : (
        <Section className="pb-12 lg:pb-16">
          <div className="page pt-6 lg:pt-10">
            <Breadcrumb items={breadcrumb} />
            <div className={page.illustration ? "mt-8 grid items-center gap-x-[var(--grid-gap)] gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)]" : "mt-8"}>
              <div className="max-w-[64ch]">
                {page.logo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={page.logo.src}
                    width={page.logo.width}
                    height={page.logo.height}
                    alt={page.logo.alt}
                    className="mb-6 h-10 w-auto [:root[data-theme=dark]_&]:brightness-0 [:root[data-theme=dark]_&]:invert"
                  />
                )}
                <p className="t-eyebrow">{page.eyebrow}</p>
                <h1 className="mt-3 t-h1">{page.title}</h1>
                <p className="mt-5 t-body-lg text-ink-2">{page.lead}</p>
                {page.action && (
                  <ExternalButton href={page.action.href} size="lg" brand arrow className="mt-8">
                    {page.action.label}
                  </ExternalButton>
                )}
              </div>
              {page.illustration?.kind === "stipend" && <StipendCertificate club={club.shortName} amount={page.illustration.amount} />}
            </div>
          </div>
        </Section>
      )}
      {page.newsFirst && news}
      {page.sections.map((s) => (
        <SplitSection key={s.title} id={s.id ?? slugify(s.title)} eyebrow={s.eyebrow} title={s.title}>
          {s.backers && <BackerList groups={s.backers} className="mb-8" />}
          <Blocks blocks={s.blocks} photos={photos} />
          {s.timeline && <ProjectTimeline items={s.timeline} />}
          {s.sponsors && <SponsorRow sponsors={s.sponsors} className="mt-6" />}
        </SplitSection>
      ))}
      {!page.newsFirst && news}
      {page.aside && (
        <Section labelledBy="aside-tittel" tone="sunken" rule="top" className="py-16 lg:py-20">
          <div className="page grid-page gap-y-6">
            <div className="col-span-4 md:col-span-8 lg:col-span-3">
              <p className="t-eyebrow">{page.aside.eyebrow}</p>
              <h2 id="aside-tittel" className="mt-3 t-h2">
                {page.aside.title}
              </h2>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-5">
              <div className="max-w-[64ch] space-y-4 t-body text-ink-2">
                {page.aside.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              <ExternalButton href={page.aside.link.href} variant="secondary" size="lg" arrow className="mt-6">
                {page.aside.link.label}
              </ExternalButton>
            </div>
          </div>
        </Section>
      )}
    </>
  );
}
