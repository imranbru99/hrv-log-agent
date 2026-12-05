import { NextResponse } from "next/server";
import { canReadReadings, canViewReading } from "@/lib/access";
import { toCsv } from "@/lib/csv";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";
import { can } from "@/lib/permissions";
import { readingFilters } from "@/lib/readings";
import { getSessionUser } from "@/server/session";
import type { Prisma } from "@prisma/client";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required", { status: 401 });
  const url = new URL(request.url);
  const scope = url.searchParams.get("scope") || "own";
  const where: Prisma.ReadingWhereInput = readingFilters({
    month: url.searchParams.get("month") || "",
    outcome: url.searchParams.get("outcome") || "",
  });
  if (scope === "all") {
    if (!can(user, "export.readings") && !can(user, "readings.read.all")) {
      return new NextResponse("Not allowed", { status: 403 });
    }
  } else if (!canReadReadings(user) && !canViewReading(user, user.id)) {
    return new NextResponse("Not allowed", { status: 403 });
  } else {
    where.userId = user.id;
  }
  const rows = await prisma.reading.findMany({
    where,
    include: { user: { select: { name: true, email: true } }, gap: true },
    orderBy: [{ recordedOn: "desc" }, { createdAt: "desc" }],
  });
  const csv = toCsv([
    ["recordedOn", "milliseconds", "sourceLabel", "note", "baselineMs", "gapMs", "line", "shareSuggested", "person", "email"],
    ...rows.map((row) => [
      formatDay(row.recordedOn),
      row.milliseconds,
      row.sourceLabel,
      row.note,
      row.gap?.baselineMs ?? "",
      row.gap?.gapMs ?? "",
      row.gap?.line ?? "",
      row.gap ? (row.gap.shareSuggested ? "yes" : "no") : "",
      row.user.name,
      row.user.email,
    ]),
  ]);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="beat-gap-readings.csv"',
    },
  });
}
