import { PageIntro } from "@/components/bits";
import { NO_DEVICE, NOT_A_DIAGNOSIS } from "@/lib/gap";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="wrap prose">
      <PageIntro
        kicker="About"
        title="A log for two numbers you already have."
        lede="Beat Gap is a personal record of a baseline and the HRV figures you type later. It is built for people who want the subtraction written down."
      />
      <p>
        Heart rate variability numbers show up on watches, chest straps, and phone apps in milliseconds. Those products
        already did their own calculation. Beat Gap starts after that. You look at the figure and you type it.
      </p>
      <p>{NO_DEVICE}</p>
      <p>
        The only calculation in this install is today minus the baseline you set. The result is called the beat gap. A
        background job named BEAT_GAP writes it onto the reading, together with one sentence. If the reading is 20 or
        more milliseconds below the baseline, the sentence invites you to share the number with a clinician if you want.
        Otherwise the sentence says the reading is within 20 ms of the baseline you set.
      </p>
      <p>
        {NOT_A_DIAGNOSIS} A lower number is not labeled as stress, illness, poor sleep, or poor fitness. Many ordinary
        things move a millisecond figure: the time of day, the length of the sample, and which screen you read. The log
        keeps the arithmetic so you can show it to someone if you choose.
      </p>
      <p>
        Accounts are ADMIN, STAFF, and USER. Staff can help with logs and can run the job queue. Staff cannot edit roles
        and cannot delete users. Those actions stay with an admin, and the server actions refuse a staff session even if
        a form is posted by hand.
      </p>
    </div>
  );
}
