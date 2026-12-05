import { PageIntro } from "@/components/bits";

export const metadata = { title: "Features" };

const items = [
  ["Baseline field", "One whole number in milliseconds, plus a short note about why you chose it."],
  ["Reading field", "The HRV number you read, the day, and a label for the screen you looked at."],
  ["BEAT_GAP job", "Files today minus baseline. Run it with npm run jobs or the admin jobs button."],
  ["gapEnabled", "When the flag is off, the job skips and leaves any stored gap unchanged."],
  ["Two sentences", "A share sentence when today is 20 ms or more below baseline. The within sentence otherwise."],
  ["Mint ticks", "A scale of the numbers you typed. Graphite marks the readings that received the share sentence."],
  ["CSV", "Download the day, the milliseconds, the baseline used, the gap, and the sentence."],
  ["Notices", "An in-app note the first time a reading newly receives the share sentence, if you leave that preference on."],
  ["Journal", "Essays on typing a number, choosing a baseline, and reading the two worked examples."],
  ["Roles", "Admins edit roles and delete accounts. Staff cannot. Members keep their own log."],
];

export default function FeaturesPage() {
  return (
    <div className="wrap">
      <PageIntro
        kicker="Features"
        title="What the desk actually does."
        lede="Every feature is a place to type, file, or export. None of them open a device."
      />
      <div className="grid-2">
        {items.map(([title, body]) => (
          <article key={title} className="card">
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
