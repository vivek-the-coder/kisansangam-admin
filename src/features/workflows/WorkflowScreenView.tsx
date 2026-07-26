"use client";

import type { WorkflowScreen } from "@/lib/navigation/workflow-routes";
import {
  ConfirmWorkflow,
  DetailWorkflow,
  FormWorkflow,
  QueueWorkflow,
  SuccessWorkflow,
  WorkflowBackBar,
} from "@/components/workflow/WorkflowPrimitives";
import {
  mockDataService,
  mockEmployeeService,
  mockLandService,
  mockPaymentService,
  mockSoilService,
  mockUserService,
} from "@/lib/services/mock-mutations";

const PARENT_LABELS: Record<string, string> = {
  "/soil": "Soil Operations",
  "/users": "Users",
  "/finance": "Finance",
  "/land-leasing": "Land Leasing",
  "/subscriptions": "Subscriptions",
  "/employees": "Employees",
  "/data/crops": "Crops",
  "/data/soil": "Soil Database",
  "/data/fertilizer": "Fertilizer",
  "/data/notifications": "Notifications",
  "/data/language": "Language",
  "/data/market-prices": "Market Prices",
  "/data/weather-alerts": "Weather Alerts",
  "/data/ai-rules": "AI Rules",
};

type Content =
  | {
      kind: "queue";
      columns: string[];
      rows: Array<Record<string, string>>;
      primaryAction?: { label: string; href: string };
      emptyMessage?: string;
    }
  | {
      kind: "detail";
      sections: Array<{
        title: string;
        fields: Array<{ label: string; value: string }>;
      }>;
      actions?: Array<{
        label: string;
        href: string;
        variant?: "primary" | "ghost" | "danger";
      }>;
    }
  | {
      kind: "form";
      fields: Array<{
        name: string;
        label: string;
        placeholder?: string;
        type?: "text" | "email" | "tel" | "number" | "textarea" | "select";
        options?: string[];
      }>;
      submitLabel: string;
      successHref: string;
      mutate?: (values: Record<string, string>) => Promise<void>;
    }
  | {
      kind: "confirm";
      message: string;
      confirmLabel: string;
      successHref: string;
      danger?: boolean;
      mutate?: () => Promise<void>;
    }
  | {
      kind: "success" | "preview";
      title: string;
      message: string;
      primaryHref: string;
      primaryLabel: string;
      secondaryHref?: string;
      secondaryLabel?: string;
    };

