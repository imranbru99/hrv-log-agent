import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { ReadingTable } from "@/components/reading-table";
import { readingInclude } from "@/lib/readings";
import { seesAllReadings } from "@/lib/access";
import { prisma } from "@/lib/db";
import { formatMs } from "@/lib/gap";
import { requireUser } from "@/server/session";

export const metadata = { title: "Desk" };

export default async function DashboardPage() {
  const user = await requireUser();
  const [baseline, readings, shareCount, withinCount, unfiled] = await Promise.all([
    prisma.baseline.findUnique({ where: { userId: user.id } }),
    prisma.reading.findMany({
      where: { userId: user.id },
      include: readingInclude,
      orderBy: [{ recordedOn: "desc" }],
      take: 6,
    }),
    prisma.beatGap.count({ where: { shareSuggested: true, reading: { userId: user.id } } }),
    prisma.beatGap.count({ where: { shareSuggested: false, reading: { userId: user.id } } }),
    prisma.reading.count({ where: { userId: user.id, gap: { is: null } } }),
  ]);
  const install = seesAllReadings(user)
    ? await prisma.beatGap.count({ where: { shareSuggested: true } })
    : null;

  return (
    <>
      <PageIntro
        kicker="Desk"
        title={`Hello, ${user.name.split(" ")[0]}.`}
        lede="Your baseline and the readings you typed. Gaps appear after BEAT_GAP runs."
      />
      <div className="stats">
        <div className="stat">
          <span className="muted">Baseline</span>
          <b>{baseline ? formatMs(baseline.milliseconds) : "Not set"}</b>
        </div>
        <div className="stat">
          <span className="muted">Share sentence</span>
          <b>{shareCount}</b>
        </div>
        <div className="stat">
          <span className="muted">Within sentence</span>
          <b>{withinCount}</b>
        </div>
        <div className="stat">
          <span className="muted">Waiting</span>
          <b>{unfiled}</b>
        </div>
      </div>
      {install != null ? <p className="muted">Share sentences across every log on this install: {install}.</p> : null}
      <p className="actions">
        <Link className="btn" href="/baseline">
          {baseline ? "Edit baseline" : "Set baseline"}
        </Link>
        <Link className="btn btn-ghost" href="/readings/new">
          Type a reading
        </Link>
      </p>
      <h2>Recent readings</h2>
      <ReadingTable rows={readings} base="/readings" showPerson={false} />
    </>
  );
}
