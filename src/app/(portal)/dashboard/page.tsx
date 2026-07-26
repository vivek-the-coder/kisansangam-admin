import { AdminOverviewDashboard } from "@/features/dashboard/components/AdminOverviewDashboard";
import { assertPortalRouteAccess } from "@/server/auth/route-guard";

export default async function DashboardPage() {
  await assertPortalRouteAccess("/dashboard");
  return <AdminOverviewDashboard />;
}
