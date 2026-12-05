import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatWhen, one } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Job" };

export default async function JobPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const query = await searchParams;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <>
      <PageIntro kicker={job.status} title={job.type} lede={`Run at ${formatWhen(job.runAt)}. Attempts ${job.attempts}.`} />
      <Flash saved={one(query.saved)} />
      <p>Created by {job.createdBy?.email || "the seed"}.</p>
      <h2>Payload</h2>
      <pre className="card mono">{job.payload}</pre>
      <h2>Result</h2>
      <p>{job.result || "No result yet."}</p>
      {job.lastError ? <p className="note-bad">{job.lastError}</p> : null}
    </>
  );
}
