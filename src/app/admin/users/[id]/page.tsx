import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deleteUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Person" };

export default async function UserPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await searchParams;
  const [person, roles] = await Promise.all([
    prisma.user.findUnique({ where: { id }, include: { role: true, baseline: true, _count: { select: { readings: true } } } }),
    prisma.role.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!person) notFound();
  const canEdit = actor.role === "ADMIN" || actor.permissions.includes("users.write");
  return (
    <>
      <PageIntro
        kicker={person.role.name}
        title={person.name}
        lede={`${person.email} · ${person._count.readings} readings${person.baseline ? ` · baseline ${person.baseline.milliseconds} ms` : ""}`}
      />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      {canEdit ? <UserForm user={person} roles={roles} /> : <p>You can view this account.</p>}
      {actor.role === "ADMIN" ? (
        <form action={deleteUser} className="fields" style={{ marginTop: "1.5rem" }}>
          <input type="hidden" name="id" value={person.id} />
          <p>Staff cannot delete users. This button is limited to admins, and the action rejects anyone else.</p>
          <label className="check">
            <input type="checkbox" name="confirm" />
            Confirm deletion of this account and its log
          </label>
          <button className="btn btn-ghost" type="submit">
            Delete account
          </button>
        </form>
      ) : (
        <p className="muted">Staff cannot delete users.</p>
      )}
    </>
  );
}
