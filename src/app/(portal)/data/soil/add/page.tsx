import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { AddNewSoilTypeScreen } from "@/features/data/components/AddNewSoilTypeScreen";

export default async function SoilAddPage() {
  await assertPortalRouteAccess("/data/soil/add");
  return <AddNewSoilTypeScreen />;
}
