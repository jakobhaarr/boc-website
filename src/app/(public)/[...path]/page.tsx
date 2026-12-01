import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { GroupPage } from "@/components/public/node/group-page";
import { SectionPage } from "@/components/public/node/section-page";
import { SportPage } from "@/components/public/node/sport-page";
import { loadSite, type Site } from "@/lib/data/queries";
import { can } from "@/lib/access";
import { withDraft } from "@/lib/group-draft";
import { createOrg } from "@/lib/org";
import { signedIn } from "@/lib/session";
import { nameInContext } from "@/lib/group-names";

type Props = { params: Promise<{ path: string[] }>; searchParams: Promise<{ utkast?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path } = await params;
  const { org } = await loadSite();
  const node = org.resolve(path);
  if (!node) return {};
  const sport = org.sportOf(node.id);
  return {
    /* «J16 · Fotball» in a club with several sports; in a club with one, the discipline
       instead of the sport, so a tab or a search result says «BMX · Gruppe 1», not «Gruppe 1 · Sykkel». */
    title: org.sports().length === 1 ? nameInContext(org, node.id) : sport && sport.id !== node.id ? `${node.name} · ${sport.name}` : node.name,
    description: node.summary,
  };
}

/**
 * Every node in the organisation has a page at its hierarchical path,
 * e.g. /fotball/jenter/j16/j16-2. The template follows the node's position:
 * sports get a landing page, leaves a group page, everything between an
 * overview — so skipped levels need no special handling.
 */
export default async function NodePage({ params, searchParams }: Props) {
  const { path } = await params;
  const { utkast } = await searchParams;
  const published = await loadSite();
  const found = published.org.resolve(path);
  if (!found) notFound();
  // A level with a single group under it forwards to the group (Org.soleGroup).
  const sole = published.org.soleGroup(found.id);
  if (sole) redirect(published.org.href(sole.id) + (utkast ? "?utkast=1" : ""));
  const preview = utkast ? await draftPreview(published, found.id) : null;
  const site = preview ?? published;
  const node = site.org.get(found.id)!;
  const page =
    node.kind === "sport" ? <SportPage node={node} site={site} /> : site.org.isLeaf(node.id) ? <GroupPage node={node} site={site} /> : <SectionPage node={node} site={site} />;
  if (!preview) return page;
  return (
    <>
      <DraftBanner editHref={`/admin/grupper/${node.id}`} />
      {page}
    </>
  );
}

/**
 * The page with the group's unpublished draft laid over it (OrgNode.draft), for
 * someone who may edit the group. Anyone else, or a group without a draft,
 * sees the published page.
 */
async function draftPreview(site: Site, nodeId: string): Promise<Site | null> {
  const who = await signedIn(site.db);
  if (!who || !can(who.user, site.org, nodeId, "edit_group")) return null;
  const db = withDraft(site.db, nodeId);
  return db ? { ...site, db, org: createOrg(db.nodes) } : null;
}

function DraftBanner({ editHref }: { editHref: string }) {
  return (
    <div role="status" className="border-b border-line bg-warning-surface">
      <div className="page flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <p className="t-small text-ink">
          <span className="font-semibold">Forhåndsvisning av utkast.</span> Bare du som kan redigere gruppen ser dette. Siden er ikke endret ennå.
        </p>
        <a href={editHref} className="t-small font-medium text-ink underline underline-offset-2 hover:text-ink-2">
          Tilbake til redigering
        </a>
      </div>
    </div>
  );
}
