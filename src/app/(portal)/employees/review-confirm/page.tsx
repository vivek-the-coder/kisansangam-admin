import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { ReviewConfirmEmployeeScreen } from "@/features/employees/components/ReviewConfirmEmployeeScreen";

export default async function EmployeesReviewConfirmPage() {
  await assertPortalRouteAccess("/employees/review-confirm");
  return <ReviewConfirmEmployeeScreen />;
}
