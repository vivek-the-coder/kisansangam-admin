import { redirect } from "next/navigation";
import { AuthError } from "@/lib/errors/auth-error";
import { requireAdminSession } from "@/server/auth/session";
import { AdminShell } from "@/components/layout/AdminShell";

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  try {
    const user = await requireAdminSession();
    return <AdminShell user={user}>{children}</AdminShell>;
  } catch (error) {
    if (error instanceof AuthError) {
      if (error.code === "UNAUTHORIZED" || error.code === "INACTIVE") {
        redirect("/unauthorized");
      }
      if (error.code === "MISCONFIGURED") {
        redirect("/login?error=misconfigured");
      }
    }
    redirect("/login");
  }
}
