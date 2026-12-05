import type { FiledGap } from "@/lib/types";

export const SHARE_LINE = "Share this number with a clinician if you want.";
export const WITHIN_LINE = "Within 20 ms of the baseline you set.";
export const NOT_A_DIAGNOSIS = "Beat Gap does not diagnose stress.";
export const NO_DEVICE = "There is no device connection. You type a number you read yourself.";
export const GAP_BELOW_MS = 20;

export function fileGap(todayMs: number, baselineMs: number): FiledGap {
  const gapMs = todayMs - baselineMs;
  const shareSuggested = todayMs <= baselineMs - GAP_BELOW_MS;
  return {
    baselineMs,
    todayMs,
    gapMs,
    shareSuggested,
    line: shareSuggested ? SHARE_LINE : WITHIN_LINE,
  };
}

export function formatGap(gapMs: number) {
  const sign = gapMs > 0 ? "+" : "";
  return `${sign}${gapMs} ms`;
}

export function formatMs(value: number) {
  return `${value} ms`;
}
