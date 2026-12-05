import Link from "next/link";
import { redirect } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { RegisterForm } from "@/components/forms";
import { getSessionUser } from "@/server/session";

export const metadata = { title: "Register" };

export default async function RegisterPage() {
  const user = await getSessionUser();
  if (user) redirect("/dashboard");
  return (
    <div className="wrap">
      <PageIntro
        kicker="Register"
        title="Open a personal log."
        lede="You will set a baseline in milliseconds, then type HRV numbers you read yourself. New accounts are members."
      />
      <RegisterForm />
      <p>
        Already registered? <Link href="/login">Sign in</Link>
      </p>
    </div>
  );
}
