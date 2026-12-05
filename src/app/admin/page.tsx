import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { gapEnabled } from "@/lib/settings";

export const metadata = { title: "Admin" };

export default async function AdminHome() {
  const [people, readings, gaps, share, pending, flag] = await Promise.all([
    prisma.user.count(),
    prisma.reading.count(),
    prisma.beatGap.count(),
    prisma.beatGap.count({ where: { shareSuggested: true } }),
    prisma.job.count({ where: { status: "pending" } }),
    gapEnabled(),
  ]);
  return (
    <>
      <PageIntro
        kicker="Admin"
        title="The install at a glance."
        lede="Staff can run jobs and edit logs. Staff cannot edit roles or delete users."
      />
      <div className="stats">
        <div className="stat"><span className="muted">People</span><b>{people}</b></div>
        <div className="stat"><span className="muted">Readings</span><b>{readings}</b></div>
        <div className="stat"><span className="muted">Filed gaps</span><b>{gaps}</b></div>
        <div className="stat"><span className="muted">Share sentences</span><b>{share}</b></div>
      </div>
      <p>
        gapEnabled is <strong>{flag ? "on" : "off"}</strong>. Pending jobs: {pending}.
      </p>
      <p className="actions">
        <Link className="btn" href="/admin/jobs">
          Run or inspect jobs
        </Link>
        <Link className="btn btn-ghost" href="/admin/readings">
          All readings
        </Link>
      </p>
    </>
  );
}
