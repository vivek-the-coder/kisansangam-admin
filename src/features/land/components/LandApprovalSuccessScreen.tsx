"use client";

import { DedicatedSuccessScreen } from "@/features/workflows/DedicatedWorkflowScreens";
import { batch9 } from "@/features/workflows/batch9Configs";

export function LandApprovalSuccessScreen() {
  return <DedicatedSuccessScreen config={batch9.landApprovalSuccess} />;
}
