import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  AUTH_COOKIE_NAME,
  isAuthPath,
  isProtectedPath,
  parseSession,
} from "@/lib/auth";
import { canAccessPath, homeForRole } from "@/lib/permissions";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = parseSession(request.cookies.get(AUTH_COOKIE_NAME)?.value);
  const isAuthenticated = session !== null;

  if (isProtectedPath(pathname) && !isAuthenticated) {
    const signInUrl = new URL("/sign-in", request.url);
    signInUrl.searchParams.set("next", pathname);
    signInUrl.searchParams.set("reason", "auth-required");
    return NextResponse.redirect(signInUrl);
  }

  if (isAuthPath(pathname) && isAuthenticated) {
    const next = request.nextUrl.searchParams.get("next");
    const destination =
      next && next.startsWith("/") && canAccessPath(session.user.role, next)
        ? next
        : homeForRole(session.user.role);
    return NextResponse.redirect(new URL(destination, request.url));
  }

  if (isAuthenticated && !canAccessPath(session.user.role, pathname)) {
    return NextResponse.redirect(new URL(homeForRole(session.user.role), request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|favicon.svg|.*\..*).*)"],
};
