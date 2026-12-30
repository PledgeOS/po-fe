import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/server-auth";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your PledgeOS account overview.",
};

export default async function DashboardPage() {
  const session = await getServerSession();
  if (!session) {
    redirect("/sign-in?reason=auth-required&next=/dashboard");
  }

  return (
    <div className="min-h-full bg-surface-muted">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-2 font-semibold tracking-tight text-foreground">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-brand text-sm font-bold text-brand-foreground">P</span>
            <span>PledgeOS</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-muted-foreground">{session.user.email}</span>
            <form action="/api/auth/sign-out" method="post">
              <button type="submit" className="rounded-md border border-border px-3 py-1.5 font-medium text-foreground hover:bg-surface-muted">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand">Protected area</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">Welcome, {session.user.name}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
          This dashboard is only accessible with an authenticated session. Your session is
          validated on the server and protected routes are enforced by middleware.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-border bg-surface p-5">
            <p className="text-sm text-muted-foreground">Session status</p>
            <p className="mt-2 text-lg font-semibold text-foreground">Active</p>
          </div>
          <div className="rounded-lg border border-border bg-surface p-5">
            <p className="text-sm text-muted-foreground">Role</p>
            <p className="mt-2 text-lg font-semibold capitalize text-foreground">{session.user.role}</p>
          </div>
          <div className="rounded-lg border border-border bg-surface p-5">
            <p className="text-sm text-muted-foreground">Expires</p>
            <p className="mt-2 text-lg font-semibold text-foreground">{new Date(session.expiresAt).toLocaleString()}</p>
          </div>
        </div>
      </main>
    </div>
  );
}
