import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { saveRole } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Role" };

export default async function RolePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requireDesk();
  const { id } = await params;
  const query = await searchParams;
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const selected = new Set(role.permissions.map((row) => row.permissionId));
  return (
    <>
      <PageIntro kicker="Role" title={role.name} lede={role.description} />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      {actor.role === "ADMIN" ? (
        <form className="fields" action={saveRole}>
          <input type="hidden" name="id" value={role.id} />
          <label>
            Description
            <textarea name="description" defaultValue={role.description} required minLength={8} />
          </label>
          <fieldset>
            <legend>Permissions</legend>
            {permissions.map((permission) => (
              <label key={permission.id} className="check">
                <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={selected.has(permission.id)} />
                <span>
                  <strong>{permission.name}</strong> — {permission.description}
                </span>
              </label>
            ))}
          </fieldset>
          <button className="btn" type="submit">
            Save role
          </button>
        </form>
      ) : (
        <p className="note-bad" role="status">
          Staff cannot edit roles. The save action also rejects a staff session.
        </p>
      )}
    </>
  );
}
