import {
  mockDataService,
  mockEmployeeService,
  mockPaymentService,
} from "@/lib/services/mock-mutations";
import type {
  ConfirmScreenConfig,
  DetailScreenConfig,
  FormScreenConfig,
  QueueScreenConfig,
  SuccessScreenConfig,
} from "@/features/workflows/DedicatedWorkflowScreens";

function entityFields(label: string) {
  return [
    { name: "name", label: `${label} Name`, placeholder: `Enter ${label.toLowerCase()} name` },
    { name: "category", label: "Category", placeholder: "Category" },
    {
      name: "status",
      label: "Status",
      type: "select" as const,
      options: ["Active", "Draft"],
    },
    { name: "notes", label: "Notes", type: "textarea" as const },
  ];
}

function entityKind(label: string) {
  return label.toLowerCase().replace(/\s+/g, "-");
}

/** Batch 5 (D) + Batch 6 (E) dedicated screen configs */
export const batch56 = {
  addNewCrop: {
    nodeId: "10:11",
    slug: "add-new-crop",
    parentHref: "/data/crops",
    parentLabel: "Crop Database",
    breadcrumb: "Data > Crops > Add New Crop",
    title: "Add New Crop",
    subtitle: "Register a crop variety for farmer recommendations and guides.",
    cardTitle: "Crop Details",
    fields: entityFields("Crop"),
    submitLabel: "Add Crop",
    successHref: "/data/crops",
    mutate: async (v) => {
      await mockDataService.saveEntity(entityKind("Crop"), v);
    },
  } satisfies FormScreenConfig,

  addNewSoilType: {
    nodeId: "10:209",
    slug: "add-new-soil-type",
    parentHref: "/data/soil",
    parentLabel: "Soil Database",
    breadcrumb: "Data > Soil > Add New Soil Type",
    title: "Add New Soil Type",
    subtitle: "Define a soil type used in crop suitability and mapping rules.",
    cardTitle: "Soil Type Details",
    fields: entityFields("Soil Type"),
    submitLabel: "Add Soil Type",
    successHref: "/data/soil/save-confirmation",
    mutate: async (v) => {
      await mockDataService.saveEntity(entityKind("Soil Type"), v);
    },
  } satisfies FormScreenConfig,

  addNewFertilizerRule: {
    nodeId: "10:399",
    slug: "add-new-fertilizer-rule",
    parentHref: "/data/fertilizer",
    parentLabel: "Fertilizer Guide",
    breadcrumb: "Data > Fertilizer > Add New Rule",
    title: "Add New Fertilizer Rule",
    subtitle: "Create a fertilizer recommendation rule for a crop and soil context.",
    cardTitle: "Rule Details",
    fields: entityFields("Fertilizer Rule"),
    submitLabel: "Add Fertilizer Rule",
    successHref: "/data/fertilizer/save-confirmation",
    mutate: async (v) => {
      await mockDataService.saveEntity(entityKind("Fertilizer Rule"), v);
    },
  } satisfies FormScreenConfig,

  addNotificationTemplate: {
    nodeId: "10:973",
    slug: "add-new-notification-template",
    parentHref: "/data/notifications",
    parentLabel: "Notifications",
    breadcrumb: "Data > Notifications > Add Template",
    title: "Add Notification Template",
    subtitle: "Create a reusable push, inbox, or SMS message template.",
    cardTitle: "Template",
    fields: [
      { name: "title", label: "Template Title", placeholder: "e.g. Price Drop Alert" },
      { name: "channel", label: "Channel", type: "select", options: ["Push", "Inbox", "SMS"] },
      { name: "body", label: "Message Body", type: "textarea" },
    ],
    submitLabel: "Save Template",
    successHref: "/data/notifications",
    mutate: async (v) => {
      await mockDataService.saveEntity("tpl", v);
    },
  } satisfies FormScreenConfig,

  addLanguageContent: {
    nodeId: "10:1160",
    slug: "add-new-language-content",
    parentHref: "/data/language",
    parentLabel: "Language Content",
    breadcrumb: "Data > Language > Add Content",
    title: "Add Language Content",
    subtitle: "Add a localization key with English, Hindi, and Gujarati copy.",
    cardTitle: "Translations",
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
  } satisfies FormScreenConfig,

  reviewConfirmEmployee: {
    nodeId: "11:4",
    slug: "review-confirm-employee",
    parentHref: "/employees/add",
    parentLabel: "Add Employee",
    breadcrumb: "Employees > Add > Review & Confirm",
    title: "Review & Confirm Employee",
    message:
      "Create employee account with the submitted details? Login credentials will be emailed after creation.",
    confirmLabel: "Confirm & Create",
    successHref: "/employees/added-success",
    details: [
      { label: "Name", value: "New Field Employee" },
      { label: "Role", value: "Field Agent" },
      { label: "Department", value: "Soil Testing" },
      { label: "District", value: "Anand" },
    ],
    mutate: async () => {
      await mockEmployeeService.createEmployee({ fullName: "New Employee" });
    },
  } satisfies ConfirmScreenConfig,

  employeeAddedSuccess: {
    nodeId: "11:364",
    slug: "employee-added-success",
    parentHref: "/employees",
    parentLabel: "Employees",
    title: "Employee Added",
    message: "Staff account created successfully. They can sign in after claiming the invite.",
    primaryHref: "/employees",
    primaryLabel: "Back to Employees",
    secondaryHref: "/employees/add",
    secondaryLabel: "Add Another",
  } satisfies SuccessScreenConfig,

  editCropDetails: {
    nodeId: "11:505",
    slug: "edit-crop-details",
    parentHref: "/data/crops",
    parentLabel: "Crop Database",
    breadcrumb: "Data > Crops > Edit Crop",
    title: "Edit Crop Details",
    subtitle: "Update crop metadata used across recommendations and guides.",
    cardTitle: "Crop Details",
    fields: entityFields("Crop").map((f) =>
      f.name === "name" ? { ...f, defaultValue: "Wheat (Lok-1)" } : f,
    ),
    submitLabel: "Save Crop",
    successHref: "/data/crops",
    mutate: async (v) => {
      await mockDataService.saveEntity(entityKind("Crop"), v);
    },
  } satisfies FormScreenConfig,

  disableCropConfirm: {
    nodeId: "11:867",
    slug: "disable-crop-confirmation",
    parentHref: "/data/crops",
    parentLabel: "Crop Database",
    breadcrumb: "Data > Crops > Disable",
    title: "Disable Crop Confirmation",
    message: "Disable this crop? It will no longer appear in farmer recommendations.",
    confirmLabel: "Disable Crop",
    successHref: "/data/crops",
    danger: true,
    details: [
      { label: "Crop", value: "Wheat (Lok-1)" },
      { label: "Status", value: "Active → Disabled" },
    ],
    mutate: async () => {
      await mockDataService.disableEntity("crop-demo");
    },
  } satisfies ConfirmScreenConfig,

  editSoilRule: {
    nodeId: "21:278",
    slug: "desktop-edit-soil-rule",
    parentHref: "/data/soil",
    parentLabel: "Soil Database",
    breadcrumb: "Data > Soil > Edit Rule",
    title: "Edit Soil Rule",
    subtitle: "Adjust soil rule parameters before reviewing production changes.",
    cardTitle: "Soil Rule",
    fields: entityFields("Soil Rule"),
    submitLabel: "Save Soil Rule",
    successHref: "/data/soil/review-changes",
    mutate: async (v) => {
      await mockDataService.saveEntity(entityKind("Soil Rule"), v);
    },
  } satisfies FormScreenConfig,

  addCropMapping: {
    nodeId: "21:372",
    slug: "desktop-add-crop-mapping",
    parentHref: "/data/soil",
    parentLabel: "Soil Database",
    breadcrumb: "Data > Soil > Add Crop Mapping",
    title: "Add Crop Mapping",
    subtitle: "Map a soil type to a recommended crop with optional notes.",
    cardTitle: "Mapping",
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
  } satisfies FormScreenConfig,

  reviewSoilChanges: {
    nodeId: "21:466",
    slug: "desktop-review-changes",
    parentHref: "/data/soil",
    parentLabel: "Soil Database",
    breadcrumb: "Data > Soil > Review Changes",
    title: "Review Soil Changes",
    message: "Review and save soil database changes to production content?",
    confirmLabel: "Save Changes",
    successHref: "/data/soil/save-confirmation",
    details: [
      { label: "Changes", value: "2 pending updates" },
      { label: "Target", value: "Production content" },
    ],
  } satisfies ConfirmScreenConfig,

  soilSaveConfirmation: {
    nodeId: "21:564",
    slug: "soil-save-confirmation",
    parentHref: "/data/soil",
    parentLabel: "Soil Database",
    title: "Soil Changes Saved",
    message: "Soil rule updates saved successfully.",
    primaryHref: "/data/soil",
    primaryLabel: "Continue",
  } satisfies SuccessScreenConfig,

  editFertilizerRule: {
    nodeId: "27:5",
    slug: "desktop-edit-rule",
    parentHref: "/data/fertilizer",
    parentLabel: "Fertilizer Guide",
    breadcrumb: "Data > Fertilizer > Edit Rule",
    title: "Edit Fertilizer Rule",
    subtitle: "Update NPK schedule and micronutrient guidance for this crop.",
    cardTitle: "Rule Details",
    fields: entityFields("Fertilizer Rule").map((f) =>
      f.name === "name" ? { ...f, defaultValue: "Wheat Basal NPK" } : f,
    ),
    submitLabel: "Save Fertilizer Rule",
    successHref: "/data/fertilizer/save-confirmation",
    mutate: async (v) => {
      await mockDataService.saveEntity(entityKind("Fertilizer Rule"), v);
    },
  } satisfies FormScreenConfig,

  fertilizerCropGuide: {
    nodeId: "27:134",
    slug: "desktop-crop-guide",
    parentHref: "/data/fertilizer",
    parentLabel: "Fertilizer Guide",
    breadcrumb: "Data > Fertilizer > Crop Guide",
    title: "Crop Fertilizer Guide",
    subtitle: "Published fertilizer schedule for wheat.",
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
  } satisfies DetailScreenConfig,

  fertilizerSaveConfirmation: {
    nodeId: "28:6",
    slug: "fertilizer-save-confirmation",
    parentHref: "/data/fertilizer",
    parentLabel: "Fertilizer Guide",
    title: "Fertilizer Rule Saved",
    message: "Changes saved successfully.",
    primaryHref: "/data/fertilizer",
    primaryLabel: "Continue",
  } satisfies SuccessScreenConfig,

  duplicateFertilizerRule: {
    nodeId: "28:81",
    slug: "desktop-duplicate-rule",
    parentHref: "/data/fertilizer",
    parentLabel: "Fertilizer Guide",
    breadcrumb: "Data > Fertilizer > Duplicate",
    title: "Duplicate Fertilizer Rule",
    message: "Duplicate this fertilizer rule? A draft copy will be created.",
    confirmLabel: "Duplicate Rule",
    successHref: "/data/fertilizer/edit",
    details: [
      { label: "Source", value: "Wheat Basal NPK" },
      { label: "New status", value: "Draft" },
    ],
  } satisfies ConfirmScreenConfig,

  disableFertilizerRule: {
    nodeId: "28:181",
    slug: "desktop-disable-rule",
    parentHref: "/data/fertilizer",
    parentLabel: "Fertilizer Guide",
    breadcrumb: "Data > Fertilizer > Disable",
    title: "Disable Fertilizer Rule",
    message: "Disable this fertilizer rule? Farmers will stop receiving it.",
    confirmLabel: "Disable Rule",
    successHref: "/data/fertilizer",
    danger: true,
    mutate: async () => {
      await mockDataService.disableEntity("fert-demo");
    },
  } satisfies ConfirmScreenConfig,

  // —— Batch 6 ——
  editMarketPrice: {
    nodeId: "31:504",
    slug: "edit-price",
    parentHref: "/data/market-prices",
    parentLabel: "Market Prices",
    breadcrumb: "Data > Market Prices > Edit",
    title: "Edit Price",
    subtitle: "Update the latest mandi price for a commodity.",
    cardTitle: "Price Entry",
    fields: [
      { name: "commodity", label: "Commodity", placeholder: "Wheat", defaultValue: "Wheat" },
      { name: "mandi", label: "Mandi", placeholder: "Unjha", defaultValue: "Unjha" },
      { name: "price", label: "Price (₹/qtl)", type: "number", defaultValue: "2450" },
    ],
    submitLabel: "Update Price",
    successHref: "/data/market-prices/update-success",
    mutate: async (v) => {
      await mockDataService.saveEntity("price", { name: v.commodity, ...v });
    },
  } satisfies FormScreenConfig,

  generatePriceAlert: {
    nodeId: "31:661",
    slug: "generate-price-alert",
    parentHref: "/data/market-prices",
    parentLabel: "Market Prices",
    breadcrumb: "Data > Market Prices > Generate Alert",
    title: "Generate Price Alert",
    subtitle: "Notify farmers about a significant price movement.",
    cardTitle: "Alert Content",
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
  } satisfies FormScreenConfig,

  marketPriceHistory: {
    nodeId: "31:878",
    slug: "view-history",
    parentHref: "/data/market-prices",
    parentLabel: "Market Prices",
    breadcrumb: "Data > Market Prices > History",
    title: "Price History",
    subtitle: "Recent mandi price changes.",
    columns: ["Date", "Commodity", "Mandi", "Price", "Change"],
    rows: [
      { Date: "24 Jul", Commodity: "Wheat", Mandi: "Unjha", Price: "₹2,450", Change: "+1.2%" },
      { Date: "23 Jul", Commodity: "Wheat", Mandi: "Unjha", Price: "₹2,420", Change: "-0.4%" },
      { Date: "22 Jul", Commodity: "Cotton", Mandi: "Rajkot", Price: "₹6,800", Change: "+0.8%" },
    ],
  } satisfies QueueScreenConfig,

  updatePriceSuccess: {
    nodeId: "34:4",
    slug: "update-price-success",
    parentHref: "/data/market-prices",
    parentLabel: "Market Prices",
    title: "Price Updated",
    message: "Market price saved successfully.",
    primaryHref: "/data/market-prices",
    primaryLabel: "Continue",
  } satisfies SuccessScreenConfig,

  sendAlertSuccess: {
    nodeId: "34:117",
    slug: "send-alert-success",
    parentHref: "/data/market-prices",
    parentLabel: "Market Prices",
    title: "Alert Sent",
    message: "Price alert delivered successfully.",
    primaryHref: "/data/market-prices",
    primaryLabel: "Continue",
  } satisfies SuccessScreenConfig,

  addWeatherAlertRule: {
    nodeId: "34:248",
    slug: "add-alert-rule",
    parentHref: "/data/weather-alerts",
    parentLabel: "Weather Alerts",
    breadcrumb: "Data > Weather Alerts > Add Rule",
    title: "Add Weather Alert Rule",
    subtitle: "Define a trigger and farmer-facing message for weather events.",
    cardTitle: "Alert Rule",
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
  } satisfies FormScreenConfig,

  editWeatherAlertRule: {
    nodeId: "35:290",
    slug: "edit-rule-page",
    parentHref: "/data/weather-alerts",
    parentLabel: "Weather Alerts",
    breadcrumb: "Data > Weather Alerts > Edit Rule",
    title: "Edit Weather Alert Rule",
    subtitle: "Update trigger conditions or farmer message copy.",
    cardTitle: "Alert Rule",
    fields: [
      {
        name: "name",
        label: "Rule Name",
        placeholder: "Heavy rain warning",
        defaultValue: "Heavy rain warning",
      },
      {
        name: "trigger",
        label: "Trigger",
        type: "select",
        options: ["Rain > 50mm", "Heat > 42°C", "Wind > 40km/h"],
      },
      {
        name: "message",
        label: "Farmer Message",
        type: "textarea",
        defaultValue: "Heavy rain expected. Protect harvested produce.",
      },
    ],
    submitLabel: "Save Rule",
    successHref: "/data/weather-alerts/save-success",
    mutate: async (v) => {
      await mockDataService.saveEntity("wx", v);
    },
  } satisfies FormScreenConfig,

  testWeatherAlert: {
    nodeId: "35:421",
    slug: "test-alert-page",
    parentHref: "/data/weather-alerts",
    parentLabel: "Weather Alerts",
    title: "Test Weather Alert",
    message: "A test push will be sent to your staff device using the current rule copy.",
    primaryHref: "/data/weather-alerts/message-preview",
    primaryLabel: "Preview Message",
    secondaryHref: "/data/weather-alerts",
    secondaryLabel: "Cancel",
  } satisfies SuccessScreenConfig,

  weatherMessagePreview: {
    nodeId: "35:524",
    slug: "message-preview-page",
    parentHref: "/data/weather-alerts",
    parentLabel: "Weather Alerts",
    title: "Message Preview",
    message:
      "Heavy rain expected in Mehsana today. Protect harvested produce and avoid fertilizer application.",
    primaryHref: "/data/weather-alerts",
    primaryLabel: "Done",
  } satisfies SuccessScreenConfig,

  disableWeatherRule: {
    nodeId: "35:617",
    slug: "disable-rule-page",
    parentHref: "/data/weather-alerts",
    parentLabel: "Weather Alerts",
    breadcrumb: "Data > Weather Alerts > Disable",
    title: "Disable Weather Rule",
    message: "Disable this weather alert rule?",
    confirmLabel: "Disable Rule",
    successHref: "/data/weather-alerts",
    danger: true,
  } satisfies ConfirmScreenConfig,

  weatherSaveSuccess: {
    nodeId: "36:4",
    slug: "save-changes-success",
    parentHref: "/data/weather-alerts",
    parentLabel: "Weather Alerts",
    title: "Changes Saved",
    message: "Weather alert rule updated.",
    primaryHref: "/data/weather-alerts",
    primaryLabel: "Continue",
  } satisfies SuccessScreenConfig,

  editNotificationTemplate: {
    nodeId: "36:111",
    slug: "edit-template",
    parentHref: "/data/notifications",
    parentLabel: "Notifications",
    breadcrumb: "Data > Notifications > Edit Template",
    title: "Edit Notification Template",
    subtitle: "Update template title and body before previewing a test send.",
    cardTitle: "Template",
    fields: [
      {
        name: "title",
        label: "Template Title",
        defaultValue: "Soil report ready",
      },
      {
        name: "body",
        label: "Body",
        type: "textarea",
        defaultValue: "Your soil test report is ready. Open the app to view recommendations.",
      },
    ],
    submitLabel: "Save Template",
    successHref: "/data/notifications/preview",
    mutate: async (v) => {
      await mockDataService.saveEntity("tpl", v);
    },
  } satisfies FormScreenConfig,

  previewNotification: {
    nodeId: "36:301",
    slug: "preview-message",
    parentHref: "/data/notifications",
    parentLabel: "Notifications",
    title: "Preview Message",
    message: "Your soil test report is ready. Open the app to view recommendations.",
    primaryHref: "/data/notifications/send-test",
    primaryLabel: "Send Test",
    secondaryHref: "/data/notifications",
    secondaryLabel: "Back",
  } satisfies SuccessScreenConfig,

  sendTestNotification: {
    nodeId: "36:500",
    slug: "send-test",
    parentHref: "/data/notifications",
    parentLabel: "Notifications",
    breadcrumb: "Data > Notifications > Send Test",
    title: "Send Test Notification",
    subtitle: "Deliver a test message to a staff inbox before publishing.",
    cardTitle: "Recipient",
    fields: [
      {
        name: "email",
        label: "Staff Email",
        type: "email",
        placeholder: "ops@kisansangam.in",
        defaultValue: "ops@kisansangam.in",
      },
    ],
    submitLabel: "Send Test",
    successHref: "/data/notifications",
    mutate: async () => {
      await mockPaymentService.retryPayment("test");
    },
  } satisfies FormScreenConfig,
} as const;
