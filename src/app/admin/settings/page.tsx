import { Flash, PageIntro } from "@/components/bits";
import { one } from "@/lib/format";
import { publicBrand, gapEnabled } from "@/lib/settings";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Settings" };

export default async function SettingsAdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("settings.write");
  const [brand, enabled, query] = await Promise.all([publicBrand(), gapEnabled(), searchParams]);
  return (
    <>
      <PageIntro
        kicker="Settings"
        title="Install name and the gap flag."
        lede="gapEnabled controls whether BEAT_GAP rewrites a stored gap. Off means the job skips and leaves the row unchanged."
      />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      <form className="fields" action={saveSettings}>
        <label>
          Company name
          <input name="companyName" defaultValue={brand.companyName} />
        </label>
        <label>
          Support email
          <input name="supportEmail" type="email" defaultValue={brand.supportEmail} />
        </label>
        <label>
          Log name
          <input name="ledgerName" defaultValue={brand.ledgerName} />
        </label>
        <label className="check">
          <input type="checkbox" name="gapEnabled" defaultChecked={enabled} />
          gapEnabled
        </label>
        <button className="btn" type="submit">
          Save settings
        </button>
      </form>
    </>
  );
}
