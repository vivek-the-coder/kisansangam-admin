import { cookies } from "next/headers";
import type { DecodedIdToken } from "firebase-admin/auth";
import { getAdminAuth, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import { AuthError } from "@/lib/errors/auth-error";
import {
  SESSION_COOKIE_NAME,
  SESSION_HOURS,
  isAdminRole,
  isPreviewMode,
  type AdminPermission,
  type AdminRole,
  roleHasPermission,
} from "@/lib/permissions/roles";
import {
  getAdminProfile,
  touchAdminProfileOnLogin,
} from "@/server/repositories/admin-profile.repository";
import type { AdminSessionUser } from "@/types/admin";

function claimRole(token: DecodedIdToken): AdminRole | null {
  const role = typeof token.role === "string" ? token.role.trim().toLowerCase() : "";
  if (isAdminRole(role)) {
    return role;
  }
  // Legacy boolean claim used by some soil functions
  if (token.admin === true) {
    return "admin";
  }
  return null;
}

export async function verifyIdTokenClaims(idToken: string): Promise<{
  decoded: DecodedIdToken;
  role: AdminRole;
}> {
  if (!isFirebaseAdminConfigured() && !process.env.FIREBASE_AUTH_EMULATOR_HOST) {
    throw new AuthError(
      "MISCONFIGURED",
      "Firebase Admin credentials are not configured.",
    );
  }

  const decoded = await getAdminAuth().verifyIdToken(idToken, true);
  const role = claimRole(decoded);
  if (!role) {
    throw new AuthError(
      "UNAUTHORIZED",
      "This account does not have an admin role claim.",
    );
  }
  return { decoded, role };
}

export async function createAdminSessionCookie(idToken: string): Promise<{
  sessionCookie: string;
  user: AdminSessionUser;
}> {
  const { decoded, role } = await verifyIdTokenClaims(idToken);

  const profile = await touchAdminProfileOnLogin({
    uid: decoded.uid,
    email: decoded.email ?? null,
    fullName: decoded.name ?? null,
    photoUrl: decoded.picture ?? null,
    role,
  });

  if (!profile.active) {
    throw new AuthError("INACTIVE", "This admin account is deactivated.");
  }

  const expiresIn = SESSION_HOURS * 60 * 60 * 1000;
  const sessionCookie = await getAdminAuth().createSessionCookie(idToken, {
    expiresIn,
  });

  return {
    sessionCookie,
    user: toSessionUser(decoded, role, profile),
  };
}

export async function verifySessionCookie(
  sessionCookie: string,
): Promise<AdminSessionUser> {
  if (!isFirebaseAdminConfigured() && !process.env.FIREBASE_AUTH_EMULATOR_HOST) {
    throw new AuthError(
      "MISCONFIGURED",
      "Firebase Admin credentials are not configured.",
    );
  }

  const decoded = await getAdminAuth().verifySessionCookie(sessionCookie, true);
  const role = claimRole(decoded);
  if (!role) {
    throw new AuthError("UNAUTHORIZED", "Missing admin role claim.");
  }

  const profile = await getAdminProfile(decoded.uid);
  if (profile && !profile.active) {
    throw new AuthError("INACTIVE", "This admin account is deactivated.");
  }

  return toSessionUser(decoded, role, profile);
}

function toSessionUser(
  decoded: DecodedIdToken,
  role: AdminRole,
  profile: Awaited<ReturnType<typeof getAdminProfile>>,
): AdminSessionUser {
  return {
    uid: decoded.uid,
    email: decoded.email ?? profile?.email ?? null,
    name: decoded.name ?? profile?.fullName ?? decoded.email ?? "Admin",
    photoUrl: decoded.picture ?? profile?.photoUrl ?? null,
    role,
    permissionsVersion:
      typeof decoded.permissionsVersion === "number"
        ? decoded.permissionsVersion
        : null,
    active: profile?.active !== false,
    profile,
  };
}

export async function requireAdminSession(): Promise<AdminSessionUser> {
  if (isPreviewMode()) {
    return {
      uid: "preview-admin",
      email: "preview@kisansangam.in",
      name: "Admin",
      photoUrl: null,
      role: "super_admin",
      permissionsVersion: 1,
      active: true,
      profile: null,
    };
  }

  const jar = await cookies();
  const sessionCookie = jar.get(SESSION_COOKIE_NAME)?.value;
  if (!sessionCookie) {
    throw new AuthError("UNAUTHENTICATED", "No admin session.");
  }

  return verifySessionCookie(sessionCookie);
}

export async function requireRole(
  allowed: AdminRole[],
): Promise<AdminSessionUser> {
  const user = await requireAdminSession();
  if (!allowed.includes(user.role as AdminRole)) {
    throw new AuthError(
      "UNAUTHORIZED",
      `Role "${user.role}" is not permitted for this action.`,
    );
  }
  return user;
}

export async function requirePermission(
  permission: AdminPermission,
): Promise<AdminSessionUser> {
  const user = await requireAdminSession();
  if (!isAdminRole(user.role) || !roleHasPermission(user.role, permission)) {
    throw new AuthError(
      "UNAUTHORIZED",
      `Missing permission: ${permission}`,
    );
  }
  return user;
}

export { SESSION_COOKIE_NAME, SESSION_HOURS };
