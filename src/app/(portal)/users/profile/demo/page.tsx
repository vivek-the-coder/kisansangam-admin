import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import {
  UserFullProfileScreen,
  defaultUserFullProfileData,
} from "@/features/users/components/UserFullProfileScreen";

export default async function UserFullProfilePage() {
  await assertPortalRouteAccess("/users/profile/demo");
  return <UserFullProfileScreen data={defaultUserFullProfileData} />;
}
