import { notFound } from "next/navigation";
import { ReadingDetail } from "@/components/reading-detail";
import { canEditReading } from "@/lib/access";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { readingInclude } from "@/lib/readings";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Reading" };

export default async function AdminReadingPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requirePermission("readings.read.all");
  const { id } = await params;
  const query = await searchParams;
  const reading = await prisma.reading.findUnique({ where: { id }, include: readingInclude });
  if (!reading) notFound();
  const baseline = await prisma.baseline.findUnique({ where: { userId: reading.userId } });
  return (
    <ReadingDetail
      reading={reading}
      base="/admin/readings"
      canEdit={canEditReading(actor, reading.userId)}
      currentBaseline={baseline?.milliseconds ?? null}
      saved={one(query.saved)}
      error={one(query.error)}
    />
  );
}
