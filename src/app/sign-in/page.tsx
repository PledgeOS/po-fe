import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your PledgeOS account.",
};

type Props = {
  searchParams: Promise<{ next?: string; reason?: string }>;
};

export default async function SignInPage({ searchParams }: Props) {
  const { next, reason } = await searchParams;
  const nextPath = next && next.startsWith("/") ? next : "/dashboard";

  return (
    <div className="flex min-h-full flex-1 flex-col bg-surface-muted">
      <header className="border-b border-border bg-surface/80">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-foreground">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-brand text-sm font-bold text-brand-foreground">P</span>
            <span>PledgeOS</span>
          </Link>
        </div>
      </header>
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">Sign in to your account</h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Access your loans, collateral records, and repayment activity.</p>
          </div>
          <div className="rounded-lg border border-border bg-surface p-6 shadow-sm">
            {reason === "auth-required" ? (
              <div className="mb-4 rounded-md border border-border bg-surface-muted px-4 py-3 text-sm text-muted-foreground" role="status">
                Please sign in to continue to <span className="font-medium text-foreground">{nextPath}</span>.
              </div>
            ) : null}
            {reason === "session-expired" ? (
              <div className="mb-4 rounded-md border border-border bg-surface-muted px-4 py-3 text-sm text-muted-foreground" role="status">
                Your session expired. Sign in again to continue.
              </div>
            ) : null}
            {reason === "forbidden" ? (
              <div className="mb-4 rounded-md border border-border bg-surface-muted px-4 py-3 text-sm text-muted-foreground" role="status">
                You do not have access to that area. Sign in with an authorized role.
              </div>
            ) : null}
            <form className="space-y-4" action="/api/auth/sign-in" method="post">
              <input type="hidden" name="next" value={nextPath} />
              <div className="space-y-1.5">
                <label htmlFor="email" className="block text-sm font-medium text-foreground">Email address</label>
                <input id="email" name="email" type="email" autoComplete="email" required className="block w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="you@example.com" />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="role" className="block text-sm font-medium text-foreground">Role</label>
                <select id="role" name="role" defaultValue="customer" className="block w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="customer">Customer</option>
                  <option value="operator">Operator</option>
                  <option value="reviewer">Reviewer</option>
                  <option value="admin">Admin</option>
                </select>
                <p className="text-xs text-muted-foreground">Demo sign-in: role determines which areas and actions are available.</p>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="password" className="block text-sm font-medium text-foreground">Password</label>
                <input id="password" name="password" type="password" autoComplete="current-password" required className="block w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Enter your password" />
              </div>
              <button type="submit" className="inline-flex h-11 w-full items-center justify-center rounded-md bg-brand px-4 text-sm font-medium text-brand-foreground transition-colors hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-surface">Sign in</button>
            </form>
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">Protected areas require an authenticated session.</p>
        </div>
      </div>
    </div>
  );
}
