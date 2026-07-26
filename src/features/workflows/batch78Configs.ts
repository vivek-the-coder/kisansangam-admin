import { mockDataService, mockSoilService } from "@/lib/services/mock-mutations";
import type {
  ConfirmScreenConfig,
  DetailScreenConfig,
  FormScreenConfig,
  QueueScreenConfig,
  SuccessScreenConfig,
} from "@/features/workflows/DedicatedWorkflowScreens";

/** Visual Batch 7 (F) + Batch 8 (G) */
export const batch78 = {
  // —— Batch 7 / F ——
  aiRulesReview: {
    nodeId: "37:290",
    slug: "review-rules-page",
    parentHref: "/data/ai-rules",
    parentLabel: "AI Rules",
    breadcrumb: "Data > AI Rules > Review",
    title: "Review AI Rules",
    subtitle: "Inspect pending AI recommendation rules.",
    columns: ["Rule", "Version", "Owner", "Status", "Action"],
    actionColumn: "Action",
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
  } satisfies QueueScreenConfig,

  aiRulesApprove: {
    nodeId: "37:455",
    slug: "approve-rule-page",
    parentHref: "/data/ai-rules",
    parentLabel: "AI Rules",
    breadcrumb: "Data > AI Rules > Approve",
    title: "Approve AI Rule",
    message: "Approve this AI recommendation rule for production use?",
    confirmLabel: "Approve Rule",
    successHref: "/data/ai-rules",
    details: [
      { label: "Rule", value: "Crop Suitability v3.2" },
      { label: "Owner", value: "Priya Shah" },
    ],
  } satisfies ConfirmScreenConfig,

  aiRulesEditWeights: {
    nodeId: "37:599",
    slug: "edit-weights-page",
    parentHref: "/data/ai-rules",
    parentLabel: "AI Rules",
    breadcrumb: "Data > AI Rules > Edit Weights",
    title: "Edit AI Weights",
    subtitle: "Adjust recommendation weight factors.",
    cardTitle: "Weight Factors",
    fields: [
      { name: "soil", label: "Soil Weight", type: "number", placeholder: "0.35", defaultValue: "0.35" },
      {
        name: "weather",
        label: "Weather Weight",
        type: "number",
        placeholder: "0.25",
        defaultValue: "0.25",
      },
      {
        name: "market",
        label: "Market Weight",
        type: "number",
        placeholder: "0.20",
        defaultValue: "0.20",
      },
      { name: "name", label: "Rule Label", placeholder: "Crop Suitability", defaultValue: "Crop Suitability" },
    ],
    submitLabel: "Save Weights",
    successHref: "/data/ai-rules/update",
    mutate: async (v) => {
      await mockDataService.saveEntity("ai", v);
    },
  } satisfies FormScreenConfig,

  aiRulesSimulate: {
    nodeId: "37:826",
    slug: "run-simulation-page",
    parentHref: "/data/ai-rules",
    parentLabel: "AI Rules",
    breadcrumb: "Data > AI Rules > Simulate",
    title: "Run AI Simulation",
    subtitle: "Simulate recommendations against sample farms.",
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
  } satisfies DetailScreenConfig,

  aiRulesCompare: {
    nodeId: "37:979",
    slug: "compare-versions-page",
    parentHref: "/data/ai-rules",
    parentLabel: "AI Rules",
    breadcrumb: "Data > AI Rules > Compare",
    title: "Compare AI Versions",
    subtitle: "Diff recommendation rule versions.",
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
  } satisfies DetailScreenConfig,

  aiRulesUpdate: {
    nodeId: "37:1235",
    slug: "update-rule-page",
    parentHref: "/data/ai-rules",
    parentLabel: "AI Rules",
    breadcrumb: "Data > AI Rules > Update",
    title: "Update AI Rule",
    subtitle: "Publish updates to recommendation rules.",
    cardTitle: "Release",
    fields: [
      { name: "name", label: "Change Summary", placeholder: "Raise soil weight" },
      { name: "notes", label: "Release Notes", type: "textarea" },
    ],
    submitLabel: "Publish Update",
    successHref: "/data/ai-rules",
    mutate: async (v) => {
      await mockDataService.saveEntity("ai", v);
    },
  } satisfies FormScreenConfig,

  languageSaveSuccess: {
    nodeId: "38:4",
    slug: "save-translation-success",
    parentHref: "/data/language",
    parentLabel: "Language Content",
    title: "Translation Saved",
    message: "Language content saved successfully.",
    primaryHref: "/data/language",
    primaryLabel: "Continue",
  } satisfies SuccessScreenConfig,

  languageAutoFill: {
    nodeId: "38:119",
    slug: "auto-fill-draft",
    parentHref: "/data/language",
    parentLabel: "Language Content",
    breadcrumb: "Data > Language > Auto-Fill",
    title: "Auto-Fill Draft",
    subtitle: "Generate draft translations automatically.",
    cardTitle: "Source",
    fields: [
      { name: "name", label: "Source Key", placeholder: "home.welcome" },
      { name: "source", label: "Source Locale", type: "select", options: ["EN", "HI", "GU"] },
    ],
    submitLabel: "Generate Draft",
    successHref: "/data/language/mark-reviewed",
    mutate: async (v) => {
      await mockDataService.saveEntity("i18n", v);
    },
  } satisfies FormScreenConfig,

  languageMarkReviewed: {
    nodeId: "38:394",
    slug: "mark-reviewed",
    parentHref: "/data/language",
    parentLabel: "Language Content",
    breadcrumb: "Data > Language > Mark Reviewed",
    title: "Mark Reviewed",
    message: "Mark this language content as reviewed and ready for publish?",
    confirmLabel: "Mark Reviewed",
    successHref: "/data/language/save-success",
    details: [
      { label: "Key", value: "home.welcome" },
      { label: "Locales", value: "EN · HI · GU" },
    ],
  } satisfies ConfirmScreenConfig,

  languageRequestReview: {
    nodeId: "38:676",
    slug: "request-review",
    parentHref: "/data/language",
    parentLabel: "Language Content",
    breadcrumb: "Data > Language > Request Review",
    title: "Request Review",
    subtitle: "Send content for language review.",
    cardTitle: "Review Request",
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
  } satisfies FormScreenConfig,

  // —— Batch 8 / G ——
  soilCreateTask: {
    nodeId: "39:7",
    slug: "create-soil-test-task",
    parentHref: "/soil",
    parentLabel: "Soil Operations",
    breadcrumb: "Soil > Create Task",
    title: "Create Soil Test Task",
    subtitle: "Create a new field soil testing task.",
    cardTitle: "Task Details",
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
  } satisfies FormScreenConfig,

  soilAssignEmployee: {
    nodeId: "39:172",
    slug: "assign-employee-page",
    parentHref: "/soil",
    parentLabel: "Soil Operations",
    breadcrumb: "Soil > Assign Employee",
    title: "Assign Employee",
    subtitle: "Assign a field employee to a booking.",
    cardTitle: "Assignment",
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
  } satisfies FormScreenConfig,

  soilReassignVisit: {
    nodeId: "39:375",
    slug: "reassign-visit-page",
    parentHref: "/soil",
    parentLabel: "Soil Operations",
    breadcrumb: "Soil > Reassign Visit",
    title: "Reassign Visit",
    subtitle: "Reassign an existing soil visit.",
    cardTitle: "Reassignment",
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
  } satisfies FormScreenConfig,

  soilPushReport: {
    nodeId: "39:855",
    slug: "push-report-page",
    parentHref: "/soil",
    parentLabel: "Soil Operations",
    breadcrumb: "Soil > Push Report",
    title: "Push Report to Farmer",
    subtitle: "Publish soil report and notify farmer.",
    cardTitle: "Report",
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
  } satisfies FormScreenConfig,

  soilCancelRequest: {
    nodeId: "39:1055",
    slug: "cancel-request-page",
    parentHref: "/soil",
    parentLabel: "Soil Operations",
    breadcrumb: "Soil > Cancel Request",
    title: "Cancel Soil Request",
    message: "Cancel soil testing request ST-2041? The farmer will be notified.",
    confirmLabel: "Cancel Request",
    successHref: "/soil",
    danger: true,
    details: [
      { label: "Booking", value: "ST-2041" },
      { label: "Farmer", value: "Ramesh Patel" },
    ],
    mutate: async () => {
      await mockSoilService.cancelRequest("ST-2041");
    },
  } satisfies ConfirmScreenConfig,

  soilAssignTask: {
    nodeId: "39:1169",
    slug: "assign-task-page",
    parentHref: "/soil",
    parentLabel: "Soil Operations",
    breadcrumb: "Soil > Assign Task",
    title: "Assign Task",
    subtitle: "Assign soil task details and schedule.",
    cardTitle: "Assignment",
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
  } satisfies FormScreenConfig,

  soilTaskDetail: {
    nodeId: "39:1321",
    slug: "view-task-detail",
    parentHref: "/soil",
    parentLabel: "Soil Operations",
    breadcrumb: "Soil > Task Detail",
    title: "Soil Task Detail",
    subtitle: "View task status and field notes.",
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
  } satisfies DetailScreenConfig,

  soilPushedSuccess: {
    nodeId: "47:4",
    slug: "pushed-reports-success",
    parentHref: "/soil",
    parentLabel: "Soil Operations",
    title: "Reports Pushed",
    message: "Soil reports pushed to farmers successfully.",
    primaryHref: "/soil",
    primaryLabel: "Continue",
  } satisfies SuccessScreenConfig,
} as const;
