import type { ReactNode } from "react";
import { RoleShell } from "@/components/role-shell";

export default function OperatorLayout({ children }: { children: ReactNode }) {
  return <RoleShell allowedRole="operator">{children}</RoleShell>;
}
