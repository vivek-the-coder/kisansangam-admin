import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { DisableFertilizerRuleScreen } from "@/features/data/components/DisableFertilizerRuleScreen";

export default async function FertilizerDisablePage() {
  await assertPortalRouteAccess("/data/fertilizer/disable");
  return <DisableFertilizerRuleScreen />;
}
