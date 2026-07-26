import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { EmployeeAddedSuccessScreen } from "@/features/employees/components/EmployeeAddedSuccessScreen";

export default async function EmployeesAddedSuccessPage() {
  await assertPortalRouteAccess("/employees/added-success");
  return <EmployeeAddedSuccessScreen />;
}
