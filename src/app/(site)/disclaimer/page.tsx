import { PageIntro } from "@/components/bits";
import { Disclaimer } from "@/components/disclaimer";
import { NOT_A_DIAGNOSIS } from "@/lib/gap";

export const metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <div className="wrap prose">
      <PageIntro
        kicker="Disclaimer"
        title="Arithmetic, not a reading of stress."
        lede={NOT_A_DIAGNOSIS}
      />
      <Disclaimer />
      <p>
        People sometimes talk about heart rate variability and stress in other products. Beat Gap does not join that
        conversation. A gap of −25 ms is a subtraction. It is not a mood, a diagnosis, or a training instruction.
      </p>
      <p>
        If you want a clinician to see a number, you can read them the milliseconds you typed and the gap the job filed.
        The app will not contact a clinic for you.
      </p>
    </div>
  );
}
