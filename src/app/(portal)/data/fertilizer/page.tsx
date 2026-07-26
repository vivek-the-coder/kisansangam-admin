import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { FertilizerGuideManagementScreen } from "@/features/data/components/FertilizerGuideManagementScreen";

export default async function DataFertilizerPage() {
  await assertPortalRouteAccess("/data/fertilizer");
  return <FertilizerGuideManagementScreen />;
}
