/** Typed mock datasets for Batch B hubs. Swap implementations for Firestore later. */

export {
  mockCostProfitRepository,
  type CostProfitRepository,
  type CostProfitDashboardData,
} from "./cost-profit-mocks";

export type PaymentRecord = {
  invoiceId: string;
  userName: string;
  avatarSrc?: string;
  plan: string;
  amount: string;
  method: string;
  date: string;
  status: "Paid" | "Pending" | "Failed" | "Refunded";
  action: string;
};

export type SubscriptionRecord = {
  userName: string;
  mobile: string;
  plan: "Premium Yearly" | "Premium Monthly" | "Free Plan";
  amount: string;
  status: "Paid" | "Pending" | "Failed" | "N/A";
  renewal: string;
  invoice: string;
  action: string;
  avatarSrc?: string;
};

export type EmployeeRecord = {
  name: string;
  code: string;
  role: string;
  district: string;
  assignments: number;
  status: "Active" | "Inactive";
};

export type VerificationRecord = {
  farmerName: string;
  phone: string;
  district: string;
  document: string;
  submittedAt: string;
  status: "Pending" | "Verified" | "Rejected";
};

export type SoilBookingRecord = {
  bookingId: string;
  farmer: string;
  village: string;
  status: string;
  assignee: string;
  scheduledAt: string;
};

export type LandListingRecord = {
  listingId: string;
  owner: string;
  village: string;
  acres: string;
  status: "Pending" | "Approved" | "Active" | "Rejected";
};

export type DataEntityRecord = {
  id: string;
  name: string;
  category: string;
  updatedAt: string;
  status: "Active" | "Draft" | "Disabled";
};

export interface FinanceRepository {
  getSummary(): Promise<{
    todayRevenue: string;
    monthRevenue: string;
    mrr: string;
    yearlyRevenue: string;
    pendingPayments: string;
    failedPayments: string;
    arpu: string;
  }>;
  listRecentPayments(): Promise<PaymentRecord[]>;
}

export interface SubscriptionRepository {
  getSummary(): Promise<Record<string, string>>;
  listSubscriptions(): Promise<SubscriptionRecord[]>;
}

export interface EmployeeRepository {
  listEmployees(): Promise<EmployeeRecord[]>;
}

export interface VerificationRepository {
  listPending(): Promise<VerificationRecord[]>;
}

export interface SoilRepository {
  listBookings(): Promise<SoilBookingRecord[]>;
}

export interface LandRepository {
  listListings(): Promise<LandListingRecord[]>;
}

export interface DataCatalogRepository {
  list(kind: string): Promise<DataEntityRecord[]>;
}

export const mockFinanceRepository: FinanceRepository = {
  async getSummary() {
    return {
      todayRevenue: "₹8,45,000",
      monthRevenue: "₹1,22,500",
      mrr: "₹63,360",
      yearlyRevenue: "₹8,40,000",
      pendingPayments: "₹12,800",
      failedPayments: "12",
      arpu: "₹98",
    };
  },
  async listRecentPayments() {
    const avatar = (n: number) =>
      `/figma-assets/financial-dashboard/avatars/avatar-${n}.png`;
    return [
      {
        invoiceId: "INV-00124",
        userName: "Vivek Patel",
        avatarSrc: avatar(1),
        plan: "Premium Yearly",
        amount: "₹999",
        method: "UPI",
        date: "12 Jan 2026",
        status: "Paid",
        action: "Download",
      },
      {
        invoiceId: "INV-00125",
        userName: "Ravi Desai",
        avatarSrc: avatar(2),
        plan: "Premium Monthly",
        amount: "₹99",
        method: "UPI",
        date: "12 Jan 2026",
        status: "Paid",
        action: "Download",
      },
      {
        invoiceId: "INV-00126",
        userName: "Amit Parmar",
        avatarSrc: avatar(3),
        plan: "Premium Yearly",
        amount: "₹999",
        method: "Card",
        date: "18 Jan 2026",
        status: "Pending",
        action: "Follow Up",
      },
      {
        invoiceId: "INV-00127",
        userName: "Kiran Patel",
        avatarSrc: avatar(4),
        plan: "Premium Monthly",
        amount: "₹99",
        method: "UPI",
        date: "22 Jan 2026",
        status: "Failed",
        action: "Retry",
      },
      {
        invoiceId: "INV-00128",
        userName: "Priya Shah",
        avatarSrc: avatar(5),
        plan: "Premium Yearly",
        amount: "₹999",
        method: "Net Banking",
        date: "24 Jan 2026",
        status: "Refunded",
        action: "View",
      },
    ];
  },
};

