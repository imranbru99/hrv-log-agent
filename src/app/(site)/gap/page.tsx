import { PageIntro } from "@/components/bits";
import { fileGap, formatGap, formatMs, NOT_A_DIAGNOSIS, SHARE_LINE, WITHIN_LINE } from "@/lib/gap";

export const metadata = { title: "The gap" };

export default function GapPage() {
  const low = fileGap(35, 60);
  const near = fileGap(55, 60);
  return (
    <div className="wrap prose">
      <PageIntro
        kicker="The gap"
        title="Today minus the baseline you set."
        lede="BEAT_GAP does one subtraction per reading. The sign tells you which side of the baseline the number landed on."
      />
      <p>Gap = today − baseline. Both numbers are whole milliseconds. A negative gap means today is below the baseline.</p>
      <p>
        If today is 20 or more milliseconds below the baseline, the filed sentence is: <strong>{SHARE_LINE}</strong>
      </p>
      <p>
        Otherwise the filed sentence is: <strong>{WITHIN_LINE}</strong> That otherwise branch covers a smaller dip, an
        equal number, and a higher number. Beat Gap does not store a third sentence for numbers that sit far above the
        baseline.
      </p>
      <div className="grid-2">
        <article className="card">
          <h2>35 against 60</h2>
          <p className="count">{formatGap(low.gapMs)}</p>
          <p>
            {formatMs(low.todayMs)} minus {formatMs(low.baselineMs)} is {low.gapMs}. Thirty-five is 25 below 60, which is
            more than 20, so the share sentence is filed. {low.shareSuggested ? low.line : ""}
          </p>
        </article>
        <article className="card">
          <h2>55 against 60</h2>
          <p className="count">{formatGap(near.gapMs)}</p>
          <p>
            {formatMs(near.todayMs)} minus {formatMs(near.baselineMs)} is {near.gapMs}. Fifty-five is 5 below 60, so the
            within sentence is filed. {near.line}
          </p>
        </article>
      </div>
      <p>{NOT_A_DIAGNOSIS} The share sentence is optional wording you can take to a clinician. It is not a finding.</p>
      <p>
        The flag gapEnabled sits in admin settings. Turn it off and the next job run writes an audit line that the stored
        gap was left unchanged. Turn it back on and a later run files from the readings still in the log.
      </p>
    </div>
  );
}
