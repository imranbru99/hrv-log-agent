import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All notices" };

export default async function AdminNoticesPage() {
  await requirePermission("notifications.read");
  const rows = await prisma.notification.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
    take: 80,
  });
  return (
    <>
      <PageIntro kicker="Notices" title="Share-sentence notes across accounts." />
      <div className="stack">
        {rows.map((row) => (
          <article key={row.id} className="card">
            <p className="kicker">
              {formatWhen(row.createdAt)} · {row.user.email} · {row.read ? "Read" : "New"}
            </p>
            <h2>{row.title}</h2>
            <p>{row.body}</p>
          </article>
        ))}
        {rows.length === 0 ? <p className="muted">No notices yet.</p> : null}
      </div>
    </>
  );
}
