import Link from "next/link";
import { Ruler } from "@/components/tick-scale";
import { prisma } from "@/lib/db";
import { fileGap, formatGap, formatMs, NOT_A_DIAGNOSIS } from "@/lib/gap";

export default async function HomePage() {
  const [quotes, posts] = await Promise.all([
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" }, take: 3 }),
    prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" }, take: 3 }),
  ]);
  const low = fileGap(35, 60);
  const near = fileGap(55, 60);

  return (
    <div className="wrap">
      <section className="hero">
        <div>
          <Ruler />
          <p className="kicker">Millisecond log</p>
          <h1>Type the number. File the gap.</h1>
          <p className="lede">
            Beat Gap keeps a baseline you type in milliseconds and later HRV numbers you read off a device you already
            own. Nothing pairs. Nothing listens. A job named BEAT_GAP subtracts baseline from today and files one of two
            sentences.
          </p>
          <p>
            <Link className="btn" href="/register">
              Open a log
            </Link>{" "}
            <Link className="btn btn-ghost" href="/gap">
              See the subtraction
            </Link>
          </p>
        </div>
        <div className="sample-stack">
          <article className="slip">
            <p className="kicker">Worked example · share</p>
            <strong className="count">{formatGap(low.gapMs)}</strong>
            <p>
              Baseline {formatMs(60)}. Today {formatMs(low.todayMs)}. {low.line}
            </p>
          </article>
          <article className="slip">
            <p className="kicker">Worked example · within</p>
            <strong className="count">{formatGap(near.gapMs)}</strong>
            <p>
              Baseline {formatMs(60)}. Today {formatMs(near.todayMs)}. {near.line}
            </p>
            <p className="muted">These samples are the seed arithmetic, not a diagnosis. {NOT_A_DIAGNOSIS}</p>
          </article>
        </div>
      </section>
      <section className="grid-3" style={{ marginTop: "1.5rem" }}>
        <article className="card">
          <h2>Baseline</h2>
          <p>You type one reference number in milliseconds. Beat Gap does not invent a healthy range.</p>
        </article>
        <article className="card">
          <h2>Today</h2>
          <p>You type the HRV figure you see on your own screen. The source field is a label, not a connection.</p>
        </article>
        <article className="card">
          <h2>Gap</h2>
          <p>Today minus baseline. Twenty or more below files a share sentence. Every other result files the within sentence.</p>
        </article>
      </section>
      <section style={{ marginTop: "2rem" }}>
        <h2>From the journal</h2>
        <div className="grid-3">
          {posts.map((post) => (
            <article key={post.id} className="card">
              <h3>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
      <section style={{ marginTop: "2rem" }} className="stack">
        <h2>How people use the log</h2>
        {quotes.map((quote) => (
          <blockquote key={quote.id} className="card">
            <p className="quote">&ldquo;{quote.quote}&rdquo;</p>
            <p className="muted">
              {quote.name}, {quote.role}
            </p>
          </blockquote>
        ))}
      </section>
    </div>
  );
}
