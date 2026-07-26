import { mockLandService } from "@/lib/services/mock-mutations";
import type {
  ConfirmScreenConfig,
  DetailScreenConfig,
  FormScreenConfig,
  SuccessScreenConfig,
} from "@/features/workflows/DedicatedWorkflowScreens";

/** Visual Batch 9 — Batch H land leasing */
export const batch9 = {
  landLeaseDetail: {
    nodeId: "41:11",
    slug: "view-lease-detail",
    parentHref: "/land-leasing",
    parentLabel: "Land Leasing",
    breadcrumb: "Land Leasing > Listing Detail",
    title: "Lease Listing Detail",
    subtitle: "Review listing LL-441 before approval.",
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
  } satisfies DetailScreenConfig,

  landApprove: {
    nodeId: "41:170",
    slug: "approve-lease-page",
    parentHref: "/land-leasing/leases/demo",
    parentLabel: "Listing Detail",
    breadcrumb: "Land Leasing > Approve",
    title: "Approve Land Listing",
    message: "Approve land listing LL-441 for publication?",
    confirmLabel: "Approve Listing",
    successHref: "/land-leasing/approval-success",
    details: [
      { label: "Listing", value: "LL-441" },
      { label: "Owner", value: "Harish Patel" },
      { label: "Village", value: "Unjha" },
    ],
    mutate: async () => {
      await mockLandService.approveListing("LL-441");
    },
  } satisfies ConfirmScreenConfig,

  landReject: {
    nodeId: "41:287",
    slug: "reject-listing-page",
    parentHref: "/land-leasing/leases/demo",
    parentLabel: "Listing Detail",
    breadcrumb: "Land Leasing > Reject",
    title: "Reject Land Listing",
    subtitle: "Provide a reason before rejecting this listing.",
    cardTitle: "Rejection",
    fields: [
      {
        name: "reason",
        label: "Rejection Reason",
        type: "select",
        options: ["Incomplete documents", "Ownership mismatch", "Duplicate listing", "Other"],
      },
      { name: "notes", label: "Notes for Owner", type: "textarea" },
    ],
    submitLabel: "Reject Listing",
    successHref: "/land-leasing/rejected-success",
    mutate: async (v) => {
      await mockLandService.rejectListing("LL-441", v.reason || v.notes || "");
    },
  } satisfies FormScreenConfig,

  landDocuments: {
    nodeId: "41:543",
    slug: "view-documents-page",
    parentHref: "/land-leasing/leases/demo",
    parentLabel: "Listing Detail",
    breadcrumb: "Land Leasing > Documents",
    title: "Listing Documents",
    subtitle: "Review uploaded ownership and survey documents.",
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
  } satisfies DetailScreenConfig,

  landMarkActive: {
    nodeId: "41:750",
    slug: "mark-lease-active-page",
    parentHref: "/land-leasing",
    parentLabel: "Land Leasing",
    breadcrumb: "Land Leasing > Mark Active",
    title: "Mark Lease Active",
    subtitle: "Set lease dates and tenant before activating.",
    cardTitle: "Lease Terms",
    fields: [
      { name: "startDate", label: "Lease Start", placeholder: "01 Aug 2026", defaultValue: "01 Aug 2026" },
      { name: "endDate", label: "Lease End", placeholder: "31 Jan 2027", defaultValue: "31 Jan 2027" },
      { name: "tenant", label: "Tenant Farmer", placeholder: "Name" },
    ],
    submitLabel: "Mark Active",
    successHref: "/land-leasing",
    mutate: async () => {
      await mockLandService.markActive("LL-441");
    },
  } satisfies FormScreenConfig,

  landDownloadAgreement: {
    nodeId: "41:896",
    slug: "download-agreement-page",
    parentHref: "/land-leasing",
    parentLabel: "Land Leasing",
    title: "Download Agreement",
    message:
      "Digital lease agreement for LL-441 is ready. Download opens a mock PDF in preview mode.",
    primaryHref: "/land-leasing/leases/demo",
    primaryLabel: "Back to Listing",
    secondaryHref: "/land-leasing",
    secondaryLabel: "Land Leasing Hub",
  } satisfies SuccessScreenConfig,

  landApprovalSuccess: {
    nodeId: "42:14",
    slug: "approval-successful",
    parentHref: "/land-leasing",
    parentLabel: "Land Leasing",
    title: "Approval Successful",
    message: "Land listing approved successfully.",
    primaryHref: "/land-leasing",
    primaryLabel: "Continue",
    secondaryHref: "/land-leasing/mark-active",
    secondaryLabel: "Mark Lease Active",
  } satisfies SuccessScreenConfig,

  landRejectedSuccess: {
    nodeId: "42:153",
    slug: "rejected-successfully",
    parentHref: "/land-leasing",
    parentLabel: "Land Leasing",
    title: "Listing Rejected",
    message: "Land listing rejected successfully.",
    primaryHref: "/land-leasing",
    primaryLabel: "Continue",
  } satisfies SuccessScreenConfig,

  landVerificationDocuments: {
    nodeId: "42:285",
    slug: "view-verification-documents",
    parentHref: "/land-leasing",
    parentLabel: "Land Leasing",
    breadcrumb: "Land Leasing > Verification Documents",
    title: "Verification Documents",
    subtitle: "Documents submitted for land listing verification.",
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
  } satisfies DetailScreenConfig,
} as const;
