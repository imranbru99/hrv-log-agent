import { PageIntro } from "@/components/bits";
import { NO_DEVICE } from "@/lib/gap";

export const metadata = { title: "Numbers" };

export default function NumbersPage() {
  return (
    <div className="wrap prose">
      <PageIntro
        kicker="Numbers"
        title="Type the millisecond figure, not the pulse."
        lede="Screens often show two different numbers. Beat Gap wants the one marked in milliseconds."
      />
      <p>{NO_DEVICE} You are copying a figure you can already see.</p>
      <p>
        A heart rate in beats per minute is not an HRV number. If the display shows 62 bpm beside 48 ms, type 48. The
        baseline and the reading must use the same unit or the subtraction is meaningless.
      </p>
      <p>
        Devices disagree about the window and the formula behind a millisecond figure. Beat Gap does not convert between
        them and does not ask which algorithm produced the number. The source label is where you write “watch face” or
        “chest strap screen” so a later gap has context.
      </p>
      <p>
        Accepted values are whole numbers from 1 to 400. Decimals are refused. If your screen shows 54.6, decide whether
        you are typing 55 or 54 and keep that habit in the note.
      </p>
      <p>
        The baseline is also a number you choose. Some people type a quiet morning reading they want to compare against.
        Some type a figure they already discussed with a clinician. Beat Gap does not recommend either approach and does
        not score the choice.
      </p>
    </div>
  );
}
