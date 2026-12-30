import type { ReactNode } from "react";
import { RoleShell } from "@/components/role-shell";

export default function ReviewerLayout({ children }: { children: ReactNode }) {
  return <RoleShell allowedRole="reviewer">{children}</RoleShell>;
}
