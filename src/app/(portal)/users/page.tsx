import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import {
  UserVerificationManagementScreen,
  defaultUserVerificationData,
} from "@/features/users/components/UserVerificationManagementScreen";

export default async function UsersPage() {
  await assertPortalRouteAccess("/users");
  return <UserVerificationManagementScreen data={defaultUserVerificationData} />;
}
