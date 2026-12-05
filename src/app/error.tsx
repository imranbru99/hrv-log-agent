"use client";

import Link from "next/link";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="wrap" style={{ padding: "2rem 0" }}>
      <p className="kicker">Beat Gap</p>
      <h1>This page did not load</h1>
      <p>The log hit a problem while drawing this view. Nothing here is a gap or a diagnosis. Beat Gap does not diagnose stress.</p>
      {error.digest ? <p className="muted">Reference {error.digest}</p> : null}
      <p className="actions">
        <button className="btn" type="button" onClick={() => reset()}>
          Try again
        </button>
        <Link className="btn btn-ghost" href="/server-error">
          About server errors
        </Link>
      </p>
    </main>
  );
}
