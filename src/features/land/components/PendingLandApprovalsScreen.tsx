"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { WorkflowBackBar } from "@/components/workflow/WorkflowPrimitives";
import { StatusBadge } from "@/components/hub/HubPrimitives";

const ASSET = "/figma-assets/pending-land-listing-approvals";

const ICON = {
  chevronDown: `${ASSET}/chevron-down.svg`,
  filter: `${ASSET}/filter.svg`,
  leaf: `${ASSET}/leaf.svg`,
  search: `${ASSET}/search.svg`,
  clock: `${ASSET}/clock.svg`,
  building: `${ASSET}/building.svg`,
  home: `${ASSET}/home.svg`,
  clockSmall: `${ASSET}/clock-small.svg`,
  checkCheck: `${ASSET}/check-check.svg`,
  chevronRight: `${ASSET}/chevron-right.svg`,
  chevronLeft: `${ASSET}/chevron-left.svg`,
  checkCircle: `${ASSET}/check-circle.svg`,
};

export type LandType = "Agricultural" | "Commercial" | "Residential";
export type DocumentStatus = "Verified" | "Pending";

export type PendingLandListing = {
  id: string;
  farmerName: string;
  phone: string;
  district: string;
  village: string;
  sizeAcres: number;
  landType: LandType;
  pricePerAcre: string;
  submittedOn: string;
  documentStatus: DocumentStatus;
};

export type PendingLandApprovalsData = {
  totalPending: number;
  agriculturalCount: number;
  commercialCount: number;
  residentialCount: number;
  listings: PendingLandListing[];
};

const LAND_TYPE_TONE: Record<LandType, "success" | "info" | "warn"> = {
  Agricultural: "success",
  Commercial: "info",
  Residential: "warn",
};

