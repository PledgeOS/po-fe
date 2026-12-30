import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/server-auth";
import { homeForRole } from "@/lib/permissions";

export default async function DashboardPage() {
  const session = await getServerSession();
  if (!session) {
    redirect("/sign-in?reason=auth-required&next=/dashboard");
  }
  redirect(homeForRole(session.user.role));
}
