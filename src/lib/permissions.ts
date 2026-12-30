import type { UserRole } from "@/types/domain";

export type Permission =
  | "loans:view"
  | "loans:create"
  | "offers:create"
  | "offers:approve"
  | "payments:record"
  | "custody:manage"
  | "users:manage"
  | "settings:manage"
  | "cases:review";

const ROLE_PERMISSIONS: Record<UserRole, readonly Permission[]> = {
  customer: ["loans:view", "payments:record"],
  operator: ["loans:view", "loans:create", "offers:create", "payments:record", "custody:manage"],
  reviewer: ["loans:view", "cases:review", "offers:approve"],
  admin: [
    "loans:view",
    "loans:create",
    "offers:create",
    "offers:approve",
    "payments:record",
    "custody:manage",
    "users:manage",
    "settings:manage",
    "cases:review",
  ],
};

export function hasPermission(role: UserRole | null | undefined, permission: Permission): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role].includes(permission);
}

export function canAccessPath(role: UserRole | null | undefined, pathname: string): boolean {
  if (pathname.startsWith("/admin")) return role === "admin";
  if (pathname.startsWith("/reviewer")) return role === "reviewer";
  if (pathname.startsWith("/operator")) return role === "operator";
  if (pathname.startsWith("/customer")) return role === "customer";
  return true;
}

export function homeForRole(role: UserRole): string {
  switch (role) {
    case "admin":
      return "/admin/dashboard";
    case "reviewer":
      return "/reviewer/dashboard";
    case "operator":
      return "/operator/dashboard";
    case "customer":
    default:
      return "/customer/dashboard";
  }
}

export type NavItem = {
  href: string;
  label: string;
  roles: readonly UserRole[];
};

export const NAV_ITEMS: readonly NavItem[] = [
  { href: "/customer/dashboard", label: "Dashboard", roles: ["customer"] },
  { href: "/customer/loans", label: "My Loans", roles: ["customer"] },
  { href: "/operator/dashboard", label: "Dashboard", roles: ["operator"] },
  { href: "/operator/queue", label: "Queue", roles: ["operator"] },
  { href: "/reviewer/dashboard", label: "Dashboard", roles: ["reviewer"] },
  { href: "/reviewer/cases", label: "Cases", roles: ["reviewer"] },
  { href: "/admin/dashboard", label: "Dashboard", roles: ["admin"] },
  { href: "/admin/users", label: "Users", roles: ["admin"] },
  { href: "/admin/settings", label: "Settings", roles: ["admin"] },
];

export function navItemsForRole(role: UserRole | null | undefined): NavItem[] {
  if (!role) return [];
  return NAV_ITEMS.filter((item) => item.roles.includes(role));
}
