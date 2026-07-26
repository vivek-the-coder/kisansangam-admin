import { FieldValue } from "firebase-admin/firestore";
import { getAdminFirestore } from "@/lib/firebase/admin";
import {
  ADMIN_PROFILE_SCHEMA_VERSION,
  type AdminProfile,
} from "@/types/admin";

export async function getAdminProfile(uid: string): Promise<AdminProfile | null> {
  const snap = await getAdminFirestore().collection("admins").doc(uid).get();
  if (!snap.exists) {
    return null;
  }
  const data = snap.data() ?? {};
  return {
    uid,
    fullName: String(data.fullName ?? ""),
    email: String(data.email ?? ""),
    role: String(data.role ?? ""),
    department: data.department == null ? null : String(data.department),
    employeeCode: data.employeeCode == null ? null : String(data.employeeCode),
    active: data.active !== false,
    photoUrl: data.photoUrl == null ? null : String(data.photoUrl),
    lastLoginAt: data.lastLoginAt?.toDate?.()?.toISOString?.() ?? data.lastLoginAt ?? null,
    createdAt: data.createdAt?.toDate?.()?.toISOString?.() ?? String(data.createdAt ?? ""),
    updatedAt: data.updatedAt?.toDate?.()?.toISOString?.() ?? String(data.updatedAt ?? ""),
    schemaVersion: Number(data.schemaVersion ?? ADMIN_PROFILE_SCHEMA_VERSION),
  };
}

type TouchAdminProfileInput = {
  uid: string;
  email: string | null;
  fullName: string | null;
  photoUrl: string | null;
  role: string;
};

/** Upserts profile metadata. Role in Firestore is informational; claims remain auth source of truth. */
export async function touchAdminProfileOnLogin(
  input: TouchAdminProfileInput,
): Promise<AdminProfile> {
  const ref = getAdminFirestore().collection("admins").doc(input.uid);
  const existing = await ref.get();
  const now = FieldValue.serverTimestamp();

  if (!existing.exists) {
    await ref.set({
      uid: input.uid,
      fullName: input.fullName ?? input.email ?? "Admin",
      email: input.email ?? "",
      role: input.role,
      department: null,
      employeeCode: null,
      active: true,
      photoUrl: input.photoUrl,
      lastLoginAt: now,
      createdAt: now,
      updatedAt: now,
      schemaVersion: ADMIN_PROFILE_SCHEMA_VERSION,
    });
  } else {
    const data = existing.data() ?? {};
    if (data.active === false) {
      return {
        ...(await getAdminProfile(input.uid))!,
        active: false,
      };
    }
    await ref.update({
      email: input.email ?? data.email ?? "",
      fullName: input.fullName ?? data.fullName ?? "Admin",
      photoUrl: input.photoUrl ?? data.photoUrl ?? null,
      // Keep stored role in sync for display/audit only — never trust for auth.
      role: input.role,
      lastLoginAt: now,
      updatedAt: now,
      schemaVersion: ADMIN_PROFILE_SCHEMA_VERSION,
    });
  }

  return (await getAdminProfile(input.uid))!;
}
