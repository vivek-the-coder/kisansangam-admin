import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { SoilReassignVisitScreen } from "@/features/soil/components/SoilReassignVisitScreen";

export default async function SoilReassignVisitPage() {
  await assertPortalRouteAccess("/soil/reassign-visit");
  return <SoilReassignVisitScreen />;
}
