import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminHeader } from "@/components/admin/bits";
import { GroupEditor, type DraftView, type HistoryRow, type SharedSession } from "@/components/admin/group-editor";
import { weeklySessions } from "@/lib/activities";
import { articlePhotoIds, fullName, photoById } from "@/lib/content";
import { loadAdmin } from "@/lib/data/queries";
import { relativeTime } from "@/lib/dates";
import { FIRST_TRAINING_FIELDS, formValuesOf } from "@/lib/group-fields";
import { groupImpact } from "@/lib/deletion";
import { can } from "@/lib/access";
import { isAdminOf, peopleInScope } from "@/lib/permissions";
import { photographerOptions } from "@/lib/photo-meta";
import { paceGuideOf } from "@/lib/rider-fit";
import type { Db, NodeKind } from "@/lib/types";
import { toWeeklyInput, WEEKDAYS } from "@/lib/weekly-edit";

export const metadata = { title: "Rediger gruppe" };

const EDITABLE: NodeKind[] = ["discipline", "ageGroup", "team"];

const FIELD_NAMES: Record<string, string> = {
  summary: "kort beskrivelse",
  description: "om gruppa",
  joinInfo: "slik blir du med",
  firstTraining: "første trening",
  paceGuide: "fart og FTP",
  weekly: "ukeplan",
  name: "navn",
  ageLabel: "aldersbeskrivelse",
  ageRange: "aldersgrenser",
};

