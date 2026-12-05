import { Flash, PageIntro } from "@/components/bits";
import { one } from "@/lib/format";
import { saveDeskPreferences } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Preferences" };

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <>
      <PageIntro
        kicker="Preferences"
        title="Notices on this account."
        lede="This does not change gapEnabled. That flag is an install setting on the admin desk."
      />
      <Flash saved={one(query.saved)} />
      <form className="fields" action={saveDeskPreferences}>
        <label className="check">
          <input type="checkbox" name="notifyOnGap" defaultChecked={user.notifyOnGap} />
          Leave a notice the first time a reading newly receives the share sentence
        </label>
        <button className="btn" type="submit">
          Save preferences
        </button>
      </form>
    </>
  );
}
