export const ADMIN_PROFILE_SCHEMA_VERSION = 1;

export type AdminProfile = {
  uid: string;
  fullName: string;
  email: string;
  role: string;
  department: string | null;
  employeeCode: string | null;
  active: boolean;
  photoUrl: string | null;
  lastLoginAt: string | null;
  createdAt: string;
  updatedAt: string;
  schemaVersion: number;
};

export type AdminSessionUser = {
  uid: string;
  email: string | null;
  name: string | null;
  photoUrl: string | null;
  role: string;
  permissionsVersion: number | null;
  active: boolean;
  profile: AdminProfile | null;
};
