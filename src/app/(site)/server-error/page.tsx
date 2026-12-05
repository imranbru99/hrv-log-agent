import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { NOT_A_DIAGNOSIS } from "@/lib/gap";

export const metadata = { title: "Server error" };

export default function ServerErrorPage() {
  return (
    <div className="wrap">
      <PageIntro
        kicker="Server error"
        title="A failed request is still not a result."
        lede="If a page cannot load, your baseline and readings stay in the database. Nothing on an error screen is a gap, a sentence, or a diagnosis."
      />
      <p>{NOT_A_DIAGNOSIS}</p>
      <p>
        <Link className="btn" href="/">
          Back to the start
        </Link>
      </p>
    </div>
  );
}
