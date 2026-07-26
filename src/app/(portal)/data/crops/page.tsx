import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { CropDatabaseManagementScreen } from "@/features/data/components/CropDatabaseManagementScreen";

export default async function DataCropsPage() {
  await assertPortalRouteAccess("/data/crops");
  return <CropDatabaseManagementScreen />;
}
