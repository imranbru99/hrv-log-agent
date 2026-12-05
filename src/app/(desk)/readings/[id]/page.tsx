import { notFound } from "next/navigation";
import { ReadingDetail } from "@/components/reading-detail";
import { canEditReading, canViewReading } from "@/lib/access";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { readingInclude } from "@/lib/readings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Reading" };

export default async function ReadingPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const reading = await prisma.reading.findUnique({ where: { id }, include: readingInclude });
  if (!reading || !canViewReading(user, reading.userId)) notFound();
  const baseline = await prisma.baseline.findUnique({ where: { userId: reading.userId } });
  return (
    <ReadingDetail
      reading={reading}
      base="/readings"
      canEdit={canEditReading(user, reading.userId)}
      currentBaseline={baseline?.milliseconds ?? null}
      saved={one(query.saved)}
      error={one(query.error)}
    />
  );
}
