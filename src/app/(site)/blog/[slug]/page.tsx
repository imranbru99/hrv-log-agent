import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  return { title: post?.title || "Journal" };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();
  const paragraphs = post.content.split(/\n\n+/).filter(Boolean);
  return (
    <article className="wrap prose">
      <p className="kicker">{formatDay(post.publishedAt)} · {post.authorName}</p>
      <h1>{post.title}</h1>
      <p className="lede">{post.excerpt}</p>
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </article>
  );
}
