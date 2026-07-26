import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { mockLandRepository } from "@/server/repositories/mock/hub-mocks";
import { LandLeasingManagementScreen } from "@/features/land/components/LandLeasingManagementScreen";

export default async function LandLeasingPage() {
  await assertPortalRouteAccess("/land-leasing");
  const rows = await mockLandRepository.listListings();
  return <LandLeasingManagementScreen rows={rows} />;
}
