import Link from "next/link";
import { formatGap, formatMs, NOT_A_DIAGNOSIS } from "@/lib/gap";

export function Logo() {
  return (
    <Link href="/" className="brand-lock">
      <span className="mark" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      Beat Gap
    </Link>
  );
}

export function PageIntro({ kicker, title, lede }: { kicker: string; title: string; lede?: string }) {
  return (
    <header className="intro">
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  );
}

export function Flash({ saved, error, detail }: { saved?: string; error?: string; detail?: string }) {
  if (error === "confirm") return <p className="note-bad" role="alert">Tick the confirm box before removing a row.</p>;
  if (error === "self") return <p className="note-bad" role="alert">You cannot delete the account you are signed in with.</p>;
  if (error === "last-admin") return <p className="note-bad" role="alert">Keep at least one admin account.</p>;
  if (error === "description") return <p className="note-bad" role="alert">Write a longer role description.</p>;
  if (error === "email") return <p className="note-bad" role="alert">Enter a valid support email.</p>;
  if (error === "reading") return <p className="note-bad" role="alert">That reading is not in the log.</p>;
  if (error === "fields") return <p className="note-bad" role="alert">Check the required fields.</p>;
  if (saved === "queued") return <p className="note-ok" role="status">That reading already has a BEAT_GAP job waiting.</p>;
  if (saved) {
    return (
      <p className="note-ok" role="status">
        Saved.{detail ? ` ${detail}` : ""}
      </p>
    );
  }
  return null;
}

export function GapCall({
  gapMs,
  line,
  share,
}: {
  gapMs: number;
  line: string;
  share: boolean;
}) {
  return (
    <div className={share ? "share-line" : "within-line"}>
      <p className="gap-figure">{formatGap(gapMs)}</p>
      <p>{line}</p>
      <p className="muted">{NOT_A_DIAGNOSIS}</p>
    </div>
  );
}

export function Ms({ value }: { value: number }) {
  return <span className="mono">{formatMs(value)}</span>;
}

export function OutcomePill({ share, filed }: { share: boolean | null; filed: boolean }) {
  if (!filed || share == null) return <span className="pill wait">Not filed yet</span>;
  if (share) return <span className="pill share">Share sentence</span>;
  return <span className="pill within">Within sentence</span>;
}
