"use client";

import { DedicatedQueueScreen } from "@/features/workflows/DedicatedWorkflowScreens";
import { batch78 } from "@/features/workflows/batch78Configs";

export function AiRulesReviewScreen() {
  return <DedicatedQueueScreen config={batch78.aiRulesReview} />;
}
