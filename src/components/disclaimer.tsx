import { NO_DEVICE, NOT_A_DIAGNOSIS, SHARE_LINE, WITHIN_LINE } from "@/lib/gap";

export function Disclaimer() {
  return (
    <aside className="disclaimer">
      <p>
        <strong>Not a diagnosis.</strong> {NO_DEVICE} BEAT_GAP files today minus the baseline you typed. If today is 20
        or more milliseconds below that baseline, the log stores: {SHARE_LINE} Otherwise it stores: {WITHIN_LINE}{" "}
        {NOT_A_DIAGNOSIS}
      </p>
    </aside>
  );
}
