import { prisma } from "@/lib/db";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function gapEnabled() {
  return (await getSetting("gapEnabled", "true")) === "true";
}

export async function publicBrand() {
  const [companyName, supportEmail, ledgerName] = await Promise.all([
    getSetting("companyName", "Beat Gap"),
    getSetting("supportEmail", "hello@beatgap.test"),
    getSetting("ledgerName", "Personal log"),
  ]);
  return { companyName, supportEmail, ledgerName };
}
