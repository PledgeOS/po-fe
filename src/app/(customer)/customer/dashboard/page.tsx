import { getServerSession } from "@/lib/server-auth";
import { PermissionGate } from "@/components/permission-gate";

export default async function CustomerDashboardPage() {
  const session = await getServerSession();
  const role = session?.user.role ?? null;
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-brand">Customer</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Dashboard</h1>
        <p className="mt-2 text-sm text-muted-foreground">View your loans and manage repayments.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="text-sm font-medium text-foreground">My loans</p>
          <p className="mt-1 text-sm text-muted-foreground">Track active and past loan agreements.</p>
          <PermissionGate role={role} permission="loans:view">
            <span className="mt-4 inline-flex rounded-md border border-border px-3 py-2 text-sm text-foreground">View loans</span>
          </PermissionGate>
        </div>
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="text-sm font-medium text-foreground">Make a payment</p>
          <p className="mt-1 text-sm text-muted-foreground">Record a repayment against an active loan.</p>
          <PermissionGate
            role={role}
            permission="payments:record"
            fallback={<span className="mt-4 inline-flex text-sm text-muted-foreground">Not permitted</span>}
          >
            <span className="mt-4 inline-flex rounded-md bg-brand px-3 py-2 text-sm font-medium text-brand-foreground">Record payment</span>
          </PermissionGate>
        </div>
      </div>
    </div>
  );
}
