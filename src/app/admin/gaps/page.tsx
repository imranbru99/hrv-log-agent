import Link from "next/link";
import { OutcomePill, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDay, one } from "@/lib/format";
import { formatGap } from "@/lib/gap";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Gaps" };

export default async function AdminGapsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("readings.read.all");
  const outcome = one((await searchParams).outcome);
  const where =
    outcome === "share" ? { shareSuggested: true } : outcome === "within" ? { shareSuggested: false } : {};
  const gaps = await prisma.beatGap.findMany({
    where,
    include: { reading: { include: { user: true } } },
    orderBy: { updatedAt: "desc" },
  });
  return (
    <>
      <PageIntro kicker="Gaps" title="Filed subtractions." />
      <form className="filters" method="get">
        <label>
          Line
          <select name="outcome" defaultValue={outcome}>
            <option value="">Any</option>
            <option value="share">Share sentence</option>
            <option value="within">Within sentence</option>
          </select>
        </label>
        <button className="btn" type="submit">
          Filter
        </button>
      </form>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Day</th>
              <th>Person</th>
              <th>Gap</th>
              <th>Line</th>
            </tr>
          </thead>
          <tbody>
            {gaps.map((gap) => (
              <tr key={gap.id}>
                <td>
                  <Link href={`/admin/gaps/${gap.id}`}>{formatDay(gap.reading.recordedOn)}</Link>
                </td>
                <td>{gap.reading.user.name}</td>
                <td className="mono">{formatGap(gap.gapMs)}</td>
                <td>
                  <OutcomePill share={gap.shareSuggested} filed />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
