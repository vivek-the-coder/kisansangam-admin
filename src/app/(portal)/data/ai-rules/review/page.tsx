import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { AiRulesReviewScreen } from "@/features/data/components/AiRulesReviewScreen";

export default async function AiRulesReviewPage() {
  await assertPortalRouteAccess("/data/ai-rules/review");
  return <AiRulesReviewScreen />;
}
