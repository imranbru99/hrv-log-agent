import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { fileGap, formatGap } from "@/lib/gap";
import { gapEnabled } from "@/lib/settings";

export const BEAT_GAP = "BEAT_GAP";

type GapPayload = { readingId?: string };

function parsePayload(payload: string): GapPayload {
  try {
    const parsed = JSON.parse(payload) as GapPayload;
    return { readingId: typeof parsed.readingId === "string" ? parsed.readingId : undefined };
  } catch {
    return {};
  }
}

export async function applyBeatGap(payload: string, actorId: string | null) {
  const readingId = parsePayload(payload).readingId;
  if (!readingId) throw new Error("BEAT_GAP needs a readingId.");

  const reading = await prisma.reading.findUnique({
    where: { id: readingId },
    include: { user: true, gap: true },
  });
  if (!reading) throw new Error("That reading is no longer in the log.");

  const baseline = await prisma.baseline.findUnique({ where: { userId: reading.userId } });
  if (!baseline) throw new Error("Set a baseline in milliseconds before filing a gap.");

  if (!(await gapEnabled())) {
    const detail = `Skipped reading ${reading.id} for ${reading.user.email} because gapEnabled is off. The stored gap was left unchanged.`;
    await writeAudit(actorId, "gap.skip", "BeatGap", reading.gap?.id ?? null, detail);
    return detail;
  }

  const filed = fileGap(reading.milliseconds, baseline.milliseconds);
  const wasShare = reading.gap?.shareSuggested ?? false;
  const gap = await prisma.beatGap.upsert({
    where: { readingId: reading.id },
    create: { readingId: reading.id, ...filed },
    update: filed,
  });

  const detail = `BEAT_GAP for ${reading.user.email}: today ${filed.todayMs} ms minus baseline ${filed.baselineMs} ms = ${formatGap(filed.gapMs)}. ${filed.line}`;
  await writeAudit(actorId, "gap.write", "BeatGap", gap.id, detail);

  if (filed.shareSuggested && !wasShare && reading.user.notifyOnGap && reading.user.active) {
    await prisma.notification.create({
      data: {
        userId: reading.user.id,
        title: "A filed gap is 20 ms or more under your baseline",
        body: `Today ${filed.todayMs} ms, baseline ${filed.baselineMs} ms, gap ${formatGap(filed.gapMs)}. ${filed.line} Beat Gap does not diagnose stress.`,
      },
    });
  }

  return detail;
}

export async function enqueueBeatGap(createdById: string | null, readingId: string, runAt = new Date()) {
  if (!readingId) return null;
  const pending = await prisma.job.findMany({
    where: { type: BEAT_GAP, status: "pending" },
    select: { payload: true },
  });
  const already = pending.some((job) => parsePayload(job.payload).readingId === readingId);
  if (already) return null;
  return prisma.job.create({
    data: {
      type: BEAT_GAP,
      payload: JSON.stringify({ readingId }),
      status: "pending",
      runAt,
      createdById,
    },
  });
}

export async function enqueueBaselineGaps(createdById: string | null, userId: string) {
  const readings = await prisma.reading.findMany({
    where: { userId },
    select: { id: true },
  });
  let queued = 0;
  for (const reading of readings) {
    const job = await enqueueBeatGap(createdById, reading.id);
    if (job) queued += 1;
  }
  return queued;
}

export async function processDueJobs(now = new Date()) {
  const due = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: now } },
    orderBy: { runAt: "asc" },
    take: 25,
  });
  const summary = { processed: 0, completed: 0, failed: 0 };

  for (const job of due) {
    const locked = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "processing", attempts: { increment: 1 } },
    });
    if (locked.count === 0) continue;
    summary.processed += 1;
    try {
      if (job.type !== BEAT_GAP) {
        throw new Error(`No handler is registered for job type ${job.type}.`);
      }
      const result = await applyBeatGap(job.payload, job.createdById);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", result: result.slice(0, 4000), lastError: "" },
      });
      summary.completed += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Job failed";
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "failed", lastError: message.slice(0, 1000) },
      });
      summary.failed += 1;
    }
  }

  return summary;
}
