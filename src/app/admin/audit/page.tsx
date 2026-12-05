import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Audit" };

export default async function AuditPage() {
  await requirePermission("audit.read");
  const rows = await prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 80,
    include: { actor: true },
  });
  return (
    <>
      <PageIntro kicker="Audit" title="What changed on this install." />
      <div className="stack">
        {rows.map((row) => (
          <article key={row.id} className="card">
            <p className="kicker">
              {formatWhen(row.createdAt)} · {row.actor?.email || "system"} · {row.action}
            </p>
            <p>
              {row.entity}
              {row.entityId ? ` ${row.entityId}` : ""}
            </p>
            <p>{row.detail}</p>
          </article>
        ))}
      </div>
    </>
  );
}
