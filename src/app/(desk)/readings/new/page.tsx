import { PageIntro } from "@/components/bits";
import { ReadingForm } from "@/components/forms";
import { activePeople, canWriteAll } from "@/lib/access";
import { requireUser } from "@/server/session";

export const metadata = { title: "Type a reading" };

export default async function NewReadingPage() {
  const user = await requireUser();
  const people = canWriteAll(user) ? await activePeople() : null;
  return (
    <>
      <PageIntro
        kicker="New reading"
        title="Type the milliseconds you see."
        lede="Name the screen you looked at. Saving queues BEAT_GAP. It does not connect to the device."
      />
      <ReadingForm people={people} ownerId={user.id} returnBase="desk" />
    </>
  );
}
