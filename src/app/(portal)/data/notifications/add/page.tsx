import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { AddNotificationTemplateScreen } from "@/features/data/components/AddNotificationTemplateScreen";

export default async function NotificationsAddPage() {
  await assertPortalRouteAccess("/data/notifications/add");
  return <AddNotificationTemplateScreen />;
}
