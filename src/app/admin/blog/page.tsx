import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDay, one } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Journal admin" };

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("blog.write");
  const query = await searchParams;
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <>
      <PageIntro kicker="Journal" title="Posts on the public site." />
      <Flash saved={one(query.saved)} />
      <p>
        <Link className="btn" href="/admin/blog/new">
          New post
        </Link>
      </p>
      <div className="stack">
        {posts.map((post) => (
          <article key={post.id} className="card">
            <p className="kicker">{post.published ? "Published" : "Draft"} · {formatDay(post.publishedAt)}</p>
            <h2>
              <Link href={`/admin/blog/${post.id}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
          </article>
        ))}
      </div>
    </>
  );
}
