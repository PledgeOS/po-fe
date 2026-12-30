import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { AUTH_COOKIE_NAME, serializeSession } from "@/lib/auth";
import type { Session } from "@/lib/auth";
import { canAccessPath, homeForRole } from "@/lib/permissions";
import type { UserRole } from "@/types/domain";

const VALID_ROLES: UserRole[] = ["customer", "operator", "reviewer", "admin"];

function resolveRole(raw: string, email: string): UserRole {
  const v = raw.trim().toLowerCase();
  if ((VALID_ROLES as string[]).includes(v)) return v as UserRole;
  const local = email.split("@")[0]?.toLowerCase() ?? "";
  if (local.startsWith("admin")) return "admin";
  if (local.startsWith("reviewer")) return "reviewer";
  if (local.startsWith("operator")) return "operator";
  return "customer";
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const next = String(formData.get("next") || "");
  const role = resolveRole(String(formData.get("role") || ""), email);

  if (!email) {
    return NextResponse.redirect(new URL("/sign-in?reason=missing-email", request.url));
  }

  const session: Session = {
    user: {
      id: `usr_${Buffer.from(email).toString("base64url").slice(0, 12)}`,
      email,
      name: email.split("@")[0] || "User",
      role,
    },
    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString(),
  };

  const destination =
    next.startsWith("/") && canAccessPath(role, next) ? next : homeForRole(role);
  const response = NextResponse.redirect(new URL(destination, request.url));
  response.cookies.set({
    name: AUTH_COOKIE_NAME,
    value: serializeSession(session),
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return response;
}
