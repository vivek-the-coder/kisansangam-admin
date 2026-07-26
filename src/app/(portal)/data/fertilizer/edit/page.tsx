import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { EditFertilizerRuleScreen } from "@/features/data/components/EditFertilizerRuleScreen";

export default async function FertilizerEditPage() {
  await assertPortalRouteAccess("/data/fertilizer/edit");
  return <EditFertilizerRuleScreen />;
}
