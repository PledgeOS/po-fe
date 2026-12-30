import type { ReactNode } from "react";
import { RoleShell } from "@/components/role-shell";

export default function CustomerLayout({ children }: { children: ReactNode }) {
  return <RoleShell allowedRole="customer">{children}</RoleShell>;
}
