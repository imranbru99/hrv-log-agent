import Link from "next/link";
import { redirect } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { LoginForm } from "@/components/forms";
import { one } from "@/lib/format";
import { safeNext } from "@/lib/validators";
import { getSessionUser } from "@/server/session";

export const metadata = { title: "Sign in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await getSessionUser();
  if (user) redirect("/dashboard");
  const query = await searchParams;
  const next = safeNext(one(query.next) || "/dashboard");
  return (
    <div className="wrap">
      <PageIntro kicker="Sign in" title="Open the log you already started." />
      <LoginForm next={next} />
      <p>
        Need a log? <Link href="/register">Register</Link>
      </p>
    </div>
  );
}
