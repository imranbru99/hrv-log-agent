import { PageIntro } from "@/components/bits";
import { NOT_A_DIAGNOSIS, SHARE_LINE, WITHIN_LINE } from "@/lib/gap";

export const metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <div className="wrap prose">
      <PageIntro kicker="Terms" title="How to use this log." />
      <p>
        Beat Gap is a notebook for numbers you type. {NOT_A_DIAGNOSIS} It is not a medical device, not a clinic, and not
        a reading of your nervous system. The sentences “{SHARE_LINE}” and “{WITHIN_LINE}” are filing lines produced by
        subtraction. They are not findings.
      </p>
      <p>
        You are responsible for the numbers you enter and for deciding whether to show them to a clinician. The share
        sentence does not require you to do anything.
      </p>
      <p>
        Staff may edit logs they are allowed to open and may run jobs. Staff cannot edit roles and cannot delete users.
        Those server actions refuse a staff session. Do not share an admin password to get around that.
      </p>
      <p>This install does not sell a subscription and does not collect card details. Plan names on the site are descriptions.</p>
    </div>
  );
}
