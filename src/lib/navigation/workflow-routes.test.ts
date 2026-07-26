import { describe, expect, it } from "vitest";
import {
  WORKFLOW_SCREENS,
  getWorkflowByRoute,
  workflowsByBatch,
} from "@/lib/navigation/workflow-routes";
import { getPageMeta } from "@/lib/navigation/page-meta";
import { getRouteAccess } from "@/lib/permissions/route-access";
import {
  mockEmployeeService,
  mockDataService,
  mockSoilService,
} from "@/lib/services/mock-mutations";

describe("workflow registry Batches C–H", () => {
  it("registers 68 navigable workflow screens", () => {
    expect(WORKFLOW_SCREENS).toHaveLength(68);
    expect(workflowsByBatch("C")).toHaveLength(9);
    expect(workflowsByBatch("D")).toHaveLength(18);
    expect(workflowsByBatch("E")).toHaveLength(14);
    expect(workflowsByBatch("F")).toHaveLength(10);
    expect(workflowsByBatch("G")).toHaveLength(8);
    expect(workflowsByBatch("H")).toHaveLength(9);
  });

  it("maps Batch C routes and page meta", () => {
    const soil = getWorkflowByRoute("/soil/pending-assignments");
    expect(soil?.nodeId).toBe("6:6");
    expect(getPageMeta("/soil/pending-assignments").title).toBe(
      "Pending Soil Test Assignments",
    );
    expect(getPageMeta("/employees/add").figmaNodeId).toBe("9:644");
  });

  it("inherits hub route access for nested workflows", () => {
    expect(getRouteAccess("/soil/pending-assignments")).toEqual({
      requirePermission: "soil.bookings.view",
    });
    expect(getRouteAccess("/data/crops/add")).toEqual({
      requirePermission: "data.view",
    });
    expect(getRouteAccess("/land-leasing/approve")).toEqual({
      requirePermission: "land.view",
    });
    expect(getRouteAccess("/employees/add")).toEqual({
      requireRole: ["admin", "super_admin", "operations_manager"],
    });
  });

  it("covers every registered route with unique node IDs", () => {
    const routes = new Set(WORKFLOW_SCREENS.map((s) => s.route));
    const nodes = new Set(WORKFLOW_SCREENS.map((s) => s.nodeId));
    expect(routes.size).toBe(68);
    expect(nodes.size).toBe(68);
  });
});

describe("mock mutation services", () => {
  it("creates employees and soil tasks via typed mocks", async () => {
    const employee = await mockEmployeeService.createEmployee({
      fullName: "Priya Shah",
    });
    expect(employee.ok).toBe(true);

    const task = await mockSoilService.createTask({ farmer: "Ramesh" });
    expect(task.id).toMatch(/^ST-/);

    const entity = await mockDataService.saveEntity("crop", { name: "Wheat" });
    expect(entity.ok).toBe(true);
  });

  it("rejects incomplete employee creates", async () => {
    await expect(mockEmployeeService.createEmployee({ fullName: "" })).rejects.toThrow(
      /required/i,
    );
  });
});
