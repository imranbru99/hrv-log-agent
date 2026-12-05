import Link from "next/link";
import { Flash, GapCall, OutcomePill } from "@/components/bits";
import { formatDay } from "@/lib/format";
import { formatGap, formatMs, NOT_A_DIAGNOSIS } from "@/lib/gap";
import { deleteReading } from "@/server/log-actions";
import type { ReadingView } from "@/components/reading-table";

export function ReadingDetail({
  reading,
  base,
  canEdit,
  currentBaseline,
  saved,
  error,
}: {
  reading: ReadingView;
  base: string;
  canEdit: boolean;
  currentBaseline: number | null;
  saved?: string;
  error?: string;
}) {
  return (
    <article>
      <Flash saved={saved} error={error} />
      <p className="kicker">{formatDay(reading.recordedOn)}</p>
      <h1 className="count">{formatMs(reading.milliseconds)}</h1>
      <p>
        Read from <strong>{reading.sourceLabel}</strong>
        {reading.user ? ` · ${reading.user.name}` : ""}
      </p>
      {reading.note ? <p>{reading.note}</p> : <p className="muted">No extra note on this reading.</p>}
      <p>
        <OutcomePill share={reading.gap?.shareSuggested ?? null} filed={Boolean(reading.gap)} />
      </p>
      {reading.gap ? (
        <>
          <GapCall gapMs={reading.gap.gapMs} line={reading.gap.line} share={reading.gap.shareSuggested} />
          <p>
            Today {formatMs(reading.gap.todayMs)} minus baseline {formatMs(reading.gap.baselineMs)} ={" "}
            <span className="mono">{formatGap(reading.gap.gapMs)}</span>.
          </p>
          {currentBaseline != null && currentBaseline !== reading.gap.baselineMs ? (
            <p className="note-ok" role="status">
              The baseline is now {formatMs(currentBaseline)}. The filed gap still uses {formatMs(reading.gap.baselineMs)} until
              BEAT_GAP runs again.
            </p>
          ) : null}
        </>
      ) : (
        <p className="within-line">
          Waiting for BEAT_GAP. The job subtracts this number from the baseline and files one sentence. {NOT_A_DIAGNOSIS}
        </p>
      )}
      <div className="actions">
        {canEdit ? (
          <Link className="btn" href={`${base}/${reading.id}/edit`}>
            Edit reading
          </Link>
        ) : null}
        {reading.gap ? (
          <Link className="btn btn-ghost" href={base.startsWith("/admin") ? `/admin/gaps/${reading.gap.id}` : `/gaps/${reading.gap.id}`}>
            Open filed gap
          </Link>
        ) : null}
      </div>
      {canEdit ? (
        <form action={deleteReading} className="fields" style={{ marginTop: "1.2rem" }}>
          <input type="hidden" name="id" value={reading.id} />
          <input type="hidden" name="returnTo" value={base} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            Confirm removal of this reading and its filed gap
          </label>
          <button className="btn btn-ghost" type="submit">
            Remove reading
          </button>
        </form>
      ) : null}
    </article>
  );
}
