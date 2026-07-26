"use client";

import { DedicatedSuccessScreen } from "@/features/workflows/DedicatedWorkflowScreens";
import { batch78 } from "@/features/workflows/batch78Configs";

export function SoilPushedSuccessScreen() {
  return <DedicatedSuccessScreen config={batch78.soilPushedSuccess} />;
}
