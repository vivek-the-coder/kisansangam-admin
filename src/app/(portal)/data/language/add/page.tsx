import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { AddLanguageContentScreen } from "@/features/data/components/AddLanguageContentScreen";

export default async function LanguageAddPage() {
  await assertPortalRouteAccess("/data/language/add");
  return <AddLanguageContentScreen />;
}
