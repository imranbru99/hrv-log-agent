import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Messages" };

export default async function ContactsPage() {
  await requirePermission("messages.read");
  const rows = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <>
      <PageIntro kicker="Messages" title="Stored contact form notes." lede="These are not emailed." />
      <div className="stack">
        {rows.map((row) => (
          <article key={row.id} className="card">
            <p className="kicker">{formatWhen(row.createdAt)} · {row.email}</p>
            <h2>
              <Link href={`/admin/contacts/${row.id}`}>{row.subject}</Link>
            </h2>
            <p>{row.name}</p>
          </article>
        ))}
        {rows.length === 0 ? <p className="muted">No messages yet.</p> : null}
      </div>
    </>
  );
}
