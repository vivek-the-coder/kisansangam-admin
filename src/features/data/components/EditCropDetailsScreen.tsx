"use client";

import { DedicatedFormScreen } from "@/features/workflows/DedicatedWorkflowScreens";
import { batch56 } from "@/features/workflows/batch56Configs";

export function EditCropDetailsScreen() {
  return <DedicatedFormScreen config={batch56.editCropDetails} />;
}
