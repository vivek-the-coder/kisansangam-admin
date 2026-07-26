import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { SoilSaveConfirmationScreen } from "@/features/data/components/SoilSaveConfirmationScreen";

export default async function SoilSaveConfirmationPage() {
  await assertPortalRouteAccess("/data/soil/save-confirmation");
  return <SoilSaveConfirmationScreen />;
}
