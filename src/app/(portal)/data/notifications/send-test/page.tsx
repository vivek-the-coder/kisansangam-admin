import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { SendTestNotificationScreen } from "@/features/data/components/SendTestNotificationScreen";

export default async function NotificationsSendTestPage() {
  await assertPortalRouteAccess("/data/notifications/send-test");
  return <SendTestNotificationScreen />;
}
