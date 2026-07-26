import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { AIRecommendationRulesScreen } from "@/features/data/components/AIRecommendationRulesScreen";

export default async function DataAiRulesPage() {
  await assertPortalRouteAccess("/data/ai-rules");
  return <AIRecommendationRulesScreen />;
}
