import type { AdminPermission, AdminRole } from "./roles";

/**
 * Route access control configuration.
 * Maps route patterns to required permissions or roles.
 */

export type RouteAccess =
  | { requirePermission: AdminPermission }
  | { requireRole: AdminRole[] }
  | { requireAny: AdminPermission[] };

/**
 * Route access map.
 * Routes are matched by prefix (longest match wins).
 */
export const ROUTE_ACCESS: Record<string, RouteAccess> = {
  // Dashboard — accessible to all authenticated admins
  "/dashboard": { requirePermission: "dashboard.view" },

  // Users / Farmer Verification Management
  "/users": { requirePermission: "farmers.view" },

  // Subscriptions
  "/subscriptions": { requirePermission: "subscriptions.view" },

  // Finance routes
  "/finance/cost-profit": { requirePermission: "finance.view" },
  "/finance": {
    requireAny: ["finance.view", "finance.manage", "payments.manage"],
  },

  // Employees — admin+ roles only
  "/employees": {
    requireRole: ["admin", "super_admin", "operations_manager"],
  },

  // Soil Testing
  "/soil": { requirePermission: "soil.bookings.view" },

  // Land Leasing
  "/land-leasing": { requirePermission: "land.view" },

  // Data Management hubs — content managers, admins, and viewers can see
  "/data/crops": { requirePermission: "data.view" },
  "/data/soil": { requirePermission: "data.view" },
  "/data/fertilizer": { requirePermission: "data.view" },
  "/data/market-prices": { requirePermission: "data.view" },
  "/data/weather-alerts": { requirePermission: "data.view" },
  "/data/notifications": { requirePermission: "data.view" },
  "/data/language": { requirePermission: "data.view" },
  "/data/ai-rules": { requirePermission: "data.view" },
  "/data": { requirePermission: "data.view" },
};

/**
 * Get route access config for a given pathname.
 * Returns the longest matching route prefix.
 */
export function getRouteAccess(pathname: string): RouteAccess | undefined {
  // Find all matching routes
  const matches = Object.keys(ROUTE_ACCESS)
    .filter((route) => pathname === route || pathname.startsWith(route + "/"))
    .sort((a, b) => b.length - a.length); // longest first

  if (matches.length > 0) {
    return ROUTE_ACCESS[matches[0]];
  }

  return undefined;
}
