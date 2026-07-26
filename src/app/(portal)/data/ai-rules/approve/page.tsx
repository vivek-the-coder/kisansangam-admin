import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { AiRulesApproveScreen } from "@/features/data/components/AiRulesApproveScreen";

export default async function AiRulesApprovePage() {
  await assertPortalRouteAccess("/data/ai-rules/approve");
  return <AiRulesApproveScreen />;
}
