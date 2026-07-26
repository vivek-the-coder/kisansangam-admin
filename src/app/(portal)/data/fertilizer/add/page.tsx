import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { AddNewFertilizerRuleScreen } from "@/features/data/components/AddNewFertilizerRuleScreen";

export default async function FertilizerAddPage() {
  await assertPortalRouteAccess("/data/fertilizer/add");
  return <AddNewFertilizerRuleScreen />;
}
