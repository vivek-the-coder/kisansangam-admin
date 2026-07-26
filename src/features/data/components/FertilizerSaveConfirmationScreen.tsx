"use client";

import { DedicatedSuccessScreen } from "@/features/workflows/DedicatedWorkflowScreens";
import { batch56 } from "@/features/workflows/batch56Configs";

export function FertilizerSaveConfirmationScreen() {
  return <DedicatedSuccessScreen config={batch56.fertilizerSaveConfirmation} />;
}
