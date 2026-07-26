import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { AddEmployeeFormScreen } from "@/features/employees/components/AddEmployeeFormScreen";

export default async function AddEmployeePage() {
  await assertPortalRouteAccess("/employees/add");
  return <AddEmployeeFormScreen />;
}
