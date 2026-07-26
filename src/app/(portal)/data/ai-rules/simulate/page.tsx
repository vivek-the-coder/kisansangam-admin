import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { AiRulesSimulateScreen } from "@/features/data/components/AiRulesSimulateScreen";

export default async function AiRulesSimulatePage() {
  await assertPortalRouteAccess("/data/ai-rules/simulate");
  return <AiRulesSimulateScreen />;
}
