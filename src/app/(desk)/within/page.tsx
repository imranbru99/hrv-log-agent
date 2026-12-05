import { PageIntro } from "@/components/bits";
import { ReadingTable } from "@/components/reading-table";
import { readingWhere } from "@/lib/access";
import { prisma } from "@/lib/db";
import { WITHIN_LINE } from "@/lib/gap";
import { readingInclude } from "@/lib/readings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Within sentence" };

export default async function WithinPage() {
  const user = await requireUser();
  const rows = await prisma.reading.findMany({
    where: { AND: [readingWhere(user), { gap: { is: { shareSuggested: false } } }] },
    include: readingInclude,
    orderBy: { recordedOn: "desc" },
  });
  return (
    <>
      <PageIntro kicker="Within sentence" title="Every other filed reading." lede={WITHIN_LINE} />
      <ReadingTable rows={rows} base="/readings" showPerson={false} />
    </>
  );
}
