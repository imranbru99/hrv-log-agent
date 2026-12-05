import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata = { title: "CSV" };

export default async function ExportPage() {
  const user = await requireUser();
  const all = can(user, "export.readings") || can(user, "readings.read.all");
  return (
    <>
      <PageIntro
        kicker="CSV"
        title="Download the log as a spreadsheet."
        lede="Columns: day, milliseconds, where you read it, note, baseline, gap, sentence, share flag, person, and email."
      />
      <p className="actions">
        <Link className="btn" href="/api/readings/export">
          Download my readings
        </Link>
        {all ? (
          <Link className="btn btn-ghost" href="/api/readings/export?scope=all">
            Download every log
          </Link>
        ) : null}
      </p>
      <p className="muted">Add month=YYYY-MM or outcome=share to the address if you want a narrower file.</p>
    </>
  );
}
