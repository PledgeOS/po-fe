import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/server-auth";
import type { UserRole } from "@/types/domain";
import { canAccessPath, homeForRole } from "@/lib/permissions";
import { AppNav } from "@/components/AppNav";

type RoleShellProps = {
  allowedRole: UserRole;
  children: ReactNode;
};

export async function RoleShell({ allowedRole, children }: RoleShellProps) {
  const session = await getServerSession();
  if (!session) {
    redirect("/sign-in?reason=auth-required");
  }
  if (session.user.role !== allowedRole) {
    redirect(homeForRole(session.user.role));
  }
  // defense-in-depth for nested paths
  if (!canAccessPath(session.user.role, `/${allowedRole}`)) {
    redirect(homeForRole(session.user.role));
  }

  return (
    <div className="min-h-full bg-surface-muted">
      <AppNav role={session.user.role} userEmail={session.user.email} />
      <main className="mx-auto w-full max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}
