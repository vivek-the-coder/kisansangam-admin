import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { SendAlertSuccessScreen } from "@/features/data/components/SendAlertSuccessScreen";

export default async function MarketPricesAlertSuccessPage() {
  await assertPortalRouteAccess("/data/market-prices/alert-success");
  return <SendAlertSuccessScreen />;
}
