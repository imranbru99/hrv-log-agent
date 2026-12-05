import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";

export const metadata = { title: "Journal" };

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" } });
  return (
    <div className="wrap">
      <PageIntro
        kicker="Journal"
        title="Notes on typing a millisecond figure."
        lede="The journal explains the log. It does not interpret your numbers."
      />
      <div className="stack">
        {posts.map((post) => (
          <article key={post.id} className="card">
            <p className="kicker">{formatDay(post.publishedAt)} · {post.authorName}</p>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
