import Link from "next/link";
import { OutcomePill } from "@/components/bits";
import { formatDay } from "@/lib/format";
import { formatGap, formatMs } from "@/lib/gap";

export type ReadingView = {
  id: string;
  milliseconds: number;
  sourceLabel: string;
  recordedOn: Date;
  note: string;
  user: { name: string; email: string };
  gap: {
    id: string;
    baselineMs: number;
    todayMs: number;
    gapMs: number;
    line: string;
    shareSuggested: boolean;
  } | null;
};

export function ReadingTable({ rows, base, showPerson }: { rows: ReadingView[]; base: string; showPerson: boolean }) {
  if (!rows.length) {
    return <p className="muted">No readings in this view. Type a number you read off your own device.</p>;
  }
  return (
    <div className="table-wrap">
      <table className="data">
        <thead>
          <tr>
            <th>Day</th>
            {showPerson ? <th>Person</th> : null}
            <th>Today</th>
            <th>Read from</th>
            <th>Gap</th>
            <th>Line</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>
                <Link href={`${base}/${row.id}`}>{formatDay(row.recordedOn)}</Link>
              </td>
              {showPerson ? <td>{row.user.name}</td> : null}
              <td className="mono">{formatMs(row.milliseconds)}</td>
              <td>{row.sourceLabel}</td>
              <td className="mono">{row.gap ? formatGap(row.gap.gapMs) : "—"}</td>
              <td>
                <OutcomePill share={row.gap?.shareSuggested ?? null} filed={Boolean(row.gap)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ReadingFilters({
  month,
  outcome,
  action,
}: {
  month: string;
  outcome: string;
  action: string;
}) {
  return (
    <form className="filters" method="get" action={action}>
      <label>
        Month
        <input name="month" type="month" defaultValue={month} />
      </label>
      <label>
        Filed line
        <select name="outcome" defaultValue={outcome}>
          <option value="">Any</option>
          <option value="share">Share sentence</option>
          <option value="within">Within sentence</option>
          <option value="unfiled">Not filed yet</option>
        </select>
      </label>
      <button className="btn" type="submit">
        Filter
      </button>
    </form>
  );
}
