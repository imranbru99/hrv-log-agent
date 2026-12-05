import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { BaselineForm } from "@/components/forms";
import { activePeople } from "@/lib/access";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { formatMs } from "@/lib/gap";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Baselines" };

export default async function BaselinesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requirePermission("readings.read.all");
  const query = await searchParams;
  const [rows, people] = await Promise.all([
    prisma.baseline.findMany({ include: { user: true }, orderBy: { updatedAt: "desc" } }),
    activePeople(),
  ]);
  const canWrite = actor.permissions.includes("readings.write.all") || actor.role === "ADMIN";
  return (
    <>
      <PageIntro kicker="Baselines" title="The reference number on each log." />
      <Flash saved={one(query.saved)} />
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Person</th>
              <th>Milliseconds</th>
              <th>Note</th>
              <th>Readings</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.user.name}</td>
                <td className="mono">{formatMs(row.milliseconds)}</td>
                <td>{row.note || "—"}</td>
                <td>
                  <Link href={`/admin/readings?`}>Open readings</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {canWrite ? (
        <>
          <h2>Set or replace a baseline</h2>
          <BaselineForm people={people} ownerId={actor.id} returnBase="admin" />
        </>
      ) : null}
    </>
  );
}
