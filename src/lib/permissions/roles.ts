export const ADMIN_ROLES = [
  "super_admin",
  "admin",
  "operations_manager",
  "soil_manager",
  "field_employee",
  "finance_manager",
  "support_agent",
  "content_manager",
  "viewer",
] as const;

export type AdminRole = (typeof ADMIN_ROLES)[number];

export const SESSION_COOKIE_NAME =
  process.env.ADMIN_SESSION_COOKIE_NAME || "__session";

export const SESSION_HOURS = Number(process.env.ADMIN_SESSION_EXPIRES_HOURS || 10);

/** Preview UI bypass — forced off in production. */
export function isPreviewMode(): boolean {
  if (process.env.NODE_ENV === "production") {
    return false;
  }
  return (
    process.env.ADMIN_UI_PREVIEW === "true" ||
    process.env.NEXT_PUBLIC_ADMIN_UI_PREVIEW === "true"
  );
}

export function isAdminRole(value: unknown): value is AdminRole {
  return typeof value === "string" && (ADMIN_ROLES as readonly string[]).includes(value);
}

export function formatRoleLabel(role: AdminRole | string): string {
  return role
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export type AdminPermission =
  | "farmers.view"
  | "farmers.edit"
  | "soil.bookings.view"
  | "soil.bookings.assign"
  | "soil.readings.submit"
  | "soil.reports.publish"
  | "payments.manage"
  | "finance.view"
  | "finance.manage"
  | "subscriptions.view"
  | "land.view"
  | "data.view"
  | "admins.roles.manage"
  | "notifications.send"
  | "dashboard.view";

const ALL_PERMISSIONS: AdminPermission[] = [
  "farmers.view",
  "farmers.edit",
  "soil.bookings.view",
  "soil.bookings.assign",
  "soil.readings.submit",
  "soil.reports.publish",
  "payments.manage",
  "finance.view",
  "finance.manage",
  "subscriptions.view",
  "land.view",
  "data.view",
  "admins.roles.manage",
  "notifications.send",
  "dashboard.view",
];

const ROLE_PERMISSIONS: Record<AdminRole, ReadonlySet<AdminPermission>> = {
  super_admin: new Set(ALL_PERMISSIONS),
  admin: new Set([
    "farmers.view",
    "farmers.edit",
    "soil.bookings.view",
    "soil.bookings.assign",
    "soil.readings.submit",
    "soil.reports.publish",
    "payments.manage",
    "finance.view",
    "finance.manage",
    "subscriptions.view",
    "land.view",
    "data.view",
    "notifications.send",
    "dashboard.view",
  ]),
  operations_manager: new Set([
    "farmers.view",
    "soil.bookings.view",
    "soil.bookings.assign",
    "land.view",
    "subscriptions.view",
    "notifications.send",
    "dashboard.view",
  ]),
  soil_manager: new Set([
    "farmers.view",
    "soil.bookings.view",
    "soil.bookings.assign",
    "soil.readings.submit",
    "soil.reports.publish",
    "data.view",
    "notifications.send",
    "dashboard.view",
  ]),
  field_employee: new Set([
    "soil.bookings.view",
    "soil.readings.submit",
    "dashboard.view",
  ]),
  finance_manager: new Set([
    "payments.manage",
    "finance.view",
    "finance.manage",
    "subscriptions.view",
    "notifications.send",
    "dashboard.view",
  ]),
  support_agent: new Set([
    "farmers.view",
    "dashboard.view",
    "notifications.send",
    "subscriptions.view",
  ]),
  content_manager: new Set([
    "dashboard.view",
    "notifications.send",
    "data.view",
  ]),
  viewer: new Set([
    "dashboard.view",
    "farmers.view",
    "soil.bookings.view",
    "finance.view",
    "subscriptions.view",
    "land.view",
    "data.view",
  ]),
};

export function roleHasPermission(role: AdminRole, permission: AdminPermission): boolean {
  return ROLE_PERMISSIONS[role].has(permission);
}

export function rolesWithPermission(permission: AdminPermission): AdminRole[] {
  return ADMIN_ROLES.filter((role) => roleHasPermission(role, permission));
}
