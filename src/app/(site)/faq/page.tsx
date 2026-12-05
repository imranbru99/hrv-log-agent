import { PageIntro } from "@/components/bits";
import { NOT_A_DIAGNOSIS, SHARE_LINE, WITHIN_LINE } from "@/lib/gap";

export const metadata = { title: "FAQ" };

const faqs = [
  ["Does Beat Gap connect to my watch?", "No. You type a number you read yourself. There is no pairing step."],
  ["Does a lower number mean I am stressed?", `${NOT_A_DIAGNOSIS} The log files a subtraction and one sentence.`],
  ["What is the share sentence?", SHARE_LINE],
  ["What is the other sentence?", WITHIN_LINE],
  ["When does the within sentence apply?", "Whenever today is not 20 or more milliseconds below the baseline, including a higher number."],
  ["What if I have no baseline?", "Set one before a reading can be saved. The job also refuses to file a gap without a baseline."],
  ["Who runs the job?", "An admin uses the button on the jobs page, or the install runs npm run jobs. Saving a reading only queues the work."],
  ["What does gapEnabled do?", "When it is off, BEAT_GAP skips and leaves the stored gap unchanged."],
  ["Can staff delete my account?", "No. The delete action rejects every session that is not an admin."],
  ["Can staff change role permissions?", "No. The role editor rejects every session that is not an admin."],
  ["Can I export?", "Yes. CSV from the desk covers your rows. Admins and staff with export permission can download every log."],
  ["Is there a card form?", "No. Plans are listed. This install does not take payment."],
];

export default function FaqPage() {
  return (
    <div className="wrap">
      <PageIntro kicker="FAQ" title="Straight answers about the log." />
      <div className="stack">
        {faqs.map(([question, answer]) => (
          <article key={question} className="card">
            <h2>{question}</h2>
            <p>{answer}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
