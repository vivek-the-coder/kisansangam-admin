import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { mockSoilRepository } from "@/server/repositories/mock/hub-mocks";
import { SoilFieldOperationsScreen } from "@/features/soil/components/SoilFieldOperationsScreen";

export default async function SoilPage() {
  await assertPortalRouteAccess("/soil");
  const rows = await mockSoilRepository.listBookings();
  return <SoilFieldOperationsScreen rows={rows} />;
}
