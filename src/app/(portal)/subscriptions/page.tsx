import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { mockSubscriptionRepository } from "@/server/repositories/mock/hub-mocks";
import { SubscriptionManagementHub } from "@/features/subscriptions/components/SubscriptionManagementHub";

export default async function SubscriptionsPage() {
  await assertPortalRouteAccess("/subscriptions");
  const [summary, rows] = await Promise.all([
    mockSubscriptionRepository.getSummary(),
    mockSubscriptionRepository.listSubscriptions(),
  ]);
  return <SubscriptionManagementHub summary={summary} rows={rows} />;
}
