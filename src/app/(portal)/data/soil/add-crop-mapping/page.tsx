import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { AddCropMappingScreen } from "@/features/data/components/AddCropMappingScreen";

export default async function SoilAddCropMappingPage() {
  await assertPortalRouteAccess("/data/soil/add-crop-mapping");
  return <AddCropMappingScreen />;
}
