import { notFound, redirect } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { ReadingForm } from "@/components/forms";
import { activePeople, canEditReading, canWriteAll } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Edit reading" };

export default async function EditReadingPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const reading = await prisma.reading.findUnique({ where: { id } });
  if (!reading) notFound();
  if (!canEditReading(user, reading.userId)) redirect("/forbidden");
  const people = canWriteAll(user) ? await activePeople() : null;
  return (
    <>
      <PageIntro kicker="Edit" title="Correct a number you typed." lede="Saving queues BEAT_GAP so the filed sentence can be rewritten." />
      <ReadingForm reading={reading} people={people} ownerId={reading.userId} returnBase="desk" />
    </>
  );
}
