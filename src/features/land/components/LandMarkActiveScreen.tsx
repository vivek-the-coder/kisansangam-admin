"use client";

import { DedicatedFormScreen } from "@/features/workflows/DedicatedWorkflowScreens";
import { batch9 } from "@/features/workflows/batch9Configs";

export function LandMarkActiveScreen() {
  return <DedicatedFormScreen config={batch9.landMarkActive} />;
}
