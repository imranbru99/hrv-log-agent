import Link from "next/link";
import { notFound } from "next/navigation";
import { GapCall, PageIntro } from "@/components/bits";
import { canViewReading } from "@/lib/access";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";
import { formatGap, formatMs } from "@/lib/gap";
import { requireUser } from "@/server/session";

export const metadata = { title: "Filed gap" };

export default async function GapPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const gap = await prisma.beatGap.findUnique({
    where: { id },
    include: { reading: { include: { user: true } } },
  });
  if (!gap || !canViewReading(user, gap.reading.userId)) notFound();
  return (
    <>
      <PageIntro
        kicker={formatDay(gap.reading.recordedOn)}
        title={formatGap(gap.gapMs)}
        lede={`${formatMs(gap.todayMs)} minus ${formatMs(gap.baselineMs)}.`}
      />
      <GapCall gapMs={gap.gapMs} line={gap.line} share={gap.shareSuggested} />
      <p>
        Read from {gap.reading.sourceLabel}. Person: {gap.reading.user.name}.
      </p>
      <p>
        <Link className="btn" href={`/readings/${gap.readingId}`}>
          Open the reading
        </Link>
      </p>
    </>
  );
}
