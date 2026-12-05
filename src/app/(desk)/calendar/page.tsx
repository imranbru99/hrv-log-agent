import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { readingWhere } from "@/lib/access";
import { prisma } from "@/lib/db";
import { currentMonthKey, monthWindow, one, parseMonthKey } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Calendar" };

const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const key = parseMonthKey(one(query.month)) ? one(query.month) : currentMonthKey();
  const parts = parseMonthKey(key)!;
  const window = monthWindow(parts.year, parts.month);
  const readings = await prisma.reading.findMany({
    where: { AND: [readingWhere(user), { recordedOn: { gte: window.from, lt: window.to } }] },
    include: { gap: true },
    orderBy: { recordedOn: "asc" },
  });
  const byDay = new Map<number, typeof readings>();
  for (const reading of readings) {
    const day = reading.recordedOn.getDate();
    const list = byDay.get(day) || [];
    list.push(reading);
    byDay.set(day, list);
  }
  const first = new Date(parts.year, parts.month - 1, 1).getDay();
  const count = new Date(parts.year, parts.month, 0).getDate();
  const prev = new Date(parts.year, parts.month - 2, 1);
  const next = new Date(parts.year, parts.month, 1);
  const prevKey = `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, "0")}`;
  const nextKey = `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}`;
  const cells: Array<number | null> = [...Array(first).fill(null), ...Array.from({ length: count }, (_, index) => index + 1)];

  return (
    <>
      <PageIntro kicker="Calendar" title={key} lede="Mint ticks are readings. A graphite tick received the share sentence." />
      <p className="actions">
        <Link className="btn btn-ghost" href={`/calendar?month=${prevKey}`}>
          Previous
        </Link>
        <Link className="btn btn-ghost" href={`/calendar?month=${nextKey}`}>
          Next
        </Link>
      </p>
      <div className="calendar">
        {DOW.map((label) => (
          <div key={label} className="dow">
            {label}
          </div>
        ))}
        {cells.map((day, index) =>
          day == null ? (
            <div key={`e-${index}`} className="empty" />
          ) : (
            <div key={day} className="day">
              <strong>{day}</strong>
              <div className="day-ticks" aria-hidden="true">
                {(byDay.get(day) || []).map((reading) => (
                  <i key={reading.id} className={reading.gap?.shareSuggested ? "share" : undefined} style={{ height: 14 }} />
                ))}
              </div>
              {(byDay.get(day) || []).map((reading) => (
                <div key={reading.id}>
                  <Link href={`/readings/${reading.id}`}>{reading.milliseconds} ms</Link>
                </div>
              ))}
            </div>
          ),
        )}
      </div>
    </>
  );
}
