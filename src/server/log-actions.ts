"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { canEditReading, canWriteAll, canWriteReadings, resolveOwnerId } from "@/lib/access";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { enqueueBaselineGaps, enqueueBeatGap } from "@/lib/jobs";
import type { FormState } from "@/lib/types";
import { cleanText, parseMilliseconds, parseReading } from "@/lib/validators";
import { requireUser } from "@/server/session";

function refresh() {
  revalidatePath("/dashboard");
  revalidatePath("/baseline");
  revalidatePath("/readings");
  revalidatePath("/gaps");
  revalidatePath("/share");
  revalidatePath("/within");
  revalidatePath("/calendar");
  revalidatePath("/scale");
  revalidatePath("/admin");
  revalidatePath("/admin/readings");
  revalidatePath("/admin/baselines");
  revalidatePath("/admin/gaps");
  revalidatePath("/admin/jobs");
}

export async function saveBaseline(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  if (!canWriteReadings(actor)) return { error: "Your role cannot set a baseline." };
  const milliseconds = parseMilliseconds(formData.get("milliseconds"));
  const note = cleanText(formData.get("note"), 300);
  if (milliseconds == null) return { error: "Enter a whole number of milliseconds from 1 to 400." };

  const ownerId = await resolveOwnerId(actor, String(formData.get("ownerId") || ""));
  if (!ownerId) return { error: "Choose a person who has an active account." };

  const existing = await prisma.baseline.findUnique({ where: { userId: ownerId } });
  const row = await prisma.baseline.upsert({
    where: { userId: ownerId },
    create: { userId: ownerId, milliseconds, note },
    update: { milliseconds, note },
  });
  await writeAudit(
    actor.id,
    existing ? "baseline.update" : "baseline.create",
    "Baseline",
    row.id,
    `Baseline ${milliseconds} ms.`,
  );
  await enqueueBaselineGaps(actor.id, ownerId);
  refresh();
  const base = String(formData.get("returnBase") || "") === "admin" ? "/admin/baselines" : "/baseline";
  redirect(`${base}?saved=1`);
}

export async function saveReading(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  if (!canWriteReadings(actor)) return { error: "Your role cannot log readings." };

  const parsed = parseReading(formData);
  if (!parsed.ok) return { error: parsed.error };

  const id = String(formData.get("id") || "");
  const base = String(formData.get("returnBase") || "") === "admin" ? "/admin/readings" : "/readings";
  const ownerId = await resolveOwnerId(actor, String(formData.get("ownerId") || ""));
  if (!ownerId) return { error: "Choose a person who has an active account." };

  const baseline = await prisma.baseline.findUnique({ where: { userId: ownerId } });
  if (!baseline && !id) {
    return { error: "Set a baseline in milliseconds before logging a reading." };
  }

  const data = parsed.data;
  if (id) {
    const existing = await prisma.reading.findUnique({ where: { id } });
    if (!existing) return { error: "That reading is no longer in the log." };
    if (!canEditReading(actor, existing.userId)) return { error: "You can edit only your own readings." };
    const userId = canWriteAll(actor) ? ownerId : existing.userId;
    const ownerBaseline = await prisma.baseline.findUnique({ where: { userId } });
    if (!ownerBaseline) return { error: "Set a baseline in milliseconds before logging a reading." };
    await prisma.reading.update({ where: { id }, data: { ...data, userId } });
    await writeAudit(actor.id, "reading.update", "Reading", id, `${data.milliseconds} ms from ${data.sourceLabel}.`);
    await enqueueBeatGap(actor.id, id);
    if (existing.userId !== userId) await enqueueBeatGap(actor.id, id);
    refresh();
    redirect(`${base}/${id}?saved=1`);
  }

  const created = await prisma.reading.create({ data: { ...data, userId: ownerId } });
  await writeAudit(actor.id, "reading.create", "Reading", created.id, `${data.milliseconds} ms from ${data.sourceLabel}.`);
  await enqueueBeatGap(actor.id, created.id);
  refresh();
  redirect(`${base}/${created.id}?saved=1`);
}

export async function deleteReading(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const returnTo = String(formData.get("returnTo") || "") === "/admin/readings" ? "/admin/readings" : "/readings";
  const back = returnTo === "/admin/readings" ? `/admin/readings/${id}` : `/readings/${id}`;
  if (formData.get("confirm") !== "on") redirect(`${back}?error=confirm`);
  const existing = await prisma.reading.findUnique({ where: { id } });
  if (!existing) redirect(returnTo);
  if (!canEditReading(actor, existing.userId)) redirect("/forbidden");
  await prisma.reading.delete({ where: { id } });
  await writeAudit(actor.id, "reading.delete", "Reading", id, `Removed ${existing.milliseconds} ms from ${existing.sourceLabel}.`);
  refresh();
  redirect(`${returnTo}?saved=1`);
}
