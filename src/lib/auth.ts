export const AUTH_COOKIE_NAME = "pledgeos_session";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  role: "customer" | "operator" | "reviewer" | "admin";
};

export type Session = {
  user: SessionUser;
  expiresAt: string;
};

export const PROTECTED_PATH_PREFIXES = ["/dashboard", "/loans", "/collateral", "/settings"];
export const AUTH_PATHS = ["/sign-in", "/register", "/forgot-password", "/reset-password"];

export function isProtectedPath(pathname: string): boolean {
  return PROTECTED_PATH_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function isAuthPath(pathname: string): boolean {
  return AUTH_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

export function parseSession(value: string | undefined): Session | null {
  if (!value) return null;
  try {
    const parsed = JSON.parse(value) as Session;
    if (!parsed?.user?.id || !parsed?.user?.email || !parsed?.expiresAt) return null;
    if (Number.isNaN(Date.parse(parsed.expiresAt))) return null;
    if (new Date(parsed.expiresAt).getTime() <= Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function serializeSession(session: Session): string {
  return JSON.stringify(session);
}
