import Link from "next/link";
import { formatDay } from "@/lib/format";

export function TickScale({
  rows,
  hrefBase = "/readings",
}: {
  rows: Array<{ id: string; milliseconds: number; recordedOn: Date; share: boolean | null }>;
  hrefBase?: string;
}) {
  if (!rows.length) {
    return <p className="muted">No typed numbers in this view yet. The mint ticks appear after you log a reading.</p>;
  }
  const max = Math.max(80, ...rows.map((row) => row.milliseconds));
  return (
    <div className="scale" role="list" aria-label="Mint ticks for typed millisecond numbers">
      {rows.map((row) => (
        <Link key={row.id} className="scale-col" href={`${hrefBase}/${row.id}`} role="listitem">
          <span
            className={row.share ? "tick-bar share" : "tick-bar"}
            style={{ height: `${Math.max(12, Math.round((row.milliseconds / max) * 120))}px` }}
            title={`${formatDay(row.recordedOn)} · ${row.milliseconds} ms`}
          />
          <span className="scale-num">{row.milliseconds}</span>
        </Link>
      ))}
    </div>
  );
}

export function Ruler() {
  const heights = [18, 36, 22, 48, 28, 40, 16, 52, 24, 34, 20, 44];
  return (
    <div className="ruler" aria-hidden="true">
      {heights.map((height, index) => (
        <i key={index} style={{ height }} />
      ))}
    </div>
  );
}
