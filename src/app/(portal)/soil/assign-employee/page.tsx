import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { SoilAssignEmployeeScreen } from "@/features/soil/components/SoilAssignEmployeeScreen";

export default async function SoilAssignEmployeePage() {
  await assertPortalRouteAccess("/soil/assign-employee");
  return <SoilAssignEmployeeScreen />;
}