function contentFor(screen: WorkflowScreen): Content {
  switch (screen.route) {
    // —— Batch C ——
    case "/soil/pending-assignments":
      return {
        kind: "queue",
        columns: ["Booking", "Farmer", "Village", "Requested", "Status", "Action"],
        rows: [
          {
            Booking: "ST-2041",
            Farmer: "Ramesh Patel",
            Village: "Mehsana",
            Requested: "24 Jul 2026",
            Status: "Pending",
            Action: "Assign",
            href: "/soil/assign-employee",
          },
          {
            Booking: "ST-2042",
            Farmer: "Sita Devi",
            Village: "Anand",
            Requested: "24 Jul 2026",
            Status: "Pending",
            Action: "Assign",
            href: "/soil/assign-employee",
          },
          {
            Booking: "ST-2038",
            Farmer: "Kiran Shah",
            Village: "Nadiad",
            Requested: "23 Jul 2026",
            Status: "Pending",
            Action: "Assign",
            href: "/soil/assign-employee",
          },
        ],
        primaryAction: { label: "Create Task", href: "/soil/create-task" },
      };
    case "/users/pending-documents":
      return {
        kind: "queue",
        columns: ["Farmer", "Document", "Submitted", "Status", "Action"],
        rows: [
          {
            Farmer: "Amit Desai",
            Document: "Aadhaar + Land Record",
            Submitted: "23 Jul 2026",
            Status: "Pending Review",
            Action: "Review",
            href: "/users/profile/demo",
          },
          {
            Farmer: "Meena Joshi",
            Document: "PAN + Soil Report",
            Submitted: "22 Jul 2026",
            Status: "Pending Review",
            Action: "Review",
            href: "/users/profile/demo",
          },
        ],
      };
    case "/finance/failed-payments":
      return {
        kind: "queue",
        columns: ["Invoice", "Farmer", "Amount", "Failed At", "Reason", "Action"],
        rows: [
          {
            Invoice: "INV-8891",
            Farmer: "Ramesh Patel",
            Amount: "₹499",
            "Failed At": "24 Jul 10:12",
            Reason: "Insufficient funds",
            Action: "Retry",
            href: "/subscriptions/manage/demo",
          },
          {
            Invoice: "INV-8874",
            Farmer: "Kiran Shah",
            Amount: "₹999",
            "Failed At": "23 Jul 18:40",
            Reason: "Card declined",
            Action: "Retry",
            href: "/subscriptions/manage/demo",
          },
        ],
      };
    case "/land-leasing/pending-approvals":
      return {
        kind: "queue",
        columns: ["Listing", "Owner", "Village", "Acres", "Status", "Action"],
        rows: [
          {
            Listing: "LL-441",
            Owner: "Harish Patel",
            Village: "Unjha",
            Acres: "4.2",
            Status: "Pending",
            Action: "Review",
            href: "/land-leasing/leases/demo",
          },
          {
            Listing: "LL-438",
            Owner: "Nisha Rana",
            Village: "Visnagar",
            Acres: "2.0",
            Status: "Pending",
            Action: "Review",
            href: "/land-leasing/leases/demo",
          },
        ],
      };
    case "/users/profile/demo":
      return {
        kind: "detail",
        sections: [
          {
            title: "Farmer Profile",
            fields: [
              { label: "Name", value: "Amit Desai" },
              { label: "Phone", value: "+91 98765 43210" },
              { label: "District", value: "Mehsana" },
              { label: "Verification", value: "Pending Review" },
              { label: "Farms", value: "2 registered" },
              { label: "Subscription", value: "Premium — Active" },
            ],
          },
          {
            title: "Documents",
            fields: [
              { label: "Aadhaar", value: "Uploaded · Pending" },
              { label: "Land Record", value: "Uploaded · Pending" },
              { label: "PAN", value: "Not uploaded" },
            ],
          },
        ],
        actions: [
          { label: "Approve Documents", href: "/users/pending-documents" },
          {
            label: "Block User",
            href: "/users/block-confirmation",
            variant: "danger",
          },
          { label: "Back to Users", href: "/users", variant: "ghost" },
        ],
      };
    case "/users/block-confirmation":
      return {
        kind: "confirm",
        message:
          "Block Amit Desai? The farmer will lose app access immediately. This can be reversed later from the user profile.",
        confirmLabel: "Block User",
        successHref: "/users",
        danger: true,
        mutate: async () => {
          await mockUserService.blockUser("demo");
        },
      };
    case "/subscriptions/manage/demo":
      return {
        kind: "detail",
        sections: [
          {
            title: "Subscription",
            fields: [
              { label: "Plan", value: "Premium Annual" },
              { label: "Status", value: "Past Due" },
              { label: "Next Billing", value: "01 Aug 2026" },
              { label: "Amount", value: "₹999 / year" },
              { label: "Last Payment", value: "Failed — INV-8891" },
              { label: "Farmer", value: "Ramesh Patel" },
            ],
          },
        ],
        actions: [
          {
            label: "Retry Payment",
            href: "/finance/failed-payments",
          },
          { label: "View Invoices", href: "/finance", variant: "ghost" },
        ],
      };
    case "/soil/bookings/ST-2041":
      return {
        kind: "detail",
        sections: [
          {
            title: "Booking ST-2041",
            fields: [
              { label: "Farmer", value: "Ramesh Patel" },
              { label: "Village", value: "Mehsana" },
              { label: "Status", value: "Assigned" },
              { label: "Assignee", value: "Priya Shah" },
              { label: "Scheduled", value: "26 Jul 2026 · 10:00" },
              { label: "Plot", value: "Survey 112 / 2.1 acres" },
            ],
          },
          {
            title: "Timeline",
            fields: [
              { label: "Requested", value: "24 Jul 2026" },
              { label: "Assigned", value: "25 Jul 2026" },
              { label: "Visit", value: "Pending" },
              { label: "Report", value: "Not started" },
            ],
          },
        ],
        actions: [
          { label: "Reassign Visit", href: "/soil/reassign-visit" },
          { label: "Push Report", href: "/soil/push-report" },
          { label: "Cancel Request", href: "/soil/cancel-request", variant: "danger" },
        ],
      };
    case "/employees/add":
      return {
        kind: "form",
        fields: [
          { name: "fullName", label: "Full Name", placeholder: "Enter employee name" },
          { name: "email", label: "Email", type: "email", placeholder: "name@kisansangam.in" },
          { name: "phone", label: "Phone", type: "tel", placeholder: "+91 …" },
          {
            name: "role",
            label: "Role",
            type: "select",
            options: ["Field Officer", "Lab Technician", "Operations Manager", "Content Manager"],
          },
          {
            name: "district",
            label: "District",
            type: "select",
            options: ["Mehsana", "Anand", "Nadiad", "Ahmedabad"],
          },
        ],
        submitLabel: "Continue to Review",
        successHref: "/employees/review-confirm",
        mutate: async (values) => {
          await mockEmployeeService.createEmployee(values);
        },
      };

    // —— Batch D ——
    case "/data/crops/add":
      return formEntity("Crop", "/data/crops", "/data/crops");
    case "/data/soil/add":
      return formEntity("Soil Type", "/data/soil", "/data/soil/save-confirmation");
    case "/data/fertilizer/add":
      return formEntity("Fertilizer Rule", "/data/fertilizer", "/data/fertilizer/save-confirmation");
    case "/data/notifications/add":
      return {
        kind: "form",
        fields: [
          { name: "title", label: "Template Title", placeholder: "e.g. Price Drop Alert" },
          {
            name: "channel",
            label: "Channel",
            type: "select",
            options: ["Push", "Inbox", "SMS"],
          },
          { name: "body", label: "Message Body", type: "textarea" },
        ],
        submitLabel: "Save Template",
        successHref: "/data/notifications",
        mutate: async (v) => {
          await mockDataService.saveEntity("tpl", v);
        },
      };
    case "/data/language/add":
      return {
        kind: "form",
        fields: [
          { name: "name", label: "Content Key", placeholder: "home.welcome" },
          { name: "en", label: "English", type: "textarea" },
          { name: "hi", label: "Hindi", type: "textarea" },
          { name: "gu", label: "Gujarati", type: "textarea" },
        ],
        submitLabel: "Save Content",
        successHref: "/data/language/save-success",
        mutate: async (v) => {
          await mockDataService.saveEntity("i18n", v);
        },
      };
    case "/employees/review-confirm":
      return {
        kind: "confirm",
        message:
          "Create employee account with the submitted details? Login credentials will be emailed after creation.",
        confirmLabel: "Confirm & Create",
        successHref: "/employees/added-success",
        mutate: async () => {
          await mockEmployeeService.createEmployee({ fullName: "New Employee" });
        },
      };
    case "/employees/added-success":
      return {
        kind: "success",
        title: "Employee Added",
        message: "Staff account created successfully. They can sign in after claiming the invite.",
        primaryHref: "/employees",
        primaryLabel: "Back to Employees",
        secondaryHref: "/employees/add",
        secondaryLabel: "Add Another",
      };
    case "/data/crops/edit/demo":
      return formEntity("Crop", "/data/crops", "/data/crops", true);
    case "/data/crops/disable-confirm":
      return {
        kind: "confirm",
        message: "Disable this crop? It will no longer appear in farmer recommendations.",
        confirmLabel: "Disable Crop",
        successHref: "/data/crops",
        danger: true,
        mutate: async () => {
          await mockDataService.disableEntity("crop-demo");
        },
      };
    case "/data/soil/edit-rule":
      return formEntity("Soil Rule", "/data/soil", "/data/soil/review-changes");
    case "/data/soil/add-crop-mapping":
      return {
        kind: "form",
        fields: [
          {
            name: "soil",
            label: "Soil Type",
            type: "select",
            options: ["Black Cotton", "Alluvial", "Red Loam"],
          },
          {
            name: "crop",
            label: "Crop",
            type: "select",
            options: ["Wheat", "Cotton", "Groundnut"],
          },
          { name: "notes", label: "Notes", type: "textarea" },
        ],
        submitLabel: "Continue",
        successHref: "/data/soil/review-changes",
        mutate: async (v) => {
          await mockDataService.saveEntity("map", v);
        },
      };
    case "/data/soil/review-changes":
      return {
        kind: "confirm",
        message: "Review and save soil database changes to production content?",
        confirmLabel: "Save Changes",
        successHref: "/data/soil/save-confirmation",
      };
    case "/data/soil/save-confirmation":
      return success("Soil Changes Saved", "Soil rule updates saved successfully.", "/data/soil");
    case "/data/fertilizer/edit":
      return formEntity("Fertilizer Rule", "/data/fertilizer", "/data/fertilizer/save-confirmation", true);
    case "/data/fertilizer/crop-guide":
      return {
        kind: "detail",
        sections: [
          {
            title: "Wheat Fertilizer Guide",
            fields: [
              { label: "Basal NPK", value: "40:20:20 kg/acre" },
              { label: "Top Dress", value: "Urea 20 kg at tillering" },
              { label: "Micronutrients", value: "ZnSO4 5 kg if deficient" },
              { label: "Status", value: "Active" },
            ],
          },
        ],
        actions: [
          { label: "Edit Rule", href: "/data/fertilizer/edit" },
          { label: "Duplicate", href: "/data/fertilizer/duplicate", variant: "ghost" },
        ],
      };
    case "/data/fertilizer/save-confirmation":
      return success("Fertilizer Rule Saved", "Changes saved successfully.", "/data/fertilizer");
    case "/data/fertilizer/duplicate":
      return {
        kind: "confirm",
        message: "Duplicate this fertilizer rule? A draft copy will be created.",
        confirmLabel: "Duplicate Rule",
        successHref: "/data/fertilizer/edit",
      };
    case "/data/fertilizer/disable":
      return {
        kind: "confirm",
        message: "Disable this fertilizer rule? Farmers will stop receiving it.",
        confirmLabel: "Disable Rule",
        successHref: "/data/fertilizer",
        danger: true,
        mutate: async () => {
          await mockDataService.disableEntity("fert-demo");
        },
      };

    // —— Batch E ——
    case "/data/market-prices/edit":
      return {
        kind: "form",
        fields: [
          { name: "commodity", label: "Commodity", placeholder: "Wheat" },
          { name: "mandi", label: "Mandi", placeholder: "Unjha" },
          { name: "price", label: "Price (₹/qtl)", type: "number" },
        ],
        submitLabel: "Update Price",
        successHref: "/data/market-prices/update-success",
        mutate: async (v) => {
          await mockDataService.saveEntity("price", { name: v.commodity, ...v });
        },
      };
    case "/data/market-prices/generate-alert":
      return {
        kind: "form",
        fields: [
          { name: "title", label: "Alert Title", placeholder: "Wheat price rising" },
          { name: "body", label: "Message", type: "textarea" },
          {
            name: "audience",
            label: "Audience",
            type: "select",
            options: ["All farmers", "Wheat growers", "District: Mehsana"],
          },
        ],
        submitLabel: "Send Alert",
        successHref: "/data/market-prices/alert-success",
        mutate: async (v) => {
          await mockDataService.saveEntity("alert", v);
        },
      };
    case "/data/market-prices/history":
      return {
        kind: "queue",
        columns: ["Date", "Commodity", "Mandi", "Price", "Change"],
        rows: [
          { Date: "24 Jul", Commodity: "Wheat", Mandi: "Unjha", Price: "₹2,450", Change: "+1.2%" },
          { Date: "23 Jul", Commodity: "Wheat", Mandi: "Unjha", Price: "₹2,420", Change: "-0.4%" },
          { Date: "22 Jul", Commodity: "Cotton", Mandi: "Rajkot", Price: "₹6,800", Change: "+0.8%" },
        ],
      };
    case "/data/market-prices/update-success":
      return success("Price Updated", "Market price saved successfully.", "/data/market-prices");
    case "/data/market-prices/alert-success":
      return success("Alert Sent", "Price alert delivered successfully.", "/data/market-prices");
    case "/data/weather-alerts/add":
    case "/data/weather-alerts/edit":
      return {
        kind: "form",
        fields: [
          { name: "name", label: "Rule Name", placeholder: "Heavy rain warning" },
          {
            name: "trigger",
            label: "Trigger",
            type: "select",
            options: ["Rain > 50mm", "Heat > 42°C", "Wind > 40km/h"],
          },
          { name: "message", label: "Farmer Message", type: "textarea" },
        ],
        submitLabel: "Save Rule",
        successHref: "/data/weather-alerts/save-success",
        mutate: async (v) => {
          await mockDataService.saveEntity("wx", v);
        },
      };
    case "/data/weather-alerts/test":
      return {
        kind: "preview",
        title: "Test Weather Alert",
        message: "A test push will be sent to your staff device using the current rule copy.",
        primaryHref: "/data/weather-alerts/message-preview",
        primaryLabel: "Preview Message",
        secondaryHref: "/data/weather-alerts",
        secondaryLabel: "Cancel",
      };
    case "/data/weather-alerts/message-preview":
      return {
        kind: "preview",
        title: "Message Preview",
        message:
          "Heavy rain expected in Mehsana today. Protect harvested produce and avoid fertilizer application.",
        primaryHref: "/data/weather-alerts",
        primaryLabel: "Done",
      };
    case "/data/weather-alerts/disable":
      return {
        kind: "confirm",
        message: "Disable this weather alert rule?",
        confirmLabel: "Disable Rule",
        successHref: "/data/weather-alerts",
        danger: true,
      };
    case "/data/weather-alerts/save-success":
      return success("Changes Saved", "Weather alert rule updated.", "/data/weather-alerts");
    case "/data/notifications/edit":
      return {
        kind: "form",
        fields: [
          { name: "title", label: "Template Title" },
          { name: "body", label: "Body", type: "textarea" },
        ],
        submitLabel: "Save Template",
        successHref: "/data/notifications/preview",
        mutate: async (v) => {
          await mockDataService.saveEntity("tpl", v);
        },
      };
    case "/data/notifications/preview":
      return {
        kind: "preview",
        title: "Preview Message",
        message: "Your soil test report is ready. Open the app to view recommendations.",
        primaryHref: "/data/notifications/send-test",
        primaryLabel: "Send Test",
        secondaryHref: "/data/notifications",
        secondaryLabel: "Back",
      };
    case "/data/notifications/send-test":
      return {
        kind: "form",
        fields: [
          { name: "email", label: "Staff Email", type: "email", placeholder: "ops@kisansangam.in" },
        ],
        submitLabel: "Send Test",
        successHref: "/data/notifications",
        mutate: async () => {
          await mockPaymentService.retryPayment("test");
        },
      };

    // —— Batch F ——
    case "/data/ai-rules/review":
      return {
        kind: "queue",
        columns: ["Rule", "Version", "Owner", "Status", "Action"],
        rows: [
          {
            Rule: "Crop Suitability v3",
            Version: "3.2",
            Owner: "Priya Shah",
            Status: "Pending Review",
            Action: "Review",
            href: "/data/ai-rules/approve",
          },
          {
            Rule: "Fertilizer Weighting",
            Version: "1.8",
            Owner: "Ops",
            Status: "Pending Review",
            Action: "Review",
            href: "/data/ai-rules/approve",
          },
        ],
      };
    case "/data/ai-rules/approve":
      return {
        kind: "confirm",
        message: "Approve this AI recommendation rule for production use?",
        confirmLabel: "Approve Rule",
        successHref: "/data/ai-rules",
      };
    case "/data/ai-rules/edit-weights":
      return {
        kind: "form",
        fields: [
          { name: "soil", label: "Soil Weight", type: "number", placeholder: "0.35" },
          { name: "weather", label: "Weather Weight", type: "number", placeholder: "0.25" },
          { name: "market", label: "Market Weight", type: "number", placeholder: "0.20" },
          { name: "name", label: "Rule Label", placeholder: "Crop Suitability" },
        ],
        submitLabel: "Save Weights",
        successHref: "/data/ai-rules/update",
        mutate: async (v) => {
          await mockDataService.saveEntity("ai", v);
        },
      };
    case "/data/ai-rules/simulate":
      return {
        kind: "detail",
        sections: [
          {
            title: "Simulation Results",
            fields: [
              { label: "Sample Farms", value: "120" },
              { label: "Top Crop Matches", value: "Wheat 42%, Cotton 31%" },
              { label: "Conflict Rate", value: "3.2%" },
              { label: "Status", value: "Ready to compare" },
            ],
          },
        ],
        actions: [
          { label: "Compare Versions", href: "/data/ai-rules/compare" },
          { label: "Edit Weights", href: "/data/ai-rules/edit-weights", variant: "ghost" },
        ],
      };
    case "/data/ai-rules/compare":
      return {
        kind: "detail",
        sections: [
          {
            title: "Version Diff",
            fields: [
              { label: "Current", value: "v3.1 — soil 0.30" },
              { label: "Candidate", value: "v3.2 — soil 0.35" },
              { label: "Delta", value: "+5% soil weight" },
              { label: "Impact", value: "Higher preference for black cotton soils" },
            ],
          },
        ],
        actions: [
          { label: "Approve Candidate", href: "/data/ai-rules/approve" },
          { label: "Back", href: "/data/ai-rules", variant: "ghost" },
        ],
      };
    case "/data/ai-rules/update":
      return {
        kind: "form",
        fields: [
          { name: "name", label: "Change Summary", placeholder: "Raise soil weight" },
          { name: "notes", label: "Release Notes", type: "textarea" },
        ],
        submitLabel: "Publish Update",
        successHref: "/data/ai-rules",
        mutate: async (v) => {
          await mockDataService.saveEntity("ai", v);
        },
      };
    case "/data/language/save-success":
      return success("Translation Saved", "Language content saved successfully.", "/data/language");
    case "/data/language/auto-fill":
      return {
        kind: "form",
        fields: [
          { name: "name", label: "Source Key", placeholder: "home.welcome" },
          {
            name: "source",
            label: "Source Locale",
            type: "select",
            options: ["EN", "HI", "GU"],
          },
        ],
        submitLabel: "Generate Draft",
        successHref: "/data/language/mark-reviewed",
        mutate: async (v) => {
          await mockDataService.saveEntity("i18n", v);
        },
      };
    case "/data/language/mark-reviewed":
      return {
        kind: "confirm",
        message: "Mark this language content as reviewed and ready for publish?",
        confirmLabel: "Mark Reviewed",
        successHref: "/data/language/save-success",
      };
    case "/data/language/request-review":
      return {
        kind: "form",
        fields: [
          {
            name: "reviewer",
            label: "Reviewer",
            type: "select",
            options: ["Content Manager", "Ops Lead"],
          },
          { name: "notes", label: "Notes", type: "textarea" },
        ],
        submitLabel: "Request Review",
        successHref: "/data/language",
        mutate: async (v) => {
          await mockDataService.saveEntity("i18n", { name: "review", ...v });
        },
      };

    // —— Batch G ——
    case "/soil/create-task":
      return {
        kind: "form",
        fields: [
          { name: "farmer", label: "Farmer", placeholder: "Ramesh Patel" },
          { name: "village", label: "Village", placeholder: "Mehsana" },
          { name: "plot", label: "Plot / Survey No.", placeholder: "112" },
          { name: "scheduledAt", label: "Preferred Date", placeholder: "26 Jul 2026" },
        ],
        submitLabel: "Create Task",
        successHref: "/soil/assign-task",
        mutate: async (v) => {
          await mockSoilService.createTask(v);
        },
      };
    case "/soil/assign-employee":
    case "/soil/assign-task":
      return {
        kind: "form",
        fields: [
          {
            name: "employee",
            label: "Employee",
            type: "select",
            options: ["Priya Shah", "Vikram Patel", "Anita Desai"],
          },
          { name: "scheduledAt", label: "Visit Date", placeholder: "26 Jul 2026 · 10:00" },
          { name: "notes", label: "Notes", type: "textarea" },
        ],
        submitLabel: "Assign",
        successHref: "/soil/bookings/ST-2041",
        mutate: async (v) => {
          await mockSoilService.assignEmployee("ST-2041", v.employee);
        },
      };
    case "/soil/reassign-visit":
      return {
        kind: "form",
        fields: [
          {
            name: "employee",
            label: "New Assignee",
            type: "select",
            options: ["Priya Shah", "Vikram Patel", "Anita Desai"],
          },
          { name: "reason", label: "Reason", type: "textarea" },
        ],
        submitLabel: "Reassign",
        successHref: "/soil/bookings/ST-2041",
        mutate: async (v) => {
          await mockSoilService.assignEmployee("ST-2041", v.employee);
        },
      };
    case "/soil/push-report":
      return {
        kind: "form",
        fields: [
          { name: "summary", label: "Report Summary", type: "textarea" },
          {
            name: "notify",
            label: "Notify Farmer",
            type: "select",
            options: ["Yes — Push + Inbox", "Inbox only", "No notification"],
          },
        ],
        submitLabel: "Push Report",
        successHref: "/soil/pushed-success",
        mutate: async () => {
          await mockSoilService.pushReport("ST-2041");
        },
      };
    case "/soil/cancel-request":
      return {
        kind: "confirm",
        message: "Cancel soil testing request ST-2041? The farmer will be notified.",
        confirmLabel: "Cancel Request",
        successHref: "/soil",
        danger: true,
        mutate: async () => {
          await mockSoilService.cancelRequest("ST-2041");
        },
      };
    case "/soil/tasks/demo":
      return {
        kind: "detail",
        sections: [
          {
            title: "Task Detail",
            fields: [
              { label: "Task ID", value: "TASK-118" },
              { label: "Booking", value: "ST-2041" },
              { label: "Assignee", value: "Priya Shah" },
              { label: "Status", value: "In Progress" },
              { label: "Field Notes", value: "Sample collected — lab pending" },
            ],
          },
        ],
        actions: [
          { label: "Push Report", href: "/soil/push-report" },
          { label: "Reassign", href: "/soil/reassign-visit", variant: "ghost" },
        ],
      };
    case "/soil/pushed-success":
      return success("Reports Pushed", "Soil reports pushed to farmers successfully.", "/soil");

    // —— Batch H ——
    case "/land-leasing/leases/demo":
      return {
        kind: "detail",
        sections: [
          {
            title: "Listing LL-441",
            fields: [
              { label: "Owner", value: "Harish Patel" },
              { label: "Village", value: "Unjha" },
              { label: "Acres", value: "4.2" },
              { label: "Rent", value: "₹28,000 / season" },
              { label: "Status", value: "Pending Approval" },
              { label: "Submitted", value: "22 Jul 2026" },
            ],
          },
        ],
        actions: [
          { label: "Approve", href: "/land-leasing/approve" },
          { label: "Reject", href: "/land-leasing/reject", variant: "danger" },
          { label: "View Documents", href: "/land-leasing/documents", variant: "ghost" },
        ],
      };
    case "/land-leasing/approve":
      return {
        kind: "confirm",
        message: "Approve land listing LL-441 for publication?",
        confirmLabel: "Approve Listing",
        successHref: "/land-leasing/approval-success",
        mutate: async () => {
          await mockLandService.approveListing("LL-441");
        },
      };
    case "/land-leasing/reject":
      return {
        kind: "form",
        fields: [
          {
            name: "reason",
            label: "Rejection Reason",
            type: "select",
            options: [
              "Incomplete documents",
              "Ownership mismatch",
              "Duplicate listing",
              "Other",
            ],
          },
          { name: "notes", label: "Notes for Owner", type: "textarea" },
        ],
        submitLabel: "Reject Listing",
        successHref: "/land-leasing/rejected-success",
        mutate: async (v) => {
          await mockLandService.rejectListing("LL-441", v.reason || v.notes || "");
        },
      };
    case "/land-leasing/documents":
    case "/land-leasing/verification-documents":
      return {
        kind: "detail",
        sections: [
          {
            title: "Documents",
            fields: [
              { label: "7/12 Extract", value: "Uploaded · Verified" },
              { label: "Ownership Proof", value: "Uploaded · Pending" },
              { label: "ID Proof", value: "Uploaded · Verified" },
              { label: "Survey Map", value: "Uploaded · Pending" },
            ],
          },
        ],
        actions: [
          { label: "Back to Listing", href: "/land-leasing/leases/demo" },
          { label: "Approve Listing", href: "/land-leasing/approve" },
        ],
      };
    case "/land-leasing/mark-active":
      return {
        kind: "form",
        fields: [
          { name: "startDate", label: "Lease Start", placeholder: "01 Aug 2026" },
          { name: "endDate", label: "Lease End", placeholder: "31 Jan 2027" },
          { name: "tenant", label: "Tenant Farmer", placeholder: "Name" },
        ],
        submitLabel: "Mark Active",
        successHref: "/land-leasing",
        mutate: async () => {
          await mockLandService.markActive("LL-441");
        },
      };
    case "/land-leasing/download-agreement":
      return {
        kind: "preview",
        title: "Download Agreement",
        message: "Digital lease agreement for LL-441 is ready. Download opens a mock PDF in preview mode.",
        primaryHref: "/land-leasing/leases/demo",
        primaryLabel: "Back to Listing",
        secondaryHref: "/land-leasing",
        secondaryLabel: "Land Leasing Hub",
      };
    case "/land-leasing/approval-success":
      return success(
        "Approval Successful",
        "Land listing approved successfully.",
        "/land-leasing",
        "/land-leasing/mark-active",
        "Mark Lease Active",
      );
    case "/land-leasing/rejected-success":
      return success("Listing Rejected", "Land listing rejected successfully.", "/land-leasing");

    default:
      return {
        kind: "preview",
        title: screen.title,
        message: screen.subtitle,
        primaryHref: screen.parent,
        primaryLabel: "Back",
      };
  }
}

