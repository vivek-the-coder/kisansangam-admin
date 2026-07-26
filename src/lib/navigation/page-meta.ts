import { WORKFLOW_SCREENS } from "./workflow-routes";

export type PageMeta = {
  title: string;
  subtitle: string;
  searchPlaceholder: string;
  figmaNodeId: string;
  slug: string;
  exportLabel?: string;
  exportVariant?: "outline-green" | "filled-green" | "filled-blue";
  /** When set, header primary/export button navigates here. */
  primaryHref?: string;
};

/** Header copy per hub route — keeps Batch A shell geometry, swaps titles only. */
const HUB_PAGE_META: Record<string, PageMeta> = {
  "/dashboard": {
    title: "Admin Dashboard",
    subtitle: "KisanSangam Control Center",
    searchPlaceholder: "Search users, invoices, soil tests...",
    figmaNodeId: "1:84",
    slug: "admin-overview-dashboard",
  },
  "/finance": {
    title: "Financial Dashboard",
    subtitle: "Revenue, payments, invoices and financial records",
    searchPlaceholder: "Search payment, user...",
    figmaNodeId: "1:472",
    slug: "financial-dashboard",
    exportLabel: "Export Report",
    exportVariant: "filled-green",
    primaryHref: "/finance",
  },
  "/finance/cost-profit": {
    title: "Cost & Profit Dashboard",
    subtitle: "Track revenue, expenses, profit and operating margin",
    searchPlaceholder: "Search cost, invoice, employee...",
    figmaNodeId: "1:2753",
    slug: "cost-and-profit-dashboard",
    exportLabel: "Export Profit Report",
    exportVariant: "filled-green",
    primaryHref: "/finance/failed-payments",
  },
  "/subscriptions": {
    title: "Subscription Management",
    subtitle: "Track plans, payments, invoices and subscription timelines.",
    searchPlaceholder: "Search subscriber, invoice, mobile...",
    figmaNodeId: "1:832",
    slug: "subscription-management",
    exportLabel: "Export",
    exportVariant: "filled-blue",
    primaryHref: "/subscriptions",
  },
  "/employees": {
    title: "Employee Management",
    subtitle: "Manage field team, roles, assignments and performance",
    searchPlaceholder: "Search employee, role, district...",
    figmaNodeId: "1:1163",
    slug: "employee-management",
    exportLabel: "+ Add Employee",
    exportVariant: "filled-green",
    primaryHref: "/employees/add",
  },
  "/users": {
    title: "Users & Verification",
    subtitle: "Manage farmers, land owners, documents and account status",
    searchPlaceholder: "Search name, mobile, district...",
    figmaNodeId: "1:1467",
    slug: "user-verification-management",
    exportLabel: "Verify Documents",
    exportVariant: "filled-green",
    primaryHref: "/users/pending-documents",
  },
  "/soil": {
    title: "Soil Testing Field Operations",
    subtitle: "Bookings, assignments and field visit status",
    searchPlaceholder: "Search booking, farmer, employee...",
    figmaNodeId: "1:1797",
    slug: "soil-testing-field-operations",
    exportLabel: "Create Task",
    exportVariant: "filled-green",
    primaryHref: "/soil/create-task",
  },
  "/land-leasing": {
    title: "Land Leasing Management",
    subtitle: "Listings, approvals and active leases",
    searchPlaceholder: "Search listing, village, owner...",
    figmaNodeId: "1:2078",
    slug: "land-leasing-management",
    exportLabel: "Pending Approvals",
    exportVariant: "filled-green",
    primaryHref: "/land-leasing/pending-approvals",
  },
  "/data": {
    title: "Data Management & Reports",
    subtitle: "Update platform data and export business records",
    searchPlaceholder: "Search data module or report...",
    figmaNodeId: "1:2385",
    slug: "data-management-reports",
  },
  "/data/crops": {
    title: "Crop Database",
    subtitle: "Manage crop data, suitability rules and growth stages",
    searchPlaceholder: "Search crop name, season, soil type...",
    figmaNodeId: "1:3374",
    slug: "crop-database-management",
    exportLabel: "+ Add Crop",
    exportVariant: "filled-green",
    primaryHref: "/data/crops/add",
  },
  "/data/soil": {
    title: "Soil Database",
    subtitle: "Manage soil types, nutrient rules and crop suitability",
    searchPlaceholder: "Search soil type, nutrient, crop...",
    figmaNodeId: "1:3636",
    slug: "soil-database-management",
    exportLabel: "+ Add Soil Type",
    exportVariant: "filled-green",
    primaryHref: "/data/soil/add",
  },
  "/data/fertilizer": {
    title: "Fertilizer Guide",
    subtitle: "Manage fertilizer types, quantity and crop schedules",
    searchPlaceholder: "Search crop, fertilizer, nutrient...",
    figmaNodeId: "1:3914",
    slug: "fertilizer-guide-management",
    exportLabel: "+ Add Fertilizer Rule",
    exportVariant: "filled-green",
    primaryHref: "/data/fertilizer/add",
  },
  "/data/market-prices": {
    title: "Market Prices",
    subtitle: "Manage mandi prices, crop trends and live market sync",
    searchPlaceholder: "Search crop, mandi, district…",
    figmaNodeId: "1:4220",
    slug: "market-prices-management",
    exportLabel: "Sync Prices",
    exportVariant: "filled-green",
    primaryHref: "/data/market-prices/edit",
  },
  "/data/weather-alerts": {
    title: "Weather Alert Rules",
    subtitle: "Manage rain, heat, cold and weather warning rules",
    searchPlaceholder: "Search alert rule, district, crop...",
    figmaNodeId: "1:4559",
    slug: "weather-alert-rules-management",
    exportLabel: "Add Alert Rule",
    exportVariant: "filled-green",
    primaryHref: "/data/weather-alerts/add",
  },
  "/data/notifications": {
    title: "Notification Templates",
    subtitle: "Manage SMS, email and app notification messages",
    searchPlaceholder: "Search template, category, channel…",
    figmaNodeId: "1:4909",
    slug: "notification-templates-management",
    exportLabel: "Add Template",
    exportVariant: "filled-green",
    primaryHref: "/data/notifications/add",
  },
  "/data/language": {
    title: "Language Content",
    subtitle: "Manage English, Hindi and Gujarati app content",
    searchPlaceholder: "Search screen text, language, key...",
    figmaNodeId: "1:5177",
    slug: "language-content-management",
    exportLabel: "Add Translation",
    exportVariant: "filled-green",
    primaryHref: "/data/language/add",
  },
  "/data/ai-rules": {
    title: "AI Recommendation Rules",
    subtitle: "Manage crop suitability, yield and profit model settings",
    searchPlaceholder: "Search crop, rule, factor, model...",
    figmaNodeId: "1:5426",
    slug: "ai-recommendation-rules",
    exportLabel: "Review Rules",
    exportVariant: "filled-green",
    primaryHref: "/data/ai-rules/review",
  },
};

const WORKFLOW_PAGE_META: Record<string, PageMeta> = Object.fromEntries(
  WORKFLOW_SCREENS.map((screen) => [
    screen.route,
    {
      title: screen.title,
      subtitle: screen.subtitle,
      searchPlaceholder: "Search…",
      figmaNodeId: screen.nodeId,
      slug: screen.slug,
    } satisfies PageMeta,
  ]),
);

export const PAGE_META: Record<string, PageMeta> = {
  ...HUB_PAGE_META,
  ...WORKFLOW_PAGE_META,
};

export function getPageMeta(pathname: string): PageMeta {
  if (PAGE_META[pathname]) {
    return PAGE_META[pathname]!;
  }
  const match = Object.keys(PAGE_META)
    .filter((route) => pathname.startsWith(`${route}/`))
    .sort((a, b) => b.length - a.length)[0];
  return PAGE_META[match ?? "/dashboard"]!;
}
