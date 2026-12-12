import { redirect } from "next/navigation";
import { AdminHeader } from "@/components/admin/bits";
import { DugnadManager, type DugnadRowView } from "@/components/admin/dugnad-manager";
import { loadAdmin } from "@/lib/data/queries";
import { dugnadWhen, isUpcoming } from "@/lib/dugnad";
import { nodeChoices } from "@/lib/org";
import { canEditDugnad, dugnadTargets } from "@/lib/permissions";

export const metadata = { title: "Dugnad" };

/**
 * Dugnad: whoever keeps a group's page up to date puts out what the group needs people for, for one or more of the groups they
 * run (`dugnadTargets`). The site shows a need on its groups' pages and on «Sånn kan du bidra» until its day is over; people sign
 * up in Spond. Each person sees the needs that touch their own groups, and changes those made only for groups they run.
 */
export default async function DugnadPage() {
  const { db, org, user, today } = await loadAdmin();
  // The groups to choose among, «Terreng › Terreng Rekrutt» (`nodeChoices`): neither the club nor, in a club with one sport,
  // the sport, as both are the whole club. A need for everyone is put out for the groups it is for.
  const groups = nodeChoices(org, dugnadTargets(user, org));
  if (!groups.length) redirect("/admin");
  const mine = new Set(groups.map((g) => g.id));
  const rows: DugnadRowView[] = db.dugnads
    .filter((n) => n.nodeIds.some((id) => mine.has(id)) || canEditDugnad(user, org, n))
    .sort((a, b) => a.date.localeCompare(b.date) || (a.start ?? "").localeCompare(b.start ?? ""))
    .map((n) => ({
      id: n.id,
      title: n.title,
      summary: n.summary,
      date: n.date,
      start: n.start ?? "",
      end: n.end ?? "",
      place: n.place ?? "",
      peopleNeeded: n.peopleNeeded ? String(n.peopleNeeded) : "",
      href: n.href,
      nodeIds: n.nodeIds.filter((id) => org.get(id)),
      when: dugnadWhen(n),
      groupLabels: n.nodeIds.flatMap((id) => (org.get(id) ? [org.get(id)!.name] : [])),
      editable: canEditDugnad(user, org, n),
      upcoming: isUpcoming(n, today),
      createdBy: db.users.find((u) => u.id === n.createdByUserId)?.name,
    }));

  return (
    <div className="page pb-16">
      <AdminHeader
        title="Dugnad"
        description="Legg ut det gruppene dine trenger folk til. Dugnaden vises på gruppenes sider og på «Sånn kan du bidra» frem til dagen er over. Påmeldingen skjer i Spond."
      />
      <DugnadManager rows={rows} groups={groups} today={today} />
    </div>
  );
}
