import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { DisableCropConfirmationScreen } from "@/features/data/components/DisableCropConfirmationScreen";

export default async function CropsDisableConfirmPage() {
  await assertPortalRouteAccess("/data/crops/disable-confirm");
  return <DisableCropConfirmationScreen />;
}
