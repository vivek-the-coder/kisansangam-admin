import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { SoilCreateTaskScreen } from "@/features/soil/components/SoilCreateTaskScreen";

export default async function SoilCreateTaskPage() {
  await assertPortalRouteAccess("/soil/create-task");
  return <SoilCreateTaskScreen />;
}
