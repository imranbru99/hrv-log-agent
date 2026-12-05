import { PageIntro } from "@/components/bits";
import { ReadingForm } from "@/components/forms";
import { activePeople } from "@/lib/access";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Add a reading" };

export default async function AdminNewReading() {
  const actor = await requirePermission("readings.write.all");
  const people = await activePeople();
  return (
    <>
      <PageIntro kicker="New reading" title="Log a number for someone on this install." />
      <ReadingForm people={people} ownerId={actor.id} returnBase="admin" />
    </>
  );
}
