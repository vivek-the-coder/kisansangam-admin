import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { SoilPushedSuccessScreen } from "@/features/soil/components/SoilPushedSuccessScreen";

export default async function SoilPushedSuccessPage() {
  await assertPortalRouteAccess("/soil/pushed-success");
  return <SoilPushedSuccessScreen />;
}
