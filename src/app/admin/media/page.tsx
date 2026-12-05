import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deleteMedia, saveMedia } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Media" };

export default async function MediaPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const rows = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "asc" } });
  return (
    <>
      <PageIntro
        kicker="Media"
        title="A register of files already on the site."
        lede="There is no upload. Add a path that starts with a slash."
      />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      {rows.map((row) => (
        <form key={row.id} className="fields card" action={saveMedia} style={{ marginBottom: "1rem" }}>
          <input type="hidden" name="id" value={row.id} />
          <label>
            Name
            <input name="name" defaultValue={row.name} />
          </label>
          <label>
            Path
            <input name="path" defaultValue={row.path} />
          </label>
          <label>
            MIME
            <input name="mime" defaultValue={row.mime} />
          </label>
          <label>
            Note
            <textarea name="note" defaultValue={row.note} />
          </label>
          <button className="btn" type="submit">
            Save row
          </button>
        </form>
      ))}
      {rows.map((row) => (
        <form key={`d-${row.id}`} action={deleteMedia}>
          <input type="hidden" name="id" value={row.id} />
          <button className="btn btn-ghost" type="submit">
            Remove {row.name}
          </button>
        </form>
      ))}
      <h2>Add a path</h2>
      <form className="fields" action={saveMedia}>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Path
          <input name="path" required defaultValue="/brand/mark.svg" />
        </label>
        <label>
          MIME
          <input name="mime" defaultValue="image/svg+xml" />
        </label>
        <label>
          Note
          <textarea name="note" />
        </label>
        <button className="btn" type="submit">
          Add to the register
        </button>
      </form>
    </>
  );
}
