import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { DataManagementReportsScreen } from "@/features/data/components/DataManagementReportsScreen";

export default async function DataPage() {
  await assertPortalRouteAccess("/data");
  return <DataManagementReportsScreen />;
}
