import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME, parseSession } from "@/lib/auth";
import type { Session } from "@/lib/auth";

export async function getServerSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  const value = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  return parseSession(value);
}
