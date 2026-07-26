import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { LandDocumentsScreen } from "@/features/land/components/LandDocumentsScreen";

export default async function LandDocumentsPage() {
  await assertPortalRouteAccess("/land-leasing/documents");
  return <LandDocumentsScreen />;
}
