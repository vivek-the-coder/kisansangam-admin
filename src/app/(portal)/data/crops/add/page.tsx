import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { AddNewCropScreen } from "@/features/data/components/AddNewCropScreen";

export default async function CropsAddPage() {
  await assertPortalRouteAccess("/data/crops/add");
  return <AddNewCropScreen />;
}
