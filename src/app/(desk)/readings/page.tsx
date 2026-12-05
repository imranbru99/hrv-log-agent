import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { ReadingFilters, ReadingTable } from "@/components/reading-table";
import { readingWhere, seesAllReadings } from "@/lib/access";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { readingFilters, readingInclude } from "@/lib/readings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Readings" };

export default async function ReadingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const month = one(query.month);
  const outcome = one(query.outcome);
  const rows = await prisma.reading.findMany({
    where: { AND: [readingWhere(user), readingFilters({ month, outcome })] },
    include: readingInclude,
    orderBy: [{ recordedOn: "desc" }, { createdAt: "desc" }],
  });
  return (
    <>
      <PageIntro
        kicker="Readings"
        title="Numbers you typed."
        lede="Each row is an HRV figure you read yourself. The gap column fills in after BEAT_GAP runs."
      />
      <p>
        <Link className="btn" href="/readings/new">
          Type a reading
        </Link>
      </p>
      <ReadingFilters month={month} outcome={outcome} action="/readings" />
      <ReadingTable rows={rows} base="/readings" showPerson={seesAllReadings(user)} />
    </>
  );
}
