import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatWhen, one } from "@/lib/format";
import { markNotification } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Notices" };

export default async function NoticesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const rows = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });
  return (
    <>
      <PageIntro
        kicker="Notices"
        title="In-app notes about newly filed share sentences."
        lede="Beat Gap does not email these. Turn them off under Preferences."
      />
      <Flash saved={one(query.saved)} />
      {rows.length === 0 ? <p className="muted">No notices yet.</p> : null}
      <div className="stack">
        {rows.map((row) => (
          <article key={row.id} className="card">
            <p className="kicker">{formatWhen(row.createdAt)} · {row.read ? "Read" : "New"}</p>
            <h2>{row.title}</h2>
            <p>{row.body}</p>
            {row.read ? null : (
              <form action={markNotification}>
                <input type="hidden" name="id" value={row.id} />
                <button className="btn btn-ghost" type="submit">
                  Mark read
                </button>
              </form>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
