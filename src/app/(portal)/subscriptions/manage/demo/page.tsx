import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import {
  ManageSubscriptionDetailScreen,
  defaultManageSubscriptionDetailData,
} from "@/features/subscriptions/components/ManageSubscriptionDetailScreen";

export default async function ManageSubscriptionDetailPage() {
  await assertPortalRouteAccess("/subscriptions/manage/demo");
  return <ManageSubscriptionDetailScreen data={defaultManageSubscriptionDetailData} />;
}
