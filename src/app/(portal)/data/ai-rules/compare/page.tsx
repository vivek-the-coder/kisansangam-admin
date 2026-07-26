import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { AiRulesCompareScreen } from "@/features/data/components/AiRulesCompareScreen";

export default async function AiRulesComparePage() {
  await assertPortalRouteAccess("/data/ai-rules/compare");
  return <AiRulesCompareScreen />;
}