export default async function EditGroupPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { db, org, user, now, today } = await loadAdmin();
  const node = org.get(id);
  if (!node || !EDITABLE.includes(node.kind) || !isAdminOf(user, org, node.id)) notFound();

  // What the public page says when the group leaves a fact empty: the nearest level above that has it.
  const above = org.lineage(node.id).slice(0, -1).reverse();
  const inherited = Object.fromEntries(
    FIRST_TRAINING_FIELDS.flatMap((f) => {
      const from = above.find((n) => n.firstTraining?.[f.key]);
      return from ? [[f.key, { value: from.firstTraining![f.key]!, from: from.name }]] : [];
    }),
  );

  const history: HistoryRow[] = db.audit
    .filter((a) => a.action === "editGroup" && a.change?.nodeId === node.id)
    .slice(0, 12)
    .map((a) => ({
      id: a.id,
      who: db.users.find((u) => u.id === a.actorUserId)?.name ?? "Ukjent",
      when: relativeTime(a.at, now),
      summary: a.summary,
      fields: Object.keys(a.change!.fields).map((k) => FIELD_NAMES[k] ?? k),
    }));

  // The group's own weekly sessions, ended ones too, so a period can be extended.
  const weekly = db.series
    .filter((x) => x.nodeId === node.id)
    .sort((a, b) => a.weekday - b.weekday || a.start.localeCompare(b.start))
    .map(toWeeklyInput);
  const shared: SharedSession[] = weeklySessions(db.series, org, node.id, today)
    .filter((x) => x.nodeId !== node.id)
    .map((x) => {
      const from = org.get(x.nodeId);
      const venue = db.venues.find((v) => v.id === x.venueId)?.name;
      return {
        id: x.id,
        text: `${WEEKDAYS[x.weekday - 1]} kl. ${x.start.replace(":", ".")}–${x.end.replace(":", ".")}${venue ? `, ${venue}` : ""}`,
        from: from?.name ?? "",
        editHref: from && can(user, org, from.id, "edit_group") && EDITABLE.includes(from.kind) ? `/admin/grupper/${from.id}` : undefined,
      };
    });
  const draft: DraftView | undefined = node.draft && {
    values: {
      summary: node.draft.summary,
      description: node.draft.description,
      joinInfo: node.draft.joinInfo,
      firstTraining: Object.fromEntries(FIRST_TRAINING_FIELDS.map((f) => [f.key, node.draft!.firstTraining[f.key] ?? ""])) as ReturnType<typeof formValuesOf>["firstTraining"],
    },
    guide: node.draft.paceGuide ?? null,
    weekly: node.draft.weekly,
    savedBy: node.draft.savedByUserId === user.id ? "deg" : (db.users.find((u) => u.id === node.draft!.savedByUserId)?.name ?? "en annen"),
    savedWhen: relativeTime(node.draft.savedAt, now),
  };
  const cover = photoById(db, node.coverPhotoId);

  return (
    <div className="page pb-8">
      <div className="pt-4 md:pt-6">
        <Link href="/admin/grupper" className="inline-flex items-center gap-1.5 t-small font-medium text-ink-2 hover:text-ink">
          <ArrowLeft aria-hidden className="size-4" />
          Grupper
        </Link>
      </div>
      <AdminHeader
        eyebrow={
          org
            .trail(node.id)
            .slice(0, -1)
            .map((n) => n.name)
            .join(" · ") || undefined
        }
        title={node.name}
        className="!pt-3 md:!pt-4"
      />
      <GroupEditor
        key={node.id}
        group={{ id: node.id, name: node.name, href: org.href(node.id) }}
        values={formValuesOf(node)}
        inherited={inherited}
        guide={paceGuideOf(node) ?? null}
        history={history}
        photo={photoById(db, node.coverPhotoId) ? { src: photoById(db, node.coverPhotoId)!.src, alt: photoById(db, node.coverPhotoId)!.alt } : undefined}
        photographers={photographerOptions(db, org, user.id, node.id, today, { scope: peopleInScope(user, org, db) })}
        clubName={db.club.shortName}
        members={peopleInScope(user, org, db)
          .filter((p) => p.privacy.status === "visible")
          .map((p) => ({ id: p.id, name: fullName(p), consent: p.privacy.photoConsent, other: !p.memberships.some((m) => org.subtree(node.id).has(m.nodeId)) }))
          .sort((a, b) => Number(a.other) - Number(b.other) || a.name.localeCompare(b.name, "nb"))}
        leaders={
          can(user, org, node.id, "members")
            ? db.people
                .filter((p) => p.privacy.status !== "anonymised" && p.memberships.some((m) => m.nodeId === node.id && m.role === "teamManager"))
                .map((p) => ({ id: p.id, name: fullName(p) }))
            : undefined
        }
        leaderChoices={
          can(user, org, node.id, "members")
            ? peopleInScope(user, org, db)
                .filter((p) => p.privacy.status !== "anonymised")
                .map((p) => ({ id: p.id, name: fullName(p) }))
                .sort((a, b) => a.name.localeCompare(b.name, "nb"))
            : undefined
        }
        crop={cover && { photo: cover, uses: otherUses(db, cover.id, node.id) }}
        weekly={weekly}
        shared={shared}
        venues={db.venues.map((v) => ({ id: v.id, name: v.name })).sort((a, b) => a.name.localeCompare(b.name, "nb"))}
        today={today}
        draft={draft}
        structure={
          node.parentId && isAdminOf(user, org, node.parentId)
            ? {
                name: node.name,
                ageLabel: node.ageLabel ?? "",
                ageFrom: node.ageRange ? String(node.ageRange[0]) : "",
                ageTo: node.ageRange ? String(node.ageRange[1]) : "",
                impact: groupImpact(db, org, node.id),
              }
            : undefined
        }
      />
    </div>
  );
}

/** Other places on the site that show the picture, which a new crop changes too. */
function otherUses(db: Db, photoId: string, nodeId: string): number {
  const club = [db.club.heroPhotoId, db.club.joinPhotoId, db.club.joinPagePhotoId, db.club.youthPhotoId].filter((id) => id === photoId).length;
  return (
    club +
    db.nodes.filter((n) => n.id !== nodeId && n.coverPhotoId === photoId).length +
    db.venues.filter((v) => v.photoId === photoId).length +
    db.people.filter((p) => p.portraitPhotoId === photoId || p.quotePhotoId === photoId).length +
    db.routes.filter((r) => r.photoIds.includes(photoId)).length +
    db.articles.filter((a) => articlePhotoIds(a).includes(photoId)).length
  );
}
