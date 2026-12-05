import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Export" };

export default async function AdminExportPage() {
  await requirePermission("export.readings");
  return (
    <>
      <PageIntro
        kicker="CSV"
        title="Every reading and its filed gap."
        lede="The file includes baseline milliseconds, the gap, and the sentence BEAT_GAP stored."
      />
      <Link className="btn" href="/api/readings/export?scope=all">
        Download CSV
      </Link>
    </>
  );
}
