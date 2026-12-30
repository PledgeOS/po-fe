import { getServerSession } from "@/lib/server-auth";
import { PermissionGate } from "@/components/permission-gate";

export default async function ReviewerDashboardPage() {
  const session = await getServerSession();
  const role = session?.user.role ?? null;
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-brand">Reviewer</p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">Dashboard</h1>
        <p className="mt-2 text-sm text-muted-foreground">Review cases and approve offers within policy.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="text-sm font-medium text-foreground">Case review</p>
          <p className="mt-1 text-sm text-muted-foreground">Inspect flagged loans and supporting evidence.</p>
          <PermissionGate role={role} permission="cases:review" fallback={<span className="mt-4 inline-flex text-sm text-muted-foreground">Not permitted</span>}>
            <span className="mt-4 inline-flex rounded-md border border-border px-3 py-2 text-sm text-foreground">Open cases</span>
          </PermissionGate>
        </div>
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="text-sm font-medium text-foreground">Approve offers</p>
          <p className="mt-1 text-sm text-muted-foreground">Approve or decline offers pending review.</p>
          <PermissionGate role={role} permission="offers:approve" fallback={<span className="mt-4 inline-flex text-sm text-muted-foreground">Not permitted</span>}>
            <span className="mt-4 inline-flex rounded-md bg-brand px-3 py-2 text-sm font-medium text-brand-foreground">Review offers</span>
          </PermissionGate>
        </div>
      </div>
    </div>
  );
}
