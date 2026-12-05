import { notFound } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { ReadingForm } from "@/components/forms";
import { activePeople } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Edit reading" };

export default async function AdminEditReading({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("readings.write.all");
  const { id } = await params;
  const reading = await prisma.reading.findUnique({ where: { id } });
  if (!reading) notFound();
  const people = await activePeople();
  return (
    <>
      <PageIntro kicker="Edit" title="Update a reading and queue BEAT_GAP." />
      <ReadingForm reading={reading} people={people} ownerId={reading.userId} returnBase="admin" />
    </>
  );
}
