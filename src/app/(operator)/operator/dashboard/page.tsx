import { getServerSession } from "@/lib/server-auth";
import { PermissionGate } from "@/components/permission-gate";

export default async function OperatorDashboardPage() {
  const session = await getServerSession();
  const role = session?.user.role ?? null;
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-brand">Operator</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Dashboard</h1>
        <p className="mt-2 text-sm text-muted-foreground">Manage intake, offers, custody, and repayments.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="text-sm font-medium text-foreground">Create loan offer</p>
          <p className="mt-1 text-sm text-muted-foreground">Issue terms for appraised collateral.</p>
          <PermissionGate role={role} permission="offers:create" fallback={<span className="mt-4 inline-flex text-sm text-muted-foreground">Not permitted</span>}>
            <span className="mt-4 inline-flex rounded-md bg-brand px-3 py-2 text-sm font-medium text-brand-foreground">New offer</span>
          </PermissionGate>
        </div>
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="text-sm font-medium text-foreground">Manage custody</p>
          <p className="mt-1 text-sm text-muted-foreground">Record intake and release events.</p>
          <PermissionGate role={role} permission="custody:manage" fallback={<span className="mt-4 inline-flex text-sm text-muted-foreground">Not permitted</span>}>
            <span className="mt-4 inline-flex rounded-md border border-border px-3 py-2 text-sm text-foreground">Open custody</span>
          </PermissionGate>
        </div>
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="text-sm font-medium text-foreground">Record payment</p>
          <p className="mt-1 text-sm text-muted-foreground">Post a repayment received in branch.</p>
          <PermissionGate role={role} permission="payments:record" fallback={<span className="mt-4 inline-flex text-sm text-muted-foreground">Not permitted</span>}>
            <span className="mt-4 inline-flex rounded-md border border-border px-3 py-2 text-sm text-foreground">Record</span>
          </PermissionGate>
        </div>
      </div>
    </div>
  );
}
