import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import {
  EmployeeManagementScreen,
  defaultEmployeeDashboard,
} from "@/features/employees/components/EmployeeManagementScreen";

export default async function EmployeesPage() {
  await assertPortalRouteAccess("/employees");
  return <EmployeeManagementScreen data={defaultEmployeeDashboard} />;
}
