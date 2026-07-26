import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { AiRulesEditWeightsScreen } from "@/features/data/components/AiRulesEditWeightsScreen";

export default async function AiRulesEditWeightsPage() {
  await assertPortalRouteAccess("/data/ai-rules/edit-weights");
  return <AiRulesEditWeightsScreen />;
}
