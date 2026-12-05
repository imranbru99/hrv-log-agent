import { PageIntro } from "@/components/bits";
import { ContactForm } from "@/components/forms";
import { publicBrand } from "@/lib/settings";
import { getSessionUser } from "@/server/session";
import { one } from "@/lib/format";

export const metadata = { title: "Contact" };

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [user, brand, query] = await Promise.all([getSessionUser(), publicBrand(), searchParams]);
  const saved = one(query.saved);
  return (
    <div className="wrap">
      <PageIntro
        kicker="Contact"
        title="Leave a message on this install."
        lede={`The form stores a row for ${brand.supportEmail} to read in the admin desk. It does not send email.`}
      />
      {saved ? <p className="note-ok" role="status">The message is stored.</p> : null}
      <ContactForm name={user?.name || ""} email={user?.email || ""} />
      <p className="muted">
        Software contact: Imran Ahmed, <a href="mailto:me@imrandev.bd">me@imrandev.bd</a>.
      </p>
    </div>
  );
}
