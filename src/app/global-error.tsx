"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Segoe UI, sans-serif", background: "#121413", color: "#f2f6f3", padding: "2rem" }}>
        <h1>Beat Gap needs a moment</h1>
        <p>The page failed before it could render. This is not a filed gap, and Beat Gap does not diagnose stress.</p>
        {error.digest ? <p>Reference {error.digest}</p> : null}
        <button type="button" onClick={() => reset()}>
          Try again
        </button>
      </body>
    </html>
  );
}
