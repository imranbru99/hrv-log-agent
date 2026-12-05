import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { ReadingFilters, ReadingTable } from "@/components/reading-table";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { readingFilters, readingInclude } from "@/lib/readings";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All readings" };

export default async function AdminReadingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("readings.read.all");
  const query = await searchParams;
  const month = one(query.month);
  const outcome = one(query.outcome);
  const rows = await prisma.reading.findMany({
    where: readingFilters({ month, outcome }),
    include: readingInclude,
    orderBy: [{ recordedOn: "desc" }, { createdAt: "desc" }],
  });
  return (
    <>
      <PageIntro kicker="Readings" title="Every typed number on this install." />
      <p>
        <Link className="btn" href="/admin/readings/new">
          Add a reading
        </Link>
      </p>
      <ReadingFilters month={month} outcome={outcome} action="/admin/readings" />
      <ReadingTable rows={rows} base="/admin/readings" showPerson />
    </>
  );
}
