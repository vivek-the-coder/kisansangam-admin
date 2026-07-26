import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { FertilizerCropGuideScreen } from "@/features/data/components/FertilizerCropGuideScreen";

export default async function FertilizerCropGuidePage() {
  await assertPortalRouteAccess("/data/fertilizer/crop-guide");
  return <FertilizerCropGuideScreen />;
}