export function PendingLandApprovalsScreen({ data }: { data: PendingLandApprovalsData }) {
  const [district, setDistrict] = useState("All Districts");
  const [landType, setLandType] = useState("All Types");
  const [query, setQuery] = useState("");

  const districts = useMemo(
    () => ["All Districts", ...Array.from(new Set(data.listings.map((row) => row.district)))],
    [data.listings],
  );

  const filteredListings = useMemo(() => {
    return data.listings.filter((row) => {
      if (district !== "All Districts" && row.district !== district) return false;
      if (landType !== "All Types" && row.landType !== landType) return false;
      const q = query.trim().toLowerCase();
      if (q && !row.farmerName.toLowerCase().includes(q) && !row.village.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [data.listings, district, landType, query]);

  return (
    <div className="flex w-full flex-col gap-6 p-8 font-geist" data-node-id="6:1202">
      <WorkflowBackBar parentHref="/land-leasing" parentLabel="Land Leasing" />

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3 rounded-xl border border-line bg-white p-4">
          <span className="relative block size-[18px] shrink-0 text-ink-muted">
            <Image src={ICON.filter} alt="" fill className="object-contain" />
          </span>
          <label className="flex items-center gap-2 text-sm text-ink-muted">
            District:
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="rounded-lg border border-line bg-white px-2.5 py-1.5 text-sm font-semibold text-ink outline-none"
            >
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm text-ink-muted">
            Land Type:
            <select
              value={landType}
              onChange={(e) => setLandType(e.target.value)}
              className="rounded-lg border border-line bg-white px-2.5 py-1.5 text-sm font-semibold text-ink outline-none"
            >
              {["All Types", "Agricultural", "Commercial", "Residential"].map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <div className="flex min-w-[220px] flex-1 items-center gap-2 rounded-lg bg-[#f4f6f4] px-3 py-2">
            <span className="relative block size-3.5 shrink-0">
              <Image src={ICON.search} alt="" fill className="object-contain" />
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by farmer name or village..."
              className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted"
            />
          </div>
        </div>
        <button
          type="button"
          className="flex shrink-0 items-center gap-2 rounded-lg bg-brand-primary px-5 py-3 text-sm font-semibold text-white hover:bg-brand-primary/90"
        >
          <span className="relative block size-4">
            <Image src={ICON.checkCheck} alt="" fill className="object-contain" />
          </span>
          Bulk Approve ({data.totalPending})
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <StatCard
          label="Total Pending"
          value={data.totalPending}
          hint="Requires immediate review"
          iconSrc={ICON.clock}
          iconBg="#fff3e0"
        />
        <StatCard
          label="Agricultural Land"
          value={data.agriculturalCount}
          hint="Food production &amp; cultivation"
          iconSrc={ICON.leaf}
          iconBg="#e8f5e9"
        />
        <StatCard
          label="Commercial Land"
          value={data.commercialCount}
          hint="High-value corporate leases"
          iconSrc={ICON.building}
          iconBg="#e3f2fd"
        />
        <StatCard
          label="Residential Plots"
          value={data.residentialCount}
          hint="Plots for residential build"
          iconSrc={ICON.home}
          iconBg="#ffebee"
        />
      </div>

      <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-[11px] font-semibold uppercase text-ink-muted">
                <th className="px-4 py-3">Farmer Name &amp; Phone</th>
                <th className="px-4 py-3">Land Location</th>
                <th className="px-4 py-3">Size (Acres)</th>
                <th className="px-4 py-3">Land Type</th>
                <th className="px-4 py-3">Price (₹/Acre)</th>
                <th className="px-4 py-3">Submitted On</th>
                <th className="px-4 py-3">Documents</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredListings.map((row) => (
                <tr key={row.id} className="border-b border-line/70">
                  <td className="px-4 py-4">
                    <Link
                      href="/land-leasing/leases/demo"
                      className="font-semibold text-ink hover:text-brand-primary hover:underline"
                    >
                      {row.farmerName}
                    </Link>
                    <p className="text-xs text-ink-muted">{row.phone}</p>
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-medium text-ink">{row.district}</p>
                    <p className="text-xs text-ink-muted">{row.village}</p>
                  </td>
                  <td className="px-4 py-4 text-ink-muted">{row.sizeAcres} Acres</td>
                  <td className="px-4 py-4">
                    <StatusBadge label={row.landType} tone={LAND_TYPE_TONE[row.landType]} />
                  </td>
                  <td className="px-4 py-4 font-medium text-ink">₹{row.pricePerAcre}</td>
                  <td className="px-4 py-4 text-ink-muted">{row.submittedOn}</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="relative block size-3">
                        <Image
                          src={row.documentStatus === "Verified" ? ICON.checkCircle : ICON.clockSmall}
                          alt=""
                          fill
                          className="object-contain"
                        />
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          row.documentStatus === "Verified" ? "text-brand-accent" : "text-status-warn"
                        }`}
                      >
                        {row.documentStatus}
                      </span>
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        href="/land-leasing/approve"
                        className="rounded-md border border-brand-primary px-3 py-1.5 text-xs font-semibold text-brand-primary hover:bg-brand-primary hover:text-white"
                      >
                        Approve
                      </Link>
                      <Link
                        href="/land-leasing/reject"
                        className="rounded-md border border-status-danger px-3 py-1.5 text-xs font-semibold text-status-danger hover:bg-status-danger hover:text-white"
                      >
                        Reject
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredListings.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center text-sm text-ink-muted">
                    No pending listings match these filters.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between bg-[#f4f6f4] px-6 py-4">
          <p className="text-[13px] text-ink-muted">
            Showing <span className="font-semibold text-ink">1-{filteredListings.length}</span> of{" "}
            <span className="font-semibold text-ink">{data.totalPending}</span> pending listings
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="flex items-center gap-1 rounded-md border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink-muted"
            >
              <span className="relative block size-3.5">
                <Image src={ICON.chevronLeft} alt="" fill className="object-contain" />
              </span>
              Previous
            </button>
            {[1, 2, 3, 4].map((page) => (
              <span
                key={page}
                className={`flex size-8 items-center justify-center rounded-md text-xs font-semibold ${
                  page === 1
                    ? "bg-brand-primary text-white"
                    : "border border-line bg-white text-ink"
                }`}
              >
                {page}
              </span>
            ))}
            <button
              type="button"
              className="flex items-center gap-1 rounded-md bg-brand-primary px-3 py-1.5 text-xs font-semibold text-white"
            >
              Next
              <span className="relative block size-3.5">
                <Image src={ICON.chevronRight} alt="" fill className="object-contain" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  hint,
  iconSrc,
  iconBg,
}: {
  label: string;
  value: number;
  hint: string;
  iconSrc: string;
  iconBg: string;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-line bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-medium text-ink-muted">{label}</p>
        <div
          className="flex size-9 items-center justify-center rounded-full"
          style={{ backgroundColor: iconBg }}
        >
          <span className="relative block size-[18px]">
            <Image src={iconSrc} alt="" fill className="object-contain" />
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-3xl font-bold text-ink">{value}</p>
        <p className="text-xs text-ink-muted" dangerouslySetInnerHTML={{ __html: hint }} />
      </div>
    </div>
  );
}

export const defaultPendingLandApprovalsData: PendingLandApprovalsData = {
  totalPending: 28,
  agriculturalCount: 16,
  commercialCount: 7,
  residentialCount: 5,
  listings: [
    {
      id: "LL-3301",
      farmerName: "Rajeshbhai Patel",
      phone: "+91 98250 12345",
      district: "Junagadh",
      village: "Mendarda",
      sizeAcres: 8.5,
      landType: "Agricultural",
      pricePerAcre: "15,50,000",
      submittedOn: "12 Oct 2023",
      documentStatus: "Verified",
    },
    {
      id: "LL-3302",
      farmerName: "Mansukhbhai Chaudhari",
      phone: "+91 99090 87654",
      district: "Anand",
      village: "Vasad",
      sizeAcres: 12.0,
      landType: "Agricultural",
      pricePerAcre: "18,00,000",
      submittedOn: "11 Oct 2023",
      documentStatus: "Verified",
    },
    {
      id: "LL-3303",
      farmerName: "Devendra Singh Jhala",
      phone: "+91 97243 55112",
      district: "Mehsana",
      village: "Kadi",
      sizeAcres: 4.2,
      landType: "Commercial",
      pricePerAcre: "45,00,000",
      submittedOn: "10 Oct 2023",
      documentStatus: "Pending",
    },
    {
      id: "LL-3304",
      farmerName: "Rambhai Gadhavi",
      phone: "+91 94261 44889",
      district: "Rajkot",
      village: "Gondal",
      sizeAcres: 15.0,
      landType: "Agricultural",
      pricePerAcre: "11,20,000",
      submittedOn: "09 Oct 2023",
      documentStatus: "Verified",
    },
    {
      id: "LL-3305",
      farmerName: "Harishbhai Vaghela",
      phone: "+91 98795 33221",
      district: "Amreli",
      village: "Dhari",
      sizeAcres: 6.8,
      landType: "Residential",
      pricePerAcre: "28,50,000",
      submittedOn: "08 Oct 2023",
      documentStatus: "Verified",
    },
    {
      id: "LL-3306",
      farmerName: "Arvindbhai Parmar",
      phone: "+91 96012 99887",
      district: "Kheda",
      village: "Nadiad",
      sizeAcres: 10.0,
      landType: "Agricultural",
      pricePerAcre: "14,00,000",
      submittedOn: "08 Oct 2023",
      documentStatus: "Pending",
    },
    {
      id: "LL-3307",
      farmerName: "Sanjaybhai Ahir",
      phone: "+91 99788 45612",
      district: "Surat",
      village: "Kamrej",
      sizeAcres: 3.5,
      landType: "Commercial",
      pricePerAcre: "60,00,000",
      submittedOn: "07 Oct 2023",
      documentStatus: "Verified",
    },
  ],
};
