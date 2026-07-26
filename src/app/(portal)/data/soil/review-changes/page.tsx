import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { ReviewSoilChangesScreen } from "@/features/data/components/ReviewSoilChangesScreen";

export default async function SoilReviewChangesPage() {
  await assertPortalRouteAccess("/data/soil/review-changes");
  return <ReviewSoilChangesScreen />;
}
