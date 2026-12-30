import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { AUTH_COOKIE_NAME, serializeSession } from "@/lib/auth";
import type { Session } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const next = String(formData.get("next") || "/dashboard");
  const safeNext = next.startsWith("/") ? next : "/dashboard";

  if (!email) {
    return NextResponse.redirect(new URL("/sign-in?reason=missing-email", request.url));
  }

  const session: Session = {
    user: {
      id: `usr_${Buffer.from(email).toString("base64url").slice(0, 12)}`,
      email,
      name: email.split("@")[0] || "User",
      role: "customer",
    },
    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString(),
  };

  const response = NextResponse.redirect(new URL(safeNext, request.url));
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
