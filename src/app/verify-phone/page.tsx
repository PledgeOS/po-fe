import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";

export const metadata: Metadata = {
  title: "Verify your phone",
  description: "Enter the code sent to your phone to verify your PledgeOS account.",
};

type Props = {
  searchParams: Promise<{ phone?: string }>;
};

export default async function VerifyPhonePage({ searchParams }: Props) {
  const { phone } = await searchParams;
  const destination = phone || "your phone number";

  return (
    <AuthShell
      title="Verify your phone number"
      description={`We sent a 6-digit code to ${destination}. Enter it below to confirm your number.`}
      footer={
        <p className="text-sm text-muted-foreground">
          Prefer email verification?{" "}
          <Link href="/verify-email" className="font-medium text-brand hover:underline">
            Verify by email
          </Link>
        </p>
      }
    >
      <form className="space-y-5" action="#" method="post">
        <div className="space-y-1.5">
          <label htmlFor="code" className="block text-sm font-medium text-foreground">
            Verification code
          </label>
          <input
            id="code"
            name="code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            required
            maxLength={6}
            pattern="[0-9]{6}"
            className="block w-full rounded-md border border-border bg-background px-3 py-2.5 text-center font-mono text-lg tracking-[0.3em] text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="000000"
          />
          <p className="text-xs text-muted-foreground">Enter the 6-digit code from your message.</p>
        </div>
        <button
          type="submit"
          className="inline-flex h-11 w-full items-center justify-center rounded-md bg-brand px-4 text-sm font-medium text-brand-foreground transition-colors hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-surface"
        >
          Verify phone number
        </button>
        <div className="flex items-center justify-between text-sm">
          <button type="button" className="font-medium text-brand hover:underline">
            Resend code
          </button>
          <Link href="/sign-in" className="text-muted-foreground hover:text-foreground">
            Back to sign in
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}
