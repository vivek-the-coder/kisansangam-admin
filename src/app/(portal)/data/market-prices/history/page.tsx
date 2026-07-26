import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { MarketPriceHistoryScreen } from "@/features/data/components/MarketPriceHistoryScreen";

export default async function MarketPricesHistoryPage() {
  await assertPortalRouteAccess("/data/market-prices/history");
  return <MarketPriceHistoryScreen />;
}
