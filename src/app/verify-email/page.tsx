import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";

export const metadata: Metadata = {
  title: "Verify your email",
  description: "Confirm your email address to activate your PledgeOS account.",
};

type Props = {
  searchParams: Promise<{ email?: string }>;
};

export default async function VerifyEmailPage({ searchParams }: Props) {
  const { email } = await searchParams;
  const destination = email || "your email address";

  return (
    <AuthShell
      title="Check your email"
      description={`We sent a verification link to ${destination}. Confirm it to activate your account.`}
      footer={
        <p className="text-sm text-muted-foreground">
          Wrong address?{" "}
          <Link href="/register" className="font-medium text-brand hover:underline">
            Update your account details
          </Link>
        </p>
      }
    >
      <div className="space-y-5">
        <div className="rounded-md border border-border bg-surface-muted px-4 py-3 text-sm text-muted-foreground">
          <p className="font-medium text-foreground">Didn&apos;t get the email?</p>
          <p className="mt-1 leading-6">
            Check your spam folder, or request a new verification link.
          </p>
        </div>
        <form action="#" method="post" className="space-y-4">
          <button
            type="submit"
            className="inline-flex h-11 w-full items-center justify-center rounded-md bg-brand px-4 text-sm font-medium text-brand-foreground transition-colors hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-surface"
          >
            Resend verification email
          </button>
        </form>
        <div className="text-center">
          <Link href="/sign-in" className="text-sm font-medium text-brand hover:underline">
            Back to sign in
          </Link>
        </div>
      </div>
    </AuthShell>
  );
}
