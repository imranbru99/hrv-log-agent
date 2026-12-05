import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { savePlan } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Plans" };

export default async function PricingAdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <PageIntro kicker="Plans" title="Descriptions only. No checkout." />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      {plans.map((plan) => (
        <form key={plan.id} className="fields card" action={savePlan} style={{ marginBottom: "1rem" }}>
          <input type="hidden" name="id" value={plan.id} />
          <label>
            Name
            <input name="name" defaultValue={plan.name} />
          </label>
          <label>
            Price
            <input name="price" defaultValue={plan.price} />
          </label>
          <label>
            Period
            <input name="period" defaultValue={plan.period} />
          </label>
          <label>
            Description
            <textarea name="description" defaultValue={plan.description} />
          </label>
          <label>
            Features, one per line
            <textarea name="features" defaultValue={plan.features} />
          </label>
          <label>
            Sort
            <input name="sortOrder" type="number" defaultValue={plan.sortOrder} />
          </label>
          <label className="check">
            <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} />
            Highlight
          </label>
          <button className="btn" type="submit">
            Save plan
          </button>
        </form>
      ))}
    </>
  );
}
