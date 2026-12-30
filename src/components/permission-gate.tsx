import type { ReactNode } from "react";
import type { UserRole } from "@/types/domain";
import { hasPermission, type Permission } from "@/lib/permissions";

type PermissionGateProps = {
  role: UserRole | null | undefined;
  permission: Permission;
  children: ReactNode;
  fallback?: ReactNode;
};

export function PermissionGate({ role, permission, children, fallback = null }: PermissionGateProps) {
  if (!hasPermission(role, permission)) return <>{fallback}</>;
  return <>{children}</>;
}
