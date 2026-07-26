"use client";

import { DedicatedFormScreen } from "@/features/workflows/DedicatedWorkflowScreens";
import { batch78 } from "@/features/workflows/batch78Configs";

export function LanguageRequestReviewScreen() {
  return <DedicatedFormScreen config={batch78.languageRequestReview} />;
}
