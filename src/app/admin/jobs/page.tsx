import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatWhen, one } from "@/lib/format";
import { enqueueGap, processJobs } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Jobs" };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("jobs.read");
  const query = await searchParams;
  const jobs = await prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40 });
  const saved = one(query.saved);
  const detail =
    saved === "1"
      ? `Processed ${one(query.processed) || "0"}. Completed ${one(query.completed) || "0"}. Failed ${one(query.failed) || "0"}.`
      : "";
  return (
    <>
      <PageIntro
        kicker="Jobs"
        title="BEAT_GAP queue."
        lede="The same work runs from this button and from npm run jobs. When gapEnabled is off, a due job skips and leaves the stored gap unchanged."
      />
      <Flash saved={saved} error={one(query.error)} detail={detail} />
      <form action={processJobs}>
        <button className="btn" type="submit">
          Run due jobs
        </button>
      </form>
      <h2>Queue one reading</h2>
      <form className="fields" action={enqueueGap}>
        <label>
          Reading id
          <input name="readingId" required />
        </label>
        <button className="btn btn-ghost" type="submit">
          Enqueue BEAT_GAP
        </button>
      </form>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>When</th>
              <th>Type</th>
              <th>Status</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>
                  <Link href={`/admin/jobs/${job.id}`}>{formatWhen(job.runAt)}</Link>
                </td>
                <td className="mono">{job.type}</td>
                <td>{job.status}</td>
                <td>{job.result || job.lastError || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
