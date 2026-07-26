"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { WorkflowBackBar } from "@/components/workflow/WorkflowPrimitives";
import { StatusBadge } from "@/components/hub/HubPrimitives";

const SHELL_ASSET = "/figma-assets/admin-overview-dashboard";
const ASSET = "/figma-assets/documents-pending-verification";

const ICON = {
  fileText: "/figma-assets/financial-dashboard/file-text.svg",
  user: `${ASSET}/user.svg`,
  map: `${SHELL_ASSET}/map.svg`,
  creditCard: `${SHELL_ASSET}/credit-card.svg`,
  search: `${SHELL_ASSET}/search.svg`,
  chevronDown: `${SHELL_ASSET}/chevron-down.svg`,
  check: "/figma-assets/admin-login/check.svg",
  image: `${ASSET}/image.svg`,
};

type VerificationStatus = "Pending Review" | "Under Review";

type PendingDocument = {
  name: string;
  phone: string;
  documentType: string;
  submittedDate: string;
  filePreview: string;
  status: VerificationStatus;
};

const MOCK_DOCUMENTS: PendingDocument[] = [
  {
    name: "Rajesh Kumar Choudhary",
    phone: "+91 98450 12345",
    documentType: "Aadhaar Card",
    submittedDate: "14 Oct 2023",
    filePreview: "Aadhaar Front & Back",
    status: "Pending Review",
  },
  {
    name: "Savitri Devi",
    phone: "+91 81234 56789",
    documentType: "Land Ownership Record",
    submittedDate: "13 Oct 2023",
    filePreview: "Khasra Khatauni 2023",
    status: "Under Review",
  },
  {
    name: "Gurpreet Singh",
    phone: "+91 94420 98765",
    documentType: "Bank Passbook",
    submittedDate: "13 Oct 2023",
    filePreview: "SBI Passbook Main",
    status: "Pending Review",
  },
  {
    name: "Rameshwar Patel",
    phone: "+91 70123 45678",
    documentType: "Land Ownership Record",
    submittedDate: "12 Oct 2023",
    filePreview: "Registered Lease Deed",
    status: "Under Review",
  },
  {
    name: "Ananya Sen",
    phone: "+91 88990 11223",
    documentType: "Aadhaar Card",
    submittedDate: "12 Oct 2023",
    filePreview: "Aadhaar Card PDF",
    status: "Pending Review",
  },
  {
    name: "Venkatesh Prasad",
    phone: "+91 99001 22334",
    documentType: "Bank Passbook",
    submittedDate: "11 Oct 2023",
    filePreview: "Canara Bank Statement",
    status: "Pending Review",
  },
  {
    name: "Hari Singh Meena",
    phone: "+91 95556 78901",
    documentType: "Land Ownership Record",
    submittedDate: "11 Oct 2023",
    filePreview: "Jamabandi Nakal Copy",
    status: "Under Review",
  },
];

const STATUS_TONE: Record<VerificationStatus, "success" | "warn"> = {
  "Pending Review": "success",
  "Under Review": "warn",
};

