import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { PreviewNotificationScreen } from "@/features/data/components/PreviewNotificationScreen";

export default async function NotificationsPreviewPage() {
  await assertPortalRouteAccess("/data/notifications/preview");
  return <PreviewNotificationScreen />;
}
