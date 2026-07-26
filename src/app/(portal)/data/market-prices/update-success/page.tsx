import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { UpdatePriceSuccessScreen } from "@/features/data/components/UpdatePriceSuccessScreen";

export default async function MarketPricesUpdateSuccessPage() {
  await assertPortalRouteAccess("/data/market-prices/update-success");
  return <UpdatePriceSuccessScreen />;
}
