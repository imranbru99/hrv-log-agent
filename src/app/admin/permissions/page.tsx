import { PageIntro } from "@/components/bits";
import { PERMISSIONS } from "@/lib/permissions";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Permissions" };

export default async function PermissionsPage() {
  await requireDesk();
  return (
    <>
      <PageIntro
        kicker="Permissions"
        title="What each key allows."
        lede="users.delete and roles.write are withheld from staff. The server actions also check the role name."
      />
      <div className="stack">
        {PERMISSIONS.map((permission) => (
          <article key={permission.key} className="card">
            <h2>{permission.name}</h2>
            <p className="mono">{permission.key}</p>
            <p>{permission.description}</p>
          </article>
        ))}
      </div>
    </>
  );
}
