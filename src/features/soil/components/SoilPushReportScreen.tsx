"use client";

import { DedicatedFormScreen } from "@/features/workflows/DedicatedWorkflowScreens";
import { batch78 } from "@/features/workflows/batch78Configs";

export function SoilPushReportScreen() {
  return <DedicatedFormScreen config={batch78.soilPushReport} />;
}
