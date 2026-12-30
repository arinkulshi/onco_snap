import { redirect } from "next/navigation";
import { LoginForm } from "@/components/LoginForm";
import { isPasswordProtectionEnabled, sanitizeNextPath } from "@/lib/auth";

export const dynamic = "force-dynamic";

type LoginPageProps = {
  searchParams: Promise<{ next?: string | string[] }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  if (!isPasswordProtectionEnabled()) {
    redirect("/");
  }

  const resolved = await searchParams;
  const rawNext = Array.isArray(resolved.next) ? resolved.next[0] : resolved.next;
  const nextPath = sanitizeNextPath(rawNext);

  return <LoginForm nextPath={nextPath} />;
}
