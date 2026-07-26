import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { NotificationTemplatesManagementScreen } from "@/features/data/components/NotificationTemplatesManagementScreen";

export default async function DataNotificationsPage() {
  await assertPortalRouteAccess("/data/notifications");
  return <NotificationTemplatesManagementScreen />;
}
