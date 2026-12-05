import { PageIntro } from "@/components/bits";

export const metadata = { title: "Accessibility" };

export default function AccessPage() {
  return (
    <div className="wrap prose">
      <PageIntro
        kicker="Access"
        title="Graphite paper, mint ticks, and a keyboard."
        lede="The log is a set of forms and tables. You do not need a gesture, a camera, or a paired device."
      />
      <p>
        A skip link moves to the main content. Form fields have visible labels. Focus uses a mint outline. The theme
        control switches between day paper and graphite night and stores the choice in this browser.
      </p>
      <p>
        Mint ticks are a visual scale of numbers you typed. The same numbers are in the table beside them, so the scale
        is not the only way to read a gap. Share sentences are written out in words, not only in color.
      </p>
      <p>
        If a page fails, the error view offers a retry and does not invent a health result. The server-error page
        explains that a failed request is still not a diagnosis.
      </p>
    </div>
  );
}
