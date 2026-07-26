import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { EditCropDetailsScreen } from "@/features/data/components/EditCropDetailsScreen";

export default async function CropsEditDemoPage() {
  await assertPortalRouteAccess("/data/crops/edit/demo");
  return <EditCropDetailsScreen />;
}
