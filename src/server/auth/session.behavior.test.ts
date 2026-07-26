import { describe, expect, it, beforeEach, vi } from "vitest";

/**
 * Emulator-compatible authorization scenarios.
 * Documents expected route/session behavior without a live Firebase project.
 */

type Scenario =
  | "unauthenticated"
  | "unauthorized_role"
  | "inactive_admin"
  | "valid_admin"
  | "logged_out";

function resolveDestination(scenario: Scenario, preview: boolean): string {
  if (preview && process.env.NODE_ENV !== "production") {
    return "/dashboard";
  }

  switch (scenario) {
    case "unauthenticated":
    case "logged_out":
      return "/login";
    case "unauthorized_role":
    case "inactive_admin":
      return "/unauthorized";
    case "valid_admin":
      return "/dashboard";
    default:
      return "/login";
  }
}

describe("auth route access matrix", () => {
  beforeEach(() => {
    vi.unstubAllEnvs();
  });

  it("sends unauthenticated users to login", () => {
    expect(resolveDestination("unauthenticated", false)).toBe("/login");
  });

  it("sends unauthorized roles to unauthorized", () => {
    expect(resolveDestination("unauthorized_role", false)).toBe("/unauthorized");
  });

  it("sends inactive admins to unauthorized", () => {
    expect(resolveDestination("inactive_admin", false)).toBe("/unauthorized");
  });

  it("allows valid admin sessions into the portal", () => {
    expect(resolveDestination("valid_admin", false)).toBe("/dashboard");
  });

  it("treats logout/session removal as login redirect", () => {
    expect(resolveDestination("logged_out", false)).toBe("/login");
  });

  it("allows preview portal access only outside production", () => {
    vi.stubEnv("NODE_ENV", "development");
    expect(resolveDestination("unauthenticated", true)).toBe("/dashboard");

    vi.stubEnv("NODE_ENV", "production");
    expect(resolveDestination("unauthenticated", true)).toBe("/login");
  });
});
