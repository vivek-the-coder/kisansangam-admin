import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { EditMarketPriceScreen } from "@/features/data/components/EditMarketPriceScreen";

export default async function MarketPricesEditPage() {
  await assertPortalRouteAccess("/data/market-prices/edit");
  return <EditMarketPriceScreen />;
}
