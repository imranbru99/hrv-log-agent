import { Flash, PageIntro } from "@/components/bits";
import { BaselineForm } from "@/components/forms";
import { activePeople, canWriteAll } from "@/lib/access";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { formatMs } from "@/lib/gap";
import { requireUser } from "@/server/session";

export const metadata = { title: "Baseline" };

export default async function BaselinePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const baseline = await prisma.baseline.findUnique({ where: { userId: user.id } });
  const people = canWriteAll(user) ? await activePeople() : null;
  return (
    <>
      <PageIntro
        kicker="Baseline"
        title="The millisecond number later readings are compared with."
        lede="Type a whole number from 1 to 400. Changing it queues BEAT_GAP again for each of your readings."
      />
      <Flash saved={one(query.saved)} />
      {baseline ? (
        <p>
          Current baseline: <strong className="mono">{formatMs(baseline.milliseconds)}</strong>
          {baseline.note ? ` — ${baseline.note}` : ""}
        </p>
      ) : (
        <p>No baseline yet. A reading cannot be saved until this number exists.</p>
      )}
      <BaselineForm
        milliseconds={baseline?.milliseconds}
        note={baseline?.note}
        people={people}
        ownerId={user.id}
        returnBase="desk"
      />
    </>
  );
}
