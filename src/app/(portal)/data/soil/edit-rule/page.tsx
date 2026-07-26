import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { EditSoilRuleScreen } from "@/features/data/components/EditSoilRuleScreen";

export default async function SoilEditRulePage() {
  await assertPortalRouteAccess("/data/soil/edit-rule");
  return <EditSoilRuleScreen />;
}
