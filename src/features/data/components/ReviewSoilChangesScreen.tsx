"use client";

import { DedicatedConfirmScreen } from "@/features/workflows/DedicatedWorkflowScreens";
import { batch56 } from "@/features/workflows/batch56Configs";

export function ReviewSoilChangesScreen() {
  return <DedicatedConfirmScreen config={batch56.reviewSoilChanges} />;
}
