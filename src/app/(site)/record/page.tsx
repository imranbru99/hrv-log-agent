import { PageIntro } from "@/components/bits";

export const metadata = { title: "What is stored" };

export default function RecordPage() {
  return (
    <div className="wrap prose">
      <PageIntro
        kicker="Record"
        title="Only what you type, plus the filed subtraction."
        lede="The database is a SQLite file on this install. There is no wearable token and no uploaded file."
      />
      <ul>
        <li>Account: name, email, phone, address, a bcrypt password hash, role, and whether you want a notice.</li>
        <li>Baseline: one millisecond number and a note.</li>
        <li>Reading: millisecond number, source label, day, and note.</li>
        <li>Filed gap: baseline used, today, gap, the sentence, and whether it was the share sentence.</li>
        <li>Job rows, audit lines, journal posts, contact messages, and the gapEnabled flag.</li>
      </ul>
      <p>
        The session is an HS256 JWT in an httpOnly cookie. Beat Gap does not store a device identifier, a Bluetooth
        address, or a photo of a screen. The media register is a list of paths already on the site, not an upload bin.
      </p>
    </div>
  );
}
