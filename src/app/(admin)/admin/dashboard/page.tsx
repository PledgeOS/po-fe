import { getServerSession } from "@/lib/server-auth";
import { PermissionGate } from "@/components/permission-gate";

export default async function AdminDashboardPage() {
  const session = await getServerSession();
  const role = session?.user.role ?? null;
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-brand">Admin</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Dashboard</h1>
        <p className="mt-2 text-sm text-muted-foreground">Administer users, settings, and oversight.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="text-sm font-medium text-foreground">User management</p>
          <p className="mt-1 text-sm text-muted-foreground">Manage staff roles and access.</p>
          <PermissionGate role={role} permission="users:manage" fallback={<span className="mt-4 inline-flex text-sm text-muted-foreground">Not permitted</span>}>
            <span className="mt-4 inline-flex rounded-md bg-brand px-3 py-2 text-sm font-medium text-brand-foreground">Manage users</span>
          </PermissionGate>
        </div>
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="text-sm font-medium text-foreground">System settings</p>
          <p className="mt-1 text-sm text-muted-foreground">Configure operational and policy settings.</p>
          <PermissionGate role={role} permission="settings:manage" fallback={<span className="mt-4 inline-flex text-sm text-muted-foreground">Not permitted</span>}>
            <span className="mt-4 inline-flex rounded-md border border-border px-3 py-2 text-sm text-foreground">Open settings</span>
          </PermissionGate>
        </div>
      </div>
    </div>
  );
}
