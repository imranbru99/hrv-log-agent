import { PageIntro } from "@/components/bits";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <div className="wrap prose">
      <PageIntro kicker="Privacy" title="What this install keeps about you." />
      <p>
        Beat Gap stores the account fields you enter, the baseline, the readings, the filed gaps, notices, and audit
        lines that name what changed. Passwords are stored as bcrypt hashes. The session cookie is httpOnly and signed
        with HS256.
      </p>
      <p>
        There is no device connection, so there is no stream of sensor samples and no vendor account linked from this
        app. Contact messages stay in the database. They are not emailed. There is no payment processor and no file
        upload.
      </p>
      <p>
        Staff who can read every log can see readings they are permitted to open. They cannot delete your account. An
        admin can. Export to CSV is available to you for your own rows, and to people granted the export permission for
        every row.
      </p>
      <p>The database file is SQLite at prisma/dev.db on the machine running this install.</p>
    </div>
  );
}
