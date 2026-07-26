import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { SoilCancelRequestScreen } from "@/features/soil/components/SoilCancelRequestScreen";

export default async function SoilCancelRequestPage() {
  await assertPortalRouteAccess("/soil/cancel-request");
  return <SoilCancelRequestScreen />;
}
