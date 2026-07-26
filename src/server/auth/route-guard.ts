import { redirect } from "next/navigation";
import { AuthError } from "@/lib/errors/auth-error";
import {
  isAdminRole,
  roleHasPermission,
  type AdminPermission,
  type AdminRole,
} from "@/lib/permissions/roles";
import { getRouteAccess } from "@/lib/permissions/route-access";
import { requireAdminSession, requireRole } from "@/server/auth/session";
import type { AdminSessionUser } from "@/types/admin";

export async function assertPortalRouteAccess(
  pathname: string,
): Promise<AdminSessionUser> {
  const user = await requireAdminSession();
  const access = getRouteAccess(pathname);
  if (!access) {
    return user;
  }

  try {
    if ("requireRole" in access) {
      await requireRole(access.requireRole);
      return user;
    }

    if ("requirePermission" in access) {
      ensurePermission(user, access.requirePermission);
      return user;
    }

    if ("requireAny" in access) {
      const ok = access.requireAny.some(
        (permission) =>
          isAdminRole(user.role) && roleHasPermission(user.role, permission),
      );
      if (!ok) {
        throw new AuthError("UNAUTHORIZED", "Missing required permission.");
      }
      return user;
    }
  } catch (error) {
    if (error instanceof AuthError && error.code === "UNAUTHORIZED") {
      redirect("/unauthorized");
    }
    throw error;
  }

  return user;
}

function ensurePermission(user: AdminSessionUser, permission: AdminPermission) {
  if (!isAdminRole(user.role) || !roleHasPermission(user.role, permission)) {
    throw new AuthError("UNAUTHORIZED", `Missing permission: ${permission}`);
  }
}

export function userHasPermission(
  user: AdminSessionUser,
  permission: AdminPermission,
): boolean {
  return isAdminRole(user.role) && roleHasPermission(user.role, permission);
}

export function userHasAnyRole(
  user: AdminSessionUser,
  roles: AdminRole[],
): boolean {
  return roles.includes(user.role as AdminRole);
}
