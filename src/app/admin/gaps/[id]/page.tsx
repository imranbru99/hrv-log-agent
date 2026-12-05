import Link from "next/link";
import { notFound } from "next/navigation";
import { GapCall, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";
import { formatGap, formatMs } from "@/lib/gap";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Gap" };

export default async function AdminGapPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("readings.read.all");
  const { id } = await params;
  const gap = await prisma.beatGap.findUnique({
    where: { id },
    include: { reading: { include: { user: true } } },
  });
  if (!gap) notFound();
  return (
    <>
      <PageIntro
        kicker={gap.reading.user.email}
        title={formatGap(gap.gapMs)}
        lede={`${formatDay(gap.reading.recordedOn)} · ${formatMs(gap.todayMs)} minus ${formatMs(gap.baselineMs)}.`}
      />
      <GapCall gapMs={gap.gapMs} line={gap.line} share={gap.shareSuggested} />
      <p>{gap.line}</p>
      <Link className="btn" href={`/admin/readings/${gap.readingId}`}>
        Open the reading
      </Link>
    </>
  );
}