function formEntity(
  label: string,
  cancelParent: string,
  successHref: string,
  editing = false,
): Content {
  return {
    kind: "form",
    fields: [
      { name: "name", label: `${label} Name`, placeholder: `Enter ${label.toLowerCase()} name` },
      { name: "category", label: "Category", placeholder: "Category" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: ["Active", "Draft"],
      },
      { name: "notes", label: "Notes", type: "textarea" },
    ],
    submitLabel: editing ? `Save ${label}` : `Add ${label}`,
    successHref,
    mutate: async (v) => {
      await mockDataService.saveEntity(label.toLowerCase().replace(/\s+/g, "-"), v);
    },
  };
}

function success(
  title: string,
  message: string,
  primaryHref: string,
  secondaryHref?: string,
  secondaryLabel?: string,
): Content {
  return {
    kind: "success",
    title,
    message,
    primaryHref,
    primaryLabel: "Continue",
    secondaryHref,
    secondaryLabel,
  };
}

export function WorkflowScreenView({ screen }: { screen: WorkflowScreen }) {
  const content = contentFor(screen);
  const parentLabel = PARENT_LABELS[screen.parent] ?? "Back";

  return (
    <div className="w-full">
      <div className="px-6 pt-4">
        <WorkflowBackBar parentHref={screen.parent} parentLabel={parentLabel} />
      </div>
      {content.kind === "queue" ? (
        <QueueWorkflow
          nodeId={screen.nodeId}
          columns={content.columns}
          rows={content.rows}
          primaryAction={content.primaryAction}
          emptyMessage={content.emptyMessage}
        />
      ) : null}
      {content.kind === "detail" ? (
        <DetailWorkflow
          nodeId={screen.nodeId}
          sections={content.sections}
          actions={content.actions}
        />
      ) : null}
      {content.kind === "form" ? (
        <FormWorkflow
          nodeId={screen.nodeId}
          fields={content.fields}
          submitLabel={content.submitLabel}
          cancelHref={screen.parent}
          successHref={content.successHref}
          onSubmitMock={content.mutate}
        />
      ) : null}
      {content.kind === "confirm" ? (
        <ConfirmWorkflow
          nodeId={screen.nodeId}
          message={content.message}
          confirmLabel={content.confirmLabel}
          cancelHref={screen.parent}
          successHref={content.successHref}
          danger={content.danger}
          onConfirmMock={content.mutate}
        />
      ) : null}
      {content.kind === "success" || content.kind === "preview" ? (
        <SuccessWorkflow
          nodeId={screen.nodeId}
          title={content.title}
          message={content.message}
          primaryHref={content.primaryHref}
          primaryLabel={content.primaryLabel}
          secondaryHref={content.secondaryHref}
          secondaryLabel={content.secondaryLabel}
        />
      ) : null}
    </div>
  );
}
