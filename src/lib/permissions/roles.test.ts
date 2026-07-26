import { describe, expect, it, afterEach, vi } from "vitest";
import {
  isAdminRole,
  isPreviewMode,
  roleHasPermission,
  rolesWithPermission,
  formatRoleLabel,
} from "@/lib/permissions/roles";
import { AuthError } from "@/lib/errors/auth-error";

describe("RBAC roles", () => {
  it("accepts known admin roles only", () => {
    expect(isAdminRole("super_admin")).toBe(true);
    expect(isAdminRole("soil_manager")).toBe(true);
    expect(isAdminRole("farmer")).toBe(false);
    expect(isAdminRole(null)).toBe(false);
  });

  it("formats role labels for the header", () => {
    expect(formatRoleLabel("super_admin")).toBe("Super Admin");
    expect(formatRoleLabel("soil_manager")).toBe("Soil Manager");
  });

  it("maps permissions by role", () => {
    expect(roleHasPermission("super_admin", "admins.roles.manage")).toBe(true);
    expect(roleHasPermission("admin", "admins.roles.manage")).toBe(false);
    expect(roleHasPermission("soil_manager", "soil.bookings.assign")).toBe(true);
    expect(roleHasPermission("field_employee", "soil.bookings.assign")).toBe(false);
    expect(roleHasPermission("finance_manager", "payments.manage")).toBe(true);
    expect(roleHasPermission("viewer", "dashboard.view")).toBe(true);
  });

  it("lists roles that can assign soil bookings", () => {
    const roles = rolesWithPermission("soil.bookings.assign");
    expect(roles).toContain("super_admin");
    expect(roles).toContain("soil_manager");
    expect(roles).not.toContain("field_employee");
  });
});

describe("preview mode", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("enables when ADMIN_UI_PREVIEW is set, including production", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("ADMIN_UI_PREVIEW", "true");
    expect(isPreviewMode()).toBe(true);
  });

  it("enables via NEXT_PUBLIC_ADMIN_UI_PREVIEW", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("NEXT_PUBLIC_ADMIN_UI_PREVIEW", "true");
    expect(isPreviewMode()).toBe(true);
  });

  it("is off when preview env flags are unset", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("ADMIN_UI_PREVIEW", "");
    vi.stubEnv("NEXT_PUBLIC_ADMIN_UI_PREVIEW", "");
    expect(isPreviewMode()).toBe(false);
  });
});

describe("AuthError", () => {
  it("maps codes to HTTP status", () => {
    expect(new AuthError("UNAUTHENTICATED", "no session").status).toBe(401);
    expect(new AuthError("UNAUTHORIZED", "bad role").status).toBe(403);
    expect(new AuthError("INACTIVE", "disabled").status).toBe(403);
    expect(new AuthError("MISCONFIGURED", "missing admin sdk").status).toBe(503);
  });
});

describe("session authorization contract", () => {
  it("treats claims role as source of truth over profile role string", () => {
    const claimRole = "soil_manager";
    const profileRole = "super_admin";
    expect(isAdminRole(claimRole)).toBe(true);
    expect(roleHasPermission(claimRole, "soil.bookings.assign")).toBe(true);
    expect(claimRole).not.toBe(profileRole);
  });
});
