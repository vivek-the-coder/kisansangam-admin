/**
 * Navigation configuration for admin portal sidebar.
 * Icons sourced from /figma-assets/admin-overview-dashboard/
 */

export type NavItem = {
  /** Display label */
  label: string;
  /** Route href */
  href: string;
  /** Icon filename from /figma-assets/admin-overview-dashboard/ */
  icon?: string;
  /** Optional child nav items (sub-menu) */
  children?: NavItem[];
  /** Route prefixes that should highlight this nav item (for active matching) */
  match?: string[];
  /** When true, only exact pathname equality counts as active */
  exact?: boolean;
};

export const NAV_CONFIG: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "layout-dashboard.svg",
    match: ["/dashboard"],
  },
  {
    label: "Users",
    href: "/users",
    icon: "users.svg",
    match: ["/users"],
  },
  {
    label: "Subscriptions",
    href: "/subscriptions",
    icon: "credit-card.svg",
    match: ["/subscriptions"],
  },
  {
    label: "Finance",
    href: "/finance",
    icon: "banknote.svg",
    match: ["/finance"],
    children: [
      {
        label: "Finance Dashboard",
        href: "/finance",
        match: ["/finance"],
        exact: true,
      },
      {
        label: "Cost & Profit",
        href: "/finance/cost-profit",
        match: ["/finance/cost-profit"],
      },
    ],
  },
  {
    label: "Employees",
    href: "/employees",
    icon: "briefcase.svg",
    match: ["/employees"],
  },
  {
    label: "Soil Testing",
    href: "/soil",
    icon: "microscope.svg",
    match: ["/soil"],
  },
  {
    label: "Land Leasing",
    href: "/land-leasing",
    icon: "map.svg",
    match: ["/land-leasing"],
  },
  {
    label: "Data Management",
    href: "/data",
    icon: "database.svg",
    match: ["/data"],
    children: [
      {
        label: "Crop Database",
        href: "/data/crops",
        match: ["/data/crops"],
      },
      {
        label: "Soil Database",
        href: "/data/soil",
        match: ["/data/soil"],
      },
      {
        label: "Fertilizer Guide",
        href: "/data/fertilizer",
        match: ["/data/fertilizer"],
      },
      {
        label: "Market Prices",
        href: "/data/market-prices",
        match: ["/data/market-prices"],
      },
      {
        label: "Weather Alert Rules",
        href: "/data/weather-alerts",
        match: ["/data/weather-alerts"],
      },
      {
        label: "Notification Templates",
        href: "/data/notifications",
        match: ["/data/notifications"],
      },
      {
        label: "Language Content",
        href: "/data/language",
        match: ["/data/language"],
      },
      {
        label: "AI Recommendation Rules",
        href: "/data/ai-rules",
        match: ["/data/ai-rules"],
      },
    ],
  },
];

/**
 * Check if a pathname matches a nav item or its children.
 */
export function isNavItemActive(item: NavItem, pathname: string): boolean {
  if (item.match?.some((prefix) => {
    if (item.exact) {
      return pathname === prefix;
    }
    return pathname === prefix || pathname.startsWith(`${prefix}/`);
  })) {
    return true;
  }

  if (item.children) {
    return item.children.some((child) => isNavItemActive(child, pathname));
  }

  return false;
}
