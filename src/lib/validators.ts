import { parseDay } from "@/lib/format";

export type ReadingInput = {
  milliseconds: number;
  sourceLabel: string;
  recordedOn: Date;
  note: string;
};

export function parseMilliseconds(value: FormDataEntryValue | null) {
  const text = String(value ?? "").trim();
  if (!/^\d+$/.test(text)) return null;
  const number = Number(text);
  if (!Number.isInteger(number) || number < 1 || number > 400) return null;
  return number;
}

export function parseReading(formData: FormData): { ok: true; data: ReadingInput } | { ok: false; error: string } {
  const milliseconds = parseMilliseconds(formData.get("milliseconds"));
  const sourceLabel = cleanText(formData.get("sourceLabel"), 80);
  const note = cleanText(formData.get("note"), 500);
  const recordedOn = parseDay(String(formData.get("recordedOn") || ""));

  if (milliseconds == null) return { ok: false, error: "Enter a whole number of milliseconds from 1 to 400." };
  if (sourceLabel.length < 2) return { ok: false, error: "Name where you read the number. Beat Gap does not connect to a device." };
  if (!recordedOn) return { ok: false, error: "Enter the day you read the number." };
  const endOfToday = new Date();
  endOfToday.setHours(23, 59, 59, 999);
  if (recordedOn.getTime() > endOfToday.getTime()) {
    return { ok: false, error: "The day cannot be in the future." };
  }
  return { ok: true, data: { milliseconds, sourceLabel, recordedOn, note } };
}

export function cleanEmail(value: FormDataEntryValue | null) {
  return String(value || "").trim().toLowerCase();
}

export function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

export function cleanText(value: FormDataEntryValue | null, max: number) {
  return String(value || "").trim().slice(0, max);
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "note";
}

export function safeNext(value: FormDataEntryValue | string | null) {
  if (typeof value !== "string") return "/dashboard";
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/dashboard";
  return value;
}
