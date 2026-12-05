import Link from "next/link";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <main id="main" className="wrap" style={{ padding: "3rem 0" }}>
      <PageIntro
        kicker="Missing"
        title="That page is not in the log."
        lede="The address does not match a public page, a reading, or an admin screen."
      />
      <Link className="btn" href="/">
        Back to the start
      </Link>
    </main>
  );
}
