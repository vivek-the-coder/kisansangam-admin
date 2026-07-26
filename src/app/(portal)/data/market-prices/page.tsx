import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { MarketPricesManagementScreen } from "@/features/data/components/MarketPricesManagementScreen";

export default async function DataMarketPricesPage() {
  await assertPortalRouteAccess("/data/market-prices");
  return <MarketPricesManagementScreen />;
}
