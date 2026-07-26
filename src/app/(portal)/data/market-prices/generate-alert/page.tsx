import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { GeneratePriceAlertScreen } from "@/features/data/components/GeneratePriceAlertScreen";

export default async function MarketPricesGenerateAlertPage() {
  await assertPortalRouteAccess("/data/market-prices/generate-alert");
  return <GeneratePriceAlertScreen />;
}
