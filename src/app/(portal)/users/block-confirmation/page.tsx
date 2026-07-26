import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import {
  BlockUserConfirmationScreen,
  defaultBlockUserConfirmationData,
} from "@/features/users/components/BlockUserConfirmationScreen";

export default async function BlockUserConfirmationPage() {
  await assertPortalRouteAccess("/users/block-confirmation");
  return <BlockUserConfirmationScreen data={defaultBlockUserConfirmationData} />;
}
