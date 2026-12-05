import Link from "next/link";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "How it works" };

export default function HowPage() {
  return (
    <div className="wrap prose">
      <PageIntro
        kicker="How it works"
        title="Four steps, and a job that subtracts."
        lede="You do the reading. Beat Gap does the subtraction after an admin or the jobs command runs the queue."
      />
      <h2>1. Open a log</h2>
      <p>Register with your name, email, and a password. New accounts are members. They see only their own baseline and readings.</p>
      <h2>2. Type a baseline</h2>
      <p>
        On the desk, enter one number in milliseconds. That is the reference later readings are compared with. A note can
        say which morning or which screen you used. <Link href="/numbers">Read the numbers page</Link> if a device shows
        both a heart rate and a variability figure.
      </p>
      <h2>3. Type today</h2>
      <p>
        When you have a new figure, open Type a reading. Enter the milliseconds, name the screen, and pick the day. Saving
        queues BEAT_GAP. It does not file the sentence by itself.
      </p>
      <h2>4. Run the job</h2>
      <p>
        An admin opens Jobs and presses Run due jobs, or someone on the install runs <span className="mono">npm run jobs</span>.
        The job writes the gap and one sentence onto the reading. If gapEnabled is off, it records a skip and leaves the
        stored gap as it was.
      </p>
      <p>
        <Link className="btn" href="/gap">
          Read the filing rule
        </Link>
      </p>
    </div>
  );
}
