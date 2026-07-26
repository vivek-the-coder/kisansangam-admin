/**
 * Cost & Profit dashboard mock — Figma node 1:2753.
 * Swap implementation for Firestore later; keep this interface.
 */

export type CostProfitKpi = {
  label: string;
  value: string;
  hintStrong: string;
  hintMuted: string;
  icon: string;
  iconBg: string;
  hintTone: "success" | "warn" | "muted";
};

export type CostProfitSourceRow = {
  source: string;
  revenue: string;
  cost: string;
  profit: string;
  margin: string;
  status: "High Margin" | "Medium Margin" | "Needs Optimization";
};

export type CostProfitEmployeeRow = {
  name: string;
  role: string;
  district: string;
  monthlyCost: string;
  tasks: string;
  costPerTask: string;
  productivity: "High" | "Good" | "Medium" | "Review";
  avatarSrc?: string;
};

export type CostProfitMonthlyRow = {
  month: string;
  revenue: string;
  cost: string;
  grossProfit: string;
  netProfit: string;
  margin: string;
  status: "Healthy" | "Stable";
};

export type CostProfitAlert = {
  title: string;
  body: string;
  tone: "warn" | "info" | "success" | "danger" | "neutral";
  icon: string;
};

export type CostProfitDashboardData = {
  kpis: CostProfitKpi[];
  monthlyTrend: Array<{ month: string; revenue: number; cost: number; profit: number }>;
  costBreakdown: Array<{ label: string; amount: string; pct: string; color: string }>;
  sources: CostProfitSourceRow[];
  soilEconomics: {
    testsCompleted: string;
    avgRevenue: string;
    avgCost: string;
    avgProfit: string;
    totalRevenue: string;
    totalCost: string;
    profit: string;
    perTest: Array<{ label: string; value: string; widthPx: number }>;
  };
  employees: CostProfitEmployeeRow[];
  alerts: CostProfitAlert[];
  months: CostProfitMonthlyRow[];
};

const ASSET = "/figma-assets/cost-and-profit-dashboard";

export interface CostProfitRepository {
  getDashboard(): Promise<CostProfitDashboardData>;
}

