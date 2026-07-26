import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { mockCostProfitRepository } from "@/server/repositories/mock/cost-profit-mocks";
import { CostProfitDashboardScreen } from "@/features/finance/components/CostProfitDashboardScreen";

export default async function CostProfitPage() {
  await assertPortalRouteAccess("/finance/cost-profit");
  const data = await mockCostProfitRepository.getDashboard();
  return <CostProfitDashboardScreen data={data} />;
}
