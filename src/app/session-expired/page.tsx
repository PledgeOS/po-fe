import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";

export const metadata: Metadata = {
  title: "Session expired",
  description: "Your PledgeOS session has expired. Sign in again to continue.",
};

export default function SessionExpiredPage() {
  return (
    <AuthShell
      title="Your session has expired"
      description="For your security, we signed you out after a period of inactivity. Sign in again to continue where you left off."
      footer={
        <p className="text-sm text-muted-foreground">
          Need help?{" "}
          <Link href="/forgot-password" className="font-medium text-brand hover:underline">
            Reset your password
          </Link>
        </p>
      }
    >
      <div className="space-y-5">
        <div className="rounded-md border border-border bg-surface-muted px-4 py-3 text-sm leading-6 text-muted-foreground">
          Any unsaved changes may have been lost. Your account and loan data remain safe.
        </div>
        <Link
          href="/sign-in"
          className="inline-flex h-11 w-full items-center justify-center rounded-md bg-brand px-4 text-sm font-medium text-brand-foreground transition-colors hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-surface"
        >
          Sign in again
        </Link>
        <div className="text-center">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
            Return to home
          </Link>
        </div>
      </div>
    </AuthShell>
  );
}
