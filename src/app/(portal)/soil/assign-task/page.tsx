import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { SoilAssignTaskScreen } from "@/features/soil/components/SoilAssignTaskScreen";

export default async function SoilAssignTaskPage() {
  await assertPortalRouteAccess("/soil/assign-task");
  return <SoilAssignTaskScreen />;
}