function StatCard({
  label,
  value,
  hint,
  iconSrc,
  highlight = false,
}: {
  label: string;
  value: string;
  hint: string;
  iconSrc: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex flex-1 flex-col gap-3 rounded-2xl border bg-white p-5 ${
        highlight ? "border-2 border-[#2e7d32]" : "border-line"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold text-[#889a8b]">{label}</p>
        <div
          className={`flex size-9 items-center justify-center rounded-lg ${
            highlight ? "bg-[#e8f5e9]" : "bg-[#f4f6f4]"
          }`}
        >
          <span className="relative block size-[18px]">
            <Image src={iconSrc} alt="" fill className="object-contain" />
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-[32px] font-bold text-[#1c2a1e]">{value}</p>
        <p className="text-xs text-[#889a8b]">{hint}</p>
      </div>
    </div>
  );
}

export function DocumentsPendingVerificationScreen() {
  const [query, setQuery] = useState("");

  const filteredDocuments = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOCK_DOCUMENTS;
    return MOCK_DOCUMENTS.filter(
      (doc) => doc.name.toLowerCase().includes(q) || doc.phone.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="flex w-full flex-col gap-6 p-8 font-geist" data-node-id="6:425">
      <WorkflowBackBar parentHref="/users" parentLabel="Users" />

      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Total Pending" value="52" hint="Awaiting admin action" iconSrc={ICON.fileText} highlight />
        <StatCard label="Aadhaar Cards" value="18" hint="Proof of Identity" iconSrc={ICON.user} />
        <StatCard label="Land Records" value="20" hint="Ownership & Deeds" iconSrc={ICON.map} />
        <StatCard label="Bank Documents" value="14" hint="Passbook & Statements" iconSrc={ICON.creditCard} />
      </div>

      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-line bg-white p-4">
        <div className="flex min-w-[200px] flex-1 items-center gap-2 rounded-md bg-[#f4f6f4] px-3 py-2.5">
          <span className="relative block size-3.5 shrink-0">
            <Image src={ICON.search} alt="" fill className="object-contain" />
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by user name or phone..."
            className="w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-[#889a8b]"
          />
        </div>
        <button
          type="button"
          className="flex items-center gap-2 rounded-md border border-line px-4 py-2.5 text-[13px] font-medium text-[#4a5a4d]"
        >
          Document Type: All
          <span className="relative block size-3.5">
            <Image src={ICON.chevronDown} alt="" fill className="object-contain" />
          </span>
        </button>
        <button
          type="button"
          className="flex items-center gap-2 rounded-md border border-line px-4 py-2.5 text-[13px] font-medium text-[#4a5a4d]"
        >
          Status: Pending
          <span className="relative block size-3.5">
            <Image src={ICON.chevronDown} alt="" fill className="object-contain" />
          </span>
        </button>
        <button
          type="button"
          className="flex items-center gap-2 rounded-md bg-[#2e7d32] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#2e7d32]/90"
        >
          <span className="relative block size-4">
            <Image src={ICON.check} alt="" fill className="object-contain" />
          </span>
          Bulk Verify
        </button>
      </div>

      <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead className="bg-[#f4f6f4]">
              <tr className="border-b border-line text-xs font-semibold uppercase text-[#4a5a4d]">
                <th className="px-4 py-3">User Name &amp; Phone</th>
                <th className="px-4 py-3">Document Type</th>
                <th className="px-4 py-3">Submitted Date</th>
                <th className="px-4 py-3">File Preview</th>
                <th className="px-4 py-3">Verification Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocuments.map((doc) => (
                <tr key={`${doc.name}-${doc.documentType}`} className="border-b border-line/70">
                  <td className="px-4 py-4">
                    <Link
                      href="/users/profile/demo"
                      className="font-semibold text-[#1c2a1e] hover:underline"
                      title="View Full Profile"
                    >
                      {doc.name}
                    </Link>
                    <p className="text-xs text-[#889a8b]">{doc.phone}</p>
                  </td>
                  <td className="px-4 py-4 font-medium text-[#4a5a4d]">{doc.documentType}</td>
                  <td className="px-4 py-4 text-[#4a5a4d]">{doc.submittedDate}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <span className="flex size-10 items-center justify-center rounded-md border border-line bg-[#f4f6f4]">
                        <span className="relative block size-4">
                          <Image src={ICON.image} alt="" fill className="object-contain" />
                        </span>
                      </span>
                      <span className="text-xs font-medium text-[#4a5a4d]">{doc.filePreview}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <StatusBadge label={doc.status} tone={STATUS_TONE[doc.status]} />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        href="/users/profile/demo"
                        className="rounded-md bg-[#2e7d32] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2e7d32]/90"
                      >
                        Verify
                      </Link>
                      <Link
                        href="/users"
                        className="rounded-md border border-[#c62828] px-3.5 py-2 text-xs font-semibold text-[#c62828] hover:bg-[#c62828]/5"
                      >
                        Reject
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between bg-[#f4f6f4] px-6 py-5">
          <p className="text-[13px] text-[#4a5a4d]">
            Showing <span className="font-semibold">1-7</span> of <span className="font-semibold">52</span> pending
            documents
          </p>
          <div className="flex items-center gap-2">
            <button type="button" className="rounded-md border border-line bg-white px-3 py-1.5 text-xs font-semibold text-[#889a8b]">
              Previous
            </button>
            <button type="button" className="rounded-md bg-[#2e7d32] px-3 py-1.5 text-xs font-semibold text-white">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
