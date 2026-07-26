import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { DuplicateFertilizerRuleScreen } from "@/features/data/components/DuplicateFertilizerRuleScreen";

export default async function FertilizerDuplicatePage() {
  await assertPortalRouteAccess("/data/fertilizer/duplicate");
  return <DuplicateFertilizerRuleScreen />;
}
