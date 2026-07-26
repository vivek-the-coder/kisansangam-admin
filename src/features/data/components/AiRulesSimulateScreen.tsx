"use client";

import { DedicatedDetailScreen } from "@/features/workflows/DedicatedWorkflowScreens";
import { batch78 } from "@/features/workflows/batch78Configs";

export function AiRulesSimulateScreen() {
  return <DedicatedDetailScreen config={batch78.aiRulesSimulate} />;
}