export const mockSubscriptionRepository: SubscriptionRepository = {
  async getSummary() {
    return {
      active: "1,240",
      monthly: "640",
      yearly: "600",
      expiring: "48",
      failed: "12",
      free: "11,210",
    };
  },
  async listSubscriptions() {
    const avatar = (n: number) =>
      `/figma-assets/financial-dashboard/avatars/avatar-${n}.png`;
    return [
      {
        userName: "Vivek Patel",
        mobile: "+91 98765 43210",
        plan: "Premium Yearly",
        amount: "₹999",
        status: "Paid",
        renewal: "12 Jan 2027",
        invoice: "INV-00124",
        action: "Manage",
        avatarSrc: avatar(1),
      },
      {
        userName: "Anita Desai",
        mobile: "+91 98250 11122",
        plan: "Premium Monthly",
        amount: "₹99",
        status: "Pending",
        renewal: "02 Aug 2026",
        invoice: "INV-00127",
        action: "Follow Up",
        avatarSrc: avatar(2),
      },
      {
        userName: "Kiran Joshi",
        mobile: "+91 99099 88877",
        plan: "Free Plan",
        amount: "₹0",
        status: "N/A",
        renewal: "—",
        invoice: "—",
        action: "Upgrade",
        avatarSrc: avatar(3),
      },
      {
        userName: "Mehul Shah",
        mobile: "+91 97277 66554",
        plan: "Premium Monthly",
        amount: "₹99",
        status: "Failed",
        renewal: "18 Jul 2026",
        invoice: "INV-00126",
        action: "Retry",
        avatarSrc: avatar(4),
      },
      {
        userName: "Pooja Rana",
        mobile: "+91 96876 54321",
        plan: "Premium Yearly",
        amount: "₹999",
        status: "Paid",
        renewal: "09 Mar 2027",
        invoice: "INV-00120",
        action: "Manage",
        avatarSrc: avatar(5),
      },
    ];
  },
};

export const mockEmployeeRepository: EmployeeRepository = {
  async listEmployees() {
    return [
      {
        name: "Hardik Mehta",
        code: "EMP-041",
        role: "Field Employee",
        district: "Anand",
        assignments: 6,
        status: "Active",
      },
      {
        name: "Sneha Trivedi",
        code: "EMP-028",
        role: "Soil Manager",
        district: "Vadodara",
        assignments: 14,
        status: "Active",
      },
      {
        name: "Jignesh Patel",
        code: "EMP-017",
        role: "Field Employee",
        district: "Kheda",
        assignments: 3,
        status: "Inactive",
      },
    ];
  },
};

export const mockVerificationRepository: VerificationRepository = {
  async listPending() {
    return [
      {
        farmerName: "Ramesh Solanki",
        phone: "+91 98765 10001",
        district: "Anand",
        document: "Aadhaar + Land Record",
        submittedAt: "24 Jul 2026",
        status: "Pending",
      },
      {
        farmerName: "Bhavna Chauhan",
        phone: "+91 98765 10002",
        district: "Bharuch",
        document: "PAN + Farm Photo",
        submittedAt: "23 Jul 2026",
        status: "Pending",
      },
      {
        farmerName: "Gopal Yadav",
        phone: "+91 98765 10003",
        district: "Surat",
        document: "Aadhaar",
        submittedAt: "22 Jul 2026",
        status: "Verified",
      },
    ];
  },
};

export const mockSoilRepository: SoilRepository = {
  async listBookings() {
    return [
      {
        bookingId: "ST-2041",
        farmer: "Ramesh Solanki",
        village: "Borsad",
        status: "Requested",
        assignee: "Unassigned",
        scheduledAt: "—",
      },
      {
        bookingId: "ST-2038",
        farmer: "Kiran Joshi",
        village: "Petlad",
        status: "Assigned",
        assignee: "Hardik Mehta",
        scheduledAt: "26 Jul 2026",
      },
      {
        bookingId: "ST-2030",
        farmer: "Sita Devi",
        village: "Khambhat",
        status: "Report Ready",
        assignee: "Hardik Mehta",
        scheduledAt: "20 Jul 2026",
      },
    ];
  },
};

export const mockLandRepository: LandRepository = {
  async listListings() {
    return [
      {
        listingId: "LL-912",
        owner: "Mahesh Patel",
        village: "Nadiad",
        acres: "4.5",
        status: "Pending",
      },
      {
        listingId: "LL-908",
        owner: "Rekha Ben",
        village: "Anklav",
        acres: "2.0",
        status: "Approved",
      },
      {
        listingId: "LL-901",
        owner: "Suresh Dabhi",
        village: "Umreth",
        acres: "6.2",
        status: "Active",
      },
    ];
  },
};

export type CostProfitRow = {
  category: string;
  cost: string;
  revenue: string;
  margin: string;
  marginPct: string;
};

export const mockDataCatalogRepository: DataCatalogRepository = {
  async list(kind: string) {
    const base: DataEntityRecord[] = [
      {
        id: `${kind.toUpperCase()}-01`,
        name: `${kind} sample A`,
        category: "Primary",
        updatedAt: "24 Jul 2026",
        status: "Active",
      },
      {
        id: `${kind.toUpperCase()}-02`,
        name: `${kind} sample B`,
        category: "Secondary",
        updatedAt: "22 Jul 2026",
        status: "Draft",
      },
      {
        id: `${kind.toUpperCase()}-03`,
        name: `${kind} sample C`,
        category: "Archive",
        updatedAt: "18 Jul 2026",
        status: "Disabled",
      },
    ];
    return base;
  },
};
