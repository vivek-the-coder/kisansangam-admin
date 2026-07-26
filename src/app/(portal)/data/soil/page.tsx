import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { SoilDatabaseManagementScreen } from "@/features/data/components/SoilDatabaseManagementScreen";

export default async function DataSoilPage() {
  await assertPortalRouteAccess("/data/soil");
  return <SoilDatabaseManagementScreen />;
}
