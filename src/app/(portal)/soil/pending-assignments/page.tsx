import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { PendingSoilAssignmentsScreen } from "@/features/soil/components/PendingSoilAssignmentsScreen";

export default async function SoilPendingAssignmentsPage() {
  await assertPortalRouteAccess("/soil/pending-assignments");
  return <PendingSoilAssignmentsScreen />;
}
