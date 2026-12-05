import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deleteTestimonial, saveTestimonial } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Quotes" };

export default async function TestimonialsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const rows = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <PageIntro kicker="Quotes" title="Lines on the home page." lede="Keep them about typing a number. Do not claim a health outcome." />
      <Flash saved={one(query.saved)} error={one(query.error)} />
      {rows.map((row) => (
        <form key={row.id} className="fields card" action={saveTestimonial} style={{ marginBottom: "1rem" }}>
          <input type="hidden" name="id" value={row.id} />
          <label>
            Name
            <input name="name" defaultValue={row.name} />
          </label>
          <label>
            Role
            <input name="role" defaultValue={row.role} />
          </label>
          <label>
            Quote
            <textarea name="quote" defaultValue={row.quote} />
          </label>
          <label>
            Sort
            <input name="sortOrder" type="number" defaultValue={row.sortOrder} />
          </label>
          <label className="check">
            <input type="checkbox" name="published" defaultChecked={row.published} />
            Published
          </label>
          <button className="btn" type="submit">
            Save quote
          </button>
        </form>
      ))}
      <h2>Remove</h2>
      {rows.map((row) => (
        <form key={`d-${row.id}`} action={deleteTestimonial} className="actions">
          <input type="hidden" name="id" value={row.id} />
          <button className="btn btn-ghost" type="submit">
            Remove {row.name}
          </button>
        </form>
      ))}
      <h2>Add a quote</h2>
      <form className="fields" action={saveTestimonial}>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Role
          <input name="role" required />
        </label>
        <label>
          Quote
          <textarea name="quote" required minLength={12} />
        </label>
        <label>
          Sort
          <input name="sortOrder" type="number" defaultValue={rows.length + 1} />
        </label>
        <label className="check">
          <input type="checkbox" name="published" defaultChecked />
          Published
        </label>
        <button className="btn" type="submit">
          Add quote
        </button>
      </form>
    </>
  );
}
