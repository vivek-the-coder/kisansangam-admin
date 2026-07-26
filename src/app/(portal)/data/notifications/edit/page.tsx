import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { EditNotificationTemplateScreen } from "@/features/data/components/EditNotificationTemplateScreen";

export default async function NotificationsEditPage() {
  await assertPortalRouteAccess("/data/notifications/edit");
  return <EditNotificationTemplateScreen />;
}
