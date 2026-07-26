import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { AiRulesUpdateScreen } from "@/features/data/components/AiRulesUpdateScreen";

export default async function AiRulesUpdatePage() {
  await assertPortalRouteAccess("/data/ai-rules/update");
  return <AiRulesUpdateScreen />;
}
