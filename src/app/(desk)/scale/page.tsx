import { PageIntro } from "@/components/bits";
import { TickScale } from "@/components/tick-scale";
import { readingWhere } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Mint ticks" };

export default async function ScalePage() {
  const user = await requireUser();
  const rows = await prisma.reading.findMany({
    where: readingWhere(user),
    include: { gap: true },
    orderBy: { recordedOn: "asc" },
    take: 40,
  });
  return (
    <>
      <PageIntro
        kicker="Scale"
        title="Mint ticks for the numbers you typed."
        lede="Taller ticks are larger millisecond figures. A graphite tick with a mint edge is a reading that received the share sentence."
      />
      <TickScale
        rows={rows.map((row) => ({
          id: row.id,
          milliseconds: row.milliseconds,
          recordedOn: row.recordedOn,
          share: row.gap?.shareSuggested ?? null,
        }))}
      />
    </>
  );
}
