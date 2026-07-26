"use client";

import { DedicatedConfirmScreen } from "@/features/workflows/DedicatedWorkflowScreens";
import { batch78 } from "@/features/workflows/batch78Configs";

export function AiRulesApproveScreen() {
  return <DedicatedConfirmScreen config={batch78.aiRulesApprove} />;
}
