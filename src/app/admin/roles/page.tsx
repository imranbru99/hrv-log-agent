import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Roles" };

export default async function RolesPage() {
  const actor = await requireDesk();
  const roles = await prisma.role.findMany({
    include: { _count: { select: { users: true, permissions: true } } },
    orderBy: { name: "asc" },
  });
  return (
    <>
      <PageIntro
        kicker="Roles"
        title="ADMIN, STAFF, and USER."
        lede={actor.role === "ADMIN" ? "You can edit role permissions." : "Staff can read this list. Staff cannot edit roles."}
      />
      <div className="stack">
        {roles.map((role) => (
          <article key={role.id} className="card">
            <h2>
              <Link href={`/admin/roles/${role.id}`}>{role.name}</Link>
            </h2>
            <p>{role.description}</p>
            <p className="muted">
              {role._count.users} people · {role._count.permissions} permissions
            </p>
          </article>
        ))}
      </div>
    </>
  );
}
