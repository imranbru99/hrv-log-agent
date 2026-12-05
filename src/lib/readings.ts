import { monthWindow, parseMonthKey } from "@/lib/format";
import type { Prisma } from "@prisma/client";

export const readingInclude = {
  user: { select: { id: true, name: true, email: true } },
  gap: true,
} satisfies Prisma.ReadingInclude;

export function readingFilters(query: { month?: string; outcome?: string }): Prisma.ReadingWhereInput {
  const where: Prisma.ReadingWhereInput = {};
  const month = query.month ? parseMonthKey(query.month) : null;
  if (month) {
    const window = monthWindow(month.year, month.month);
    where.recordedOn = { gte: window.from, lt: window.to };
  }
  if (query.outcome === "share") where.gap = { is: { shareSuggested: true } };
  if (query.outcome === "within") where.gap = { is: { shareSuggested: false } };
  if (query.outcome === "unfiled") where.gap = { is: null };
  return where;
}