export const mockCostProfitRepository: CostProfitRepository = {
  async getDashboard() {
    return {
      kpis: [
        {
          label: "Total Revenue",
          value: "₹1,22,500",
          hintStrong: "+15%",
          hintMuted: "this month",
          icon: `${ASSET}/banknote.svg`,
          iconBg: "rgba(46,125,50,0.06)",
          hintTone: "success",
        },
        {
          label: "Total Cost",
          value: "₹74,200",
          hintStrong: "+8%",
          hintMuted: "this month",
          icon: `${ASSET}/receipt.svg`,
          iconBg: "rgba(121,85,72,0.06)",
          hintTone: "warn",
        },
        {
          label: "Gross Profit",
          value: "₹48,300",
          hintStrong: "+11%",
          hintMuted: "this month",
          icon: `${ASSET}/trending-up.svg`,
          iconBg: "rgba(46,125,50,0.06)",
          hintTone: "success",
        },
        {
          label: "Net Profit",
          value: "₹42,800",
          hintStrong: "+9%",
          hintMuted: "this month",
          icon: `${ASSET}/wallet.svg`,
          iconBg: "rgba(46,125,50,0.06)",
          hintTone: "success",
        },
        {
          label: "Profit Margin",
          value: "34.9%",
          hintStrong: "Healthy",
          hintMuted: "this month",
          icon: `${ASSET}/percent.svg`,
          iconBg: "rgba(46,125,50,0.06)",
          hintTone: "success",
        },
        {
          label: "Field Operation Cost",
          value: "₹18,500",
          hintStrong: "Soil test visits",
          hintMuted: "this month",
          icon: `${ASSET}/truck.svg`,
          iconBg: "rgba(121,85,72,0.06)",
          hintTone: "warn",
        },
        {
          label: "Employee Cost",
          value: "₹32,000",
          hintStrong: "42 employees",
          hintMuted: "this month",
          icon: `${ASSET}/users.svg`,
          iconBg: "rgba(121,85,72,0.06)",
          hintTone: "warn",
        },
        {
          label: "API & Cloud Cost",
          value: "₹9,800",
          hintStrong: "AI, Weather APIs",
          hintMuted: "this month",
          icon: `${ASSET}/cloud.svg`,
          iconBg: "rgba(2,119,189,0.06)",
          hintTone: "muted",
        },
      ],
      monthlyTrend: [
        { month: "Jan", revenue: 72, cost: 48, profit: 28 },
        { month: "Feb", revenue: 78, cost: 52, profit: 30 },
        { month: "Mar", revenue: 85, cost: 54, profit: 34 },
        { month: "Apr", revenue: 89, cost: 55, profit: 34 },
        { month: "May", revenue: 105, cost: 64, profit: 41 },
        { month: "Jun", revenue: 122, cost: 74, profit: 48 },
      ],
      costBreakdown: [
        { label: "Employee Salaries", amount: "₹32,000", pct: "43%", color: "#1b5e20" },
        { label: "Field Operations", amount: "₹18,500", pct: "25%", color: "#795548" },
        { label: "API Usage", amount: "₹7,200", pct: "10%", color: "#0277bd" },
        { label: "Marketing & Support", amount: "₹5,800", pct: "8%", color: "#ef6c00" },
        { label: "SMS/OTP/Email", amount: "₹4,100", pct: "6%", color: "#5d4037" },
        { label: "Miscellaneous", amount: "₹4,000", pct: "4%", color: "#9ca3af" },
        { label: "Cloud Hosting", amount: "₹2,600", pct: "4%", color: "#1f2937" },
      ],
      sources: [
        {
          source: "Premium Yearly",
          revenue: "₹84,000",
          cost: "₹18,000",
          profit: "₹66,000",
          margin: "78.5%",
          status: "High Margin",
        },
        {
          source: "Premium Monthly",
          revenue: "₹38,500",
          cost: "₹11,200",
          profit: "₹27,300",
          margin: "70.9%",
          status: "High Margin",
        },
        {
          source: "Land Leasing Service",
          revenue: "₹12,000",
          cost: "₹4,500",
          profit: "₹7,500",
          margin: "62.5%",
          status: "Medium Margin",
        },
        {
          source: "Soil Testing Service",
          revenue: "₹24,000",
          cost: "₹16,500",
          profit: "₹7,500",
          margin: "31.2%",
          status: "Needs Optimization",
        },
      ],
      soilEconomics: {
        testsCompleted: "126",
        avgRevenue: "₹190",
        avgCost: "₹131",
        avgProfit: "₹59",
        totalRevenue: "₹24,000",
        totalCost: "₹16,500",
        profit: "₹7,500",
        perTest: [
          { label: "Field employee time", value: "₹70/test", widthPx: 216 },
          { label: "Travel cost", value: "₹35/test", widthPx: 108 },
          { label: "Device maintenance", value: "₹12/test", widthPx: 36 },
          { label: "Report generation/API", value: "₹14/test", widthPx: 40 },
        ],
      },
      employees: [
        {
          name: "Jay Mehta",
          role: "Soil Testing Operator",
          district: "Anand",
          monthlyCost: "₹8,000",
          tasks: "42",
          costPerTask: "₹190",
          productivity: "High",
          avatarSrc: `${ASSET}/avatars/avatar-1.png`,
        },
        {
          name: "Neha Patel",
          role: "Field Executive",
          district: "Nadiad",
          monthlyCost: "₹8,000",
          tasks: "35",
          costPerTask: "₹228",
          productivity: "Good",
          avatarSrc: `${ASSET}/avatars/avatar-2.png`,
        },
        {
          name: "Rahul Shah",
          role: "Field Executive",
          district: "Borsad",
          monthlyCost: "₹8,000",
          tasks: "28",
          costPerTask: "₹285",
          productivity: "Medium",
        },
        {
          name: "Kiran Joshi",
          role: "Operations Manager",
          district: "Vadodara",
          monthlyCost: "₹8,000",
          tasks: "18",
          costPerTask: "₹444",
          productivity: "Review",
        },
      ],
      alerts: [
        {
          title: "API cost increased by 18%",
          body: "Review AI API usage for recommendation generation.",
          tone: "warn",
          icon: `${ASSET}/alert-triangle.svg`,
        },
        {
          title: "Travel cost high in Borsad district",
          body: "Batch field visits by nearby villages.",
          tone: "info",
          icon: `${ASSET}/info.svg`,
        },
        {
          title: "Premium Yearly has highest margin",
          body: "Promote yearly plan to improve profit.",
          tone: "success",
          icon: `${ASSET}/check-circle.svg`,
        },
        {
          title: "12 failed payments this month",
          body: "Follow up with users and retry payment links.",
          tone: "danger",
          icon: `${ASSET}/alert-circle.svg`,
        },
        {
          title: "Soil testing margin is low",
          body: "Optimize employee route planning.",
          tone: "neutral",
          icon: `${ASSET}/info-muted.svg`,
        },
      ],
      months: [
        {
          month: "Jun 2026",
          revenue: "₹1,22,500",
          cost: "₹74,200",
          grossProfit: "₹48,300",
          netProfit: "₹42,800",
          margin: "34.9%",
          status: "Healthy",
        },
        {
          month: "May 2026",
          revenue: "₹1,05,000",
          cost: "₹64,000",
          grossProfit: "₹41,000",
          netProfit: "₹37,800",
          margin: "36.0%",
          status: "Healthy",
        },
        {
          month: "Apr 2026",
          revenue: "₹89,000",
          cost: "₹55,000",
          grossProfit: "₹34,000",
          netProfit: "₹31,200",
          margin: "35.0%",
          status: "Stable",
        },
        {
          month: "Mar 2026",
          revenue: "₹72,000",
          cost: "₹42,000",
          grossProfit: "₹30,000",
          netProfit: "₹27,500",
          margin: "38.2%",
          status: "Healthy",
        },
        {
          month: "Feb 2026",
          revenue: "₹58,000",
          cost: "₹34,000",
          grossProfit: "₹24,000",
          netProfit: "₹22,100",
          margin: "38.1%",
          status: "Healthy",
        },
        {
          month: "Jan 2026",
          revenue: "₹45,000",
          cost: "₹28,000",
          grossProfit: "₹17,000",
          netProfit: "₹15,500",
          margin: "34.4%",
          status: "Healthy",
        },
      ],
    };
  },
};
