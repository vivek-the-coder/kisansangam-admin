import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { SoilTaskDetailScreen } from "@/features/soil/components/SoilTaskDetailScreen";

export default async function SoilTaskDetailPage() {
  await assertPortalRouteAccess("/soil/tasks/demo");
  return <SoilTaskDetailScreen />;
}
