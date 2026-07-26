import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { SoilPushReportScreen } from "@/features/soil/components/SoilPushReportScreen";

export default async function SoilPushReportPage() {
  await assertPortalRouteAccess("/soil/push-report");
  return <SoilPushReportScreen />;
}
