"use client";

import { DedicatedConfirmScreen } from "@/features/workflows/DedicatedWorkflowScreens";
import { batch9 } from "@/features/workflows/batch9Configs";

export function LandApproveScreen() {
  return <DedicatedConfirmScreen config={batch9.landApprove} />;
}
