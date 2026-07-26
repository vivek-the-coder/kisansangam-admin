import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { FertilizerSaveConfirmationScreen } from "@/features/data/components/FertilizerSaveConfirmationScreen";

export default async function FertilizerSaveConfirmationPage() {
  await assertPortalRouteAccess("/data/fertilizer/save-confirmation");
  return <FertilizerSaveConfirmationScreen />;
}
