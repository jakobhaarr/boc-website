import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { ButtonLink, ExternalButton } from "@/components/ui/button";
import { Section } from "@/components/ui/guides";
import { slugify } from "@/lib/content";
import { stepView } from "@/lib/contribute";
import type { Club, ContributeWay } from "@/lib/types";
import { CopyNumber } from "./copy-number";
import { TaeppPhone } from "./taepp-phone";

const external = (href: string) => /^https?:\/\//.test(href);

/**
 * One way to support the club on «Sånn kan du bidra» (ContributeWay): whose scheme it is and what it gives, «Slik gjør
 * du», the conditions and the way in. From lg two columns, the explanation and the action on the left and the steps on
 * the right; below lg one column in reading order, where the action comes after the steps and the note, so nobody leaves
 * for Norsk Tipping or Vipps before seeing the number the club is found by. A way with an illustration (the Vipps app)
 * has it before the steps below lg, and under the action from lg, where the steps stay beside it as the page scrolls
 * (sticky, on screens tall enough to hold them). A way with a panel of its own (Grasrotandelen's, grasrotandelen.tsx,
 * with the club's live figures and the button to its recipient page) has the panel in place of the figures and the
 * action: there the button leads straight to the club, already chosen, so it may come before the steps. Every part but the text is optional, so a
 * later way (a dugnad, a coach wanted) is set from the same fields. Links and copies carry `data-event` for the
 * statistics (click-events.tsx), sent only with the visitor's yes.
 */
export function ContributeSection({
  way,
  club,
  tone,
  panel,
}: {
  way: ContributeWay;
  club: Club;
  tone: "default" | "sunken";
  /** Shown under the text in place of `way.figures` and `way.action`, which it then carries itself. */
  panel?: ReactNode;
}) {
  const figures = panel ? undefined : way.figures;
  const action = panel ? undefined : way.action;
  const headingId = `${way.id}-tittel`;
  const steps = (way.steps ?? []).map((s) => stepView(s, club));
  const pictured = way.illustration === "taepp-for-laget";
  return (
    <Section id={way.id} labelledBy={headingId} tone={tone} rule="top" className="scroll-mt-[var(--header-h)] py-16 lg:py-24">
      <div className={`page grid-page gap-y-10 ${pictured ? "lg:grid-rows-[auto_auto_1fr]" : "lg:grid-rows-[auto_1fr]"}`}>
        <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:row-start-1">
          {way.logo && (
            // The body's own mark (public/logos), to say whose scheme it is. Dark on light; white in the dark theme.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={way.logo.src}
              width={way.logo.width}
              height={way.logo.height}
              alt={way.logo.alt}
              className="mb-6 h-7 w-auto [:root[data-theme=dark]_&]:brightness-0 [:root[data-theme=dark]_&]:invert"
            />
          )}
          <p className="t-eyebrow">{way.eyebrow}</p>
          <h2 id={headingId} className="mt-3 t-h2">
            {way.title}
          </h2>
          <div className="mt-5 max-w-[52ch] space-y-4 t-body-lg text-ink-2">
            {way.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          {figures && figures.length > 0 && (
            <dl className="mt-8 grid max-w-[34rem] gap-x-8 gap-y-5 sm:grid-cols-[repeat(2,minmax(min-content,1fr))]">
              {figures.map((f) => (
                // The values level at the top, whatever length the label under them (justify-end is the top in a reversed column).
                <div key={f.label} className="flex flex-col-reverse justify-end gap-2 border-t border-line pt-4">
                  <dt className="t-small text-ink-3">{f.label}</dt>
                  <dd className="font-display text-[2rem] leading-none font-medium tracking-[-0.02em] whitespace-nowrap tnum text-ink lg:text-[2.25rem]">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {panel && <div className="mt-8">{panel}</div>}
        </div>

        {pictured && (
          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:row-start-3">
            <TaeppPhone club={club} />
          </div>
        )}

        {(steps.length > 0 || way.note || way.links?.length) && (
          <div
            className={`col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7 lg:row-start-1 ${
              pictured ? "lg:row-span-3 [@media(min-height:50rem)]:lg:sticky [@media(min-height:50rem)]:lg:top-[calc(var(--header-h)+2rem)] lg:self-start" : "lg:row-span-2"
            }`}
          >
            {steps.length > 0 && (
              <>
                <h3 className="t-h3">Slik gjør du</h3>
                <ol className="mt-5">
                  {steps.map((s, i) => (
                    <li key={s.text} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-3 border-t border-guide py-4 last:border-b">
                      <span aria-hidden className="font-display text-[1.25rem] leading-[1.35] font-medium tracking-[-0.012em] text-club tnum">
                        {i + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="t-body text-ink">
                          <span className="sr-only">{`Steg ${i + 1}: `}</span>
                          {s.text}
                        </p>
                        {s.number && <CopyNumber {...s.number} way={way.id} className="mt-3" />}
                      </div>
                    </li>
                  ))}
                </ol>
              </>
            )}
            {way.note && <p className="mt-6 max-w-[60ch] border-l-2 border-line-strong pl-4 t-small text-ink-2">{way.note}</p>}
            {way.links && way.links.length > 0 && (
              <ul className="mt-5 flex flex-col gap-y-1 sm:flex-row sm:flex-wrap sm:gap-x-6">
                {way.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      {...(external(l.href) && { target: "_blank", rel: "noreferrer noopener" })}
                      data-event="contribute_click"
                      data-way={way.id}
                      data-target={slugify(l.label)}
                      className="link inline-flex min-h-11 items-center gap-1 t-small font-medium text-ink"
                    >
                      {l.label}
                      {external(l.href) && <ArrowUpRight aria-hidden className="size-3.5" />}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {action && (
          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:row-start-2">
            {external(action.href) ? (
              <ExternalButton href={action.href} size="lg" brand arrow data-event="contribute_click" data-way={way.id} data-target="hovedknapp">
                {action.label}
              </ExternalButton>
            ) : (
              <ButtonLink href={action.href} size="lg" brand arrow>
                {action.label}
              </ButtonLink>
            )}
          </div>
        )}
      </div>
    </Section>
  );
}

/** The small section on Om klubben that leads to «Sånn kan du bidra» (Club.contribute.teaser). */
export function ContributeTeaser({ teaser, href }: { teaser: NonNullable<Club["contribute"]>["teaser"]; href: string }) {
  return (
    <>
      {/* Grasrotandelen used to have a section of its own here; links to it from before land on this one, which leads on. */}
      <div id="grasrotandelen" aria-hidden className="scroll-mt-[var(--header-h)]" />
      <Section id="bidra" labelledBy="bidra-tittel" rule="top" className="scroll-mt-[var(--header-h)] py-16 lg:py-20">
      <div className="page grid-page gap-y-6">
        <div className="col-span-4 md:col-span-8 lg:col-span-3">
          <p className="t-eyebrow">Støtt klubben</p>
          <h2 id="bidra-tittel" className="mt-3 t-h2">
            {teaser.title}
          </h2>
        </div>
        <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-4">
          <p className="max-w-[56ch] t-body-lg text-ink-2">{teaser.text}</p>
          <ButtonLink href={href} variant="secondary" size="lg" arrow className="mt-6">
            {teaser.action}
          </ButtonLink>
        </div>
      </div>
      </Section>
    </>
  );
}
