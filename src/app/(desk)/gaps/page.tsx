import Link from "next/link";
import { OutcomePill, PageIntro } from "@/components/bits";
import { seesAllReadings } from "@/lib/access";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";
import { formatGap, formatMs } from "@/lib/gap";
import { requireUser } from "@/server/session";

export const metadata = { title: "Filed gaps" };

export default async function GapsPage() {
  const user = await requireUser();
  const where = seesAllReadings(user) ? {} : { reading: { userId: user.id } };
  const gaps = await prisma.beatGap.findMany({
    where,
    include: { reading: { include: { user: { select: { name: true } } } } },
    orderBy: { updatedAt: "desc" },
  });
  return (
    <>
      <PageIntro
        kicker="Filed gaps"
        title="What BEAT_GAP has written."
        lede="Each row is today minus the baseline that was stored when the job ran."
      />
      {gaps.length === 0 ? (
        <p className="muted">No gap is filed yet. Save a reading, then run the job.</p>
      ) : (
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Day</th>
                <th>Today</th>
                <th>Baseline</th>
                <th>Gap</th>
                <th>Line</th>
              </tr>
            </thead>
            <tbody>
              {gaps.map((gap) => (
                <tr key={gap.id}>
                  <td>
                    <Link href={`/gaps/${gap.id}`}>{formatDay(gap.reading.recordedOn)}</Link>
                  </td>
                  <td className="mono">{formatMs(gap.todayMs)}</td>
                  <td className="mono">{formatMs(gap.baselineMs)}</td>
                  <td className="mono">{formatGap(gap.gapMs)}</td>
                  <td>
                    <OutcomePill share={gap.shareSuggested} filed />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
