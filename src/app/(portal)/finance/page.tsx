import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { mockFinanceRepository } from "@/server/repositories/mock/hub-mocks";
import { FinancialDashboardHub } from "@/features/finance/components/FinancialDashboardHub";

export default async function FinancePage() {
  await assertPortalRouteAccess("/finance");
  const [summary, payments] = await Promise.all([
    mockFinanceRepository.getSummary(),
    mockFinanceRepository.listRecentPayments(),
  ]);
  return <FinancialDashboardHub summary={summary} payments={payments} />;
}
