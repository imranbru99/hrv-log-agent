import { PageIntro } from "@/components/bits";
import { ReadingTable } from "@/components/reading-table";
import { readingWhere } from "@/lib/access";
import { prisma } from "@/lib/db";
import { SHARE_LINE } from "@/lib/gap";
import { readingInclude } from "@/lib/readings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Share sentence" };

export default async function SharePage() {
  const user = await requireUser();
  const rows = await prisma.reading.findMany({
    where: { AND: [readingWhere(user), { gap: { is: { shareSuggested: true } } }] },
    include: readingInclude,
    orderBy: { recordedOn: "desc" },
  });
  return (
    <>
      <PageIntro
        kicker="Share sentence"
        title="Readings 20 ms or more under the baseline."
        lede={SHARE_LINE}
      />
      <ReadingTable rows={rows} base="/readings" showPerson={false} />
    </>
  );
}
