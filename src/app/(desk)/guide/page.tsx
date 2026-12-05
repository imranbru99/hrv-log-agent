import { PageIntro } from "@/components/bits";
import { SHARE_LINE, WITHIN_LINE } from "@/lib/gap";

export const metadata = { title: "How to log" };

export default function GuidePage() {
  return (
    <div className="prose">
      <PageIntro
        kicker="Guide"
        title="A short way to keep the log honest."
        lede="Write the number you saw. Name the screen. Let the job do the subtraction."
      />
      <ol>
        <li>Set one baseline in milliseconds. Note the day and the screen if you want to remember later.</li>
        <li>When you have a new figure, type it the same day you read it. Do not average several screens into one box.</li>
        <li>Use the source field for “watch face” or “chest strap screen”. That label is not a connection.</li>
        <li>Wait for BEAT_GAP, or ask an admin to run due jobs. The sentence appears on the reading after the job completes.</li>
        <li>If the sentence is “{SHARE_LINE}” you may show the number to a clinician. You do not have to.</li>
        <li>If the sentence is “{WITHIN_LINE}” the reading was not 20 ms or more under the baseline you set.</li>
      </ol>
      <p>Beat Gap does not diagnose stress. Do not treat a gap as a mood score.</p>
    </div>
  );
}
