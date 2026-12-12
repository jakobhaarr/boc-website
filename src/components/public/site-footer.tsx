import Link from "next/link";
import { honoraryMembers } from "@/lib/honorary-members";
import { Guides } from "@/components/ui/guides";
import { CONTRIBUTE_HREF, hasContributePage } from "@/lib/contribute";
import type { Club } from "@/lib/types";
import { CookieChoiceButton } from "./analytics-consent";
import { ClubCrest } from "./crest";
import { Sponsors } from "./sponsors";

const SIKKER_PA_SYKKEL = "https://sikkerpasykkel.no";

/** Dark footer on the club's secondary colour; columns sit in the guide cells. */
export function SiteFooter({
  club,
  sports,
  sportsLabel = "Idretter",
  hasYouth,
  analytics,
  hasHonorary,
}: {
  club: Club;
  sports: { name: string; href: string }[];
  sportsLabel?: string;
  /** The barn-og-ungdom page only exists for clubs that run groups for children. */
  hasYouth?: boolean;
  /** The site measures with Google Analytics (with consent): the footer then lets visitors change their choice. */
  analytics?: boolean;
  /** There are honorary members to list (lib/honorary-members.ts), so the footer links to /aeresmedlemmer. */
  hasHonorary?: boolean;
}) {
  const heading = "t-meta text-white/45";
  const link = "text-white/80 transition-colors hover:text-white";
  return (
    <footer className="on-inverse relative isolate bg-club-2 text-on-club-2">
      <Guides variant="edges" className="guides--bands" />
      <div className="page relative pt-16 pb-10 lg:pt-20">
        <div className="grid-page gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-3">
            {/* The mark on top, level with the column headings, and the name under it. */}
            <Link href="/" className="inline-flex flex-col items-start gap-3">
              <ClubCrest letters={club.shortName} logo={club.logo} tone="dark" className={club.logo === "wordmark" ? "h-6 w-auto" : "h-9 w-auto"} />
              <span className="font-display text-[17px] leading-snug font-semibold tracking-[-0.012em]">{club.name}</span>
            </Link>
            <p className="mt-2 max-w-xs t-small text-white/60">Etablert {club.founded}.</p>
          </div>

          <nav aria-label={sportsLabel} className="col-span-2 md:col-span-4 lg:col-span-3">
            <h2 className={heading}>{sportsLabel}</h2>
            <ul className="mt-4 space-y-2.5 t-small">
              {sports.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className={link}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Klubben" className="col-span-2 md:col-span-4 lg:col-span-3">
            <h2 className={heading}>Klubben</h2>
            <ul className="mt-4 space-y-2.5 t-small">
              {[
                ["/aktiviteter", "Aktiviteter"],
                ["/sykkelritt", "Sykkelritt"],
                ["/mallorca", "Mallorca"],
                ...(hasYouth ? [["/barn-og-ungdom", "Barn og ungdom"]] : []),
                ["/nyheter", "Nyheter"],
                ["/bli-med", "Bli medlem"],
                ["/om-klubben", "Om klubben"],
                // From Club.contribute, which follows the code like the information pages, so a stored club copy cannot hide it.
                ...(hasContributePage(club) ? [[CONTRIBUTE_HREF, "Sånn kan du bidra"]] : []),
                ...(club.footerLinks ?? []).map((l) => [l.href, l.label]),
                // Set here, not in the club's data: a club saved from admin carries its own copy of footerLinks, which would hide a link added to the seed later.
                ...(club.id === "boc" && !(club.footerLinks ?? []).some((l) => l.href === "/presentasjoner") ? [["/presentasjoner", "Presentasjoner"]] : []),
                ...(hasHonorary ? [["/aeresmedlemmer", "Æresmedlemmer"]] : []),
                // A volunteer initiative by a former member, not a club page: it opens in a new tab.
                ...(club.id === "boc" ? [[SIKKER_PA_SYKKEL, "Sikker på sykkel"]] : []),
                ...(club.pages ?? []).map((p) => [`/klubben/${p.slug}`, p.navLabel]),
              ].map(([href, label]) => (
                <li key={href}>
                  {href.startsWith("http") ? (
                    <a href={href} target="_blank" rel="noreferrer noopener" className={link}>
                      {label}
                    </a>
                  ) : (
                    <Link href={href} className={link}>
                      {label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-4 md:col-span-8 lg:col-span-3">
            <h2 className={heading}>Kontakt</h2>
            <address className="mt-4 space-y-3 t-small not-italic text-white/80">
              <p>
                {club.address.street}
                <br />
                {club.address.postalCode} {club.address.city}
              </p>
              <p>
                <a href={`mailto:${club.email}`} className={link}>
                  {club.email}
                </a>
                <br />
                <a href={`tel:${club.phone.replace(/\s/g, "")}`} className={`${link} tnum`}>
                  {club.phone}
                </a>
              </p>
            </address>
          </div>
        </div>

        <Sponsors sponsors={club.sponsors} tone="inverse" className="mt-14 border-t border-white/10" />

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 t-small text-white/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {club.name}
            <span className="hidden md:inline"> · </span>
            <span className="block whitespace-nowrap md:inline">
              Org.nr. <span className="tnum">{club.orgNumber}</span>
            </span>
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/personvern" className="hover:text-white">
              Personvern
            </Link>
            {analytics && <CookieChoiceButton className="hover:text-white" />}
            <Link href="/logg-inn" className="hover:text-white">
              Logg inn for lag og trenere
            </Link>
          </p>
        </div>
        <p className="mt-4 t-meta text-white/40">Utviklet av Jølstad Multimedia</p>
      </div>
    </footer>
  );
}
