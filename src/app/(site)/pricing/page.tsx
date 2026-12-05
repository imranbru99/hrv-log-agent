import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";

export const metadata = { title: "Plans" };

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="wrap">
      <PageIntro
        kicker="Plans"
        title="Listed for planning. Nothing is charged here."
        lede="Beat Gap has no checkout. These tiers describe who can open which log. Payment is not collected on this install."
      />
      <div className="grid-3">
        {plans.map((plan) => (
          <article key={plan.id} className="card" style={plan.highlighted ? { borderTop: "4px solid var(--mint)" } : undefined}>
            <p className="kicker">{plan.period}</p>
            <h2>{plan.name}</h2>
            <p className="count">{plan.price}</p>
            <p>{plan.description}</p>
            <ul>
              {plan.features.split("\n").filter(Boolean).map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
