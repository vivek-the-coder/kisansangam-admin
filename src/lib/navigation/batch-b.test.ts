import { describe, expect, it } from "vitest";
import { getRouteAccess } from "@/lib/permissions/route-access";
import { getPageMeta } from "@/lib/navigation/page-meta";
import { roleHasPermission } from "@/lib/permissions/roles";

describe("Batch B route access", () => {
  it("maps finance and subscription hubs", () => {
    expect(getRouteAccess("/finance")).toEqual({
      requireAny: ["finance.view", "finance.manage", "payments.manage"],
    });
    expect(getRouteAccess("/subscriptions")).toEqual({
      requirePermission: "subscriptions.view",
    });
    expect(getRouteAccess("/soil")).toEqual({
      requirePermission: "soil.bookings.view",
    });
    expect(getRouteAccess("/data/crops")).toEqual({
      requirePermission: "data.view",
    });
  });

  it("grants finance_manager subscription and payment permissions", () => {
    expect(roleHasPermission("finance_manager", "subscriptions.view")).toBe(true);
    expect(roleHasPermission("finance_manager", "payments.manage")).toBe(true);
    expect(roleHasPermission("field_employee", "finance.view")).toBe(false);
  });
});

describe("page meta", () => {
  it("resolves Batch B titles", () => {
    expect(getPageMeta("/finance").figmaNodeId).toBe("1:472");
    expect(getPageMeta("/subscriptions").title).toBe("Subscription Management");
    expect(getPageMeta("/data/ai-rules").figmaNodeId).toBe("1:5426");
  });
});
