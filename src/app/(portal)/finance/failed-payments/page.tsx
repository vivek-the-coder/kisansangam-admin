import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { FailedPaymentsScreen } from "@/features/finance/components/FailedPaymentsScreen";

export default async function FinanceFailedPaymentsPage() {
  await assertPortalRouteAccess("/finance/failed-payments");
  return <FailedPaymentsScreen />;
}
