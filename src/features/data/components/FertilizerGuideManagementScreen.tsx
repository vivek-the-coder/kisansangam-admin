"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";
import { StatusBadge } from "@/components/hub/HubPrimitives";

const ASSET = "/figma-assets/fertilizer-guide-management";

const ICON = {
  search: `${ASSET}/icon-06.svg`,
  download: `${ASSET}/icon-08.svg`,
  plus: `${ASSET}/icon-19.svg`,
  copy: `${ASSET}/icon-04.svg`,
  flaskConical: `${ASSET}/icon-17.svg`,
  database: `${ASSET}/icon-05.svg`,
  info: `${ASSET}/icon-11.svg`,
  clock: `${ASSET}/icon-20.svg`,
  chevronRight: `${ASSET}/icon-15.svg`,
  check: `${ASSET}/icon-16.svg`,
};

const REVIEWER_AVATAR = `${ASSET}/image-02.png`;

type FilterTab =
  | "All Rules"
  | "Crop-wise Guide"
  | "NPK Correction"
  | "Organic Fertilizer"
  | "Chemical Fertilizer"
  | "Needs Review";

type FertilizerRule = {
  crop: string;
  stage: string;
  nutrientIssue: string;
  fertilizer: string;
  dosage: string;
  timing: string;
  status: "Active" | "Needs Review";
  category: "NPK Correction" | "Organic Fertilizer";
  actionLabel: "Edit" | "Review";
  applicationMethod: string;
  safetyNote: string;
  relatedSoil: string[];
  reviewedBy: string;
  reviewedAgo: string;
};

const MOCK_RULES: FertilizerRule[] = [
  {
    crop: "Tomato",
    stage: "Before Sowing",
    nutrientIssue: "Low Phosphorus",
    fertilizer: "DAP",
    dosage: "50 kg/acre",
    timing: "Before sowing",
    status: "Active",
    category: "NPK Correction",
    actionLabel: "Edit",
    applicationMethod: "Broadcast evenly before tillage",
    safetyNote: "Avoid skin contact. Use gloves during application.",
    relatedSoil: ["Black Soil", "Loamy Soil"],
    reviewedBy: "Dr. Mehta",
    reviewedAgo: "3 days ago",
  },
  {
    crop: "Tomato",
    stage: "Flowering",
    nutrientIssue: "Low Potassium",
    fertilizer: "MOP",
    dosage: "25 kg/acre",
    timing: "Flowering",
    status: "Active",
    category: "NPK Correction",
    actionLabel: "Edit",
    applicationMethod: "Apply near root zone and irrigate lightly after application.",
    safetyNote: "Avoid contact with eyes. Wash hands after handling.",
    relatedSoil: ["Black Soil", "Loamy Soil"],
    reviewedBy: "Dr. Mehta",
    reviewedAgo: "5 days ago",
  },
  {
    crop: "Cotton",
    stage: "Early Growth",
    nutrientIssue: "Low Nitrogen",
    fertilizer: "Urea",
    dosage: "40 kg/acre",
    timing: "20 days after sowing",
    status: "Active",
    category: "NPK Correction",
    actionLabel: "Edit",
    applicationMethod: "Split apply in two doses with irrigation.",
    safetyNote: "Store away from moisture. Avoid inhaling dust.",
    relatedSoil: ["Black Soil"],
    reviewedBy: "Dr. Mehta",
    reviewedAgo: "6 days ago",
  },
  {
    crop: "Ground nut",
    stage: "Soil Prep",
    nutrientIssue: "Low Organic Matter",
    fertilizer: "—",
    dosage: "2 tons/acre",
    timing: "Before sowing",
    status: "Needs Review",
    category: "Organic Fertilizer",
    actionLabel: "Review",
    applicationMethod: "Mix thoroughly into topsoil before sowing.",
    safetyNote: "Use compost matured for at least 60 days.",
    relatedSoil: ["Sandy Loam"],
    reviewedBy: "Dr. Mehta",
    reviewedAgo: "1 day ago",
  },
  {
    crop: "Maize",
    stage: "Growth Stage",
    nutrientIssue: "Low Nitrogen",
    fertilizer: "Urea",
    dosage: "45 kg/acre",
    timing: "Split dose",
    status: "Active",
    category: "NPK Correction",
    actionLabel: "Edit",
    applicationMethod: "Apply in two split doses at 20 and 40 days.",
    safetyNote: "Avoid skin contact. Use gloves during application.",
    relatedSoil: ["Loamy Soil"],
    reviewedBy: "Dr. Mehta",
    reviewedAgo: "5 days ago",
  },
];

const FILTER_TABS: FilterTab[] = [
  "All Rules",
  "Crop-wise Guide",
  "NPK Correction",
  "Organic Fertilizer",
  "Chemical Fertilizer",
  "Needs Review",
];

function StatCard({
  label,
  value,
  iconSrc,
  accent,
}: {
  label: string;
  value: string;
  iconSrc: string;
  accent: string;
}) {
  return (
    <div className="flex flex-1 flex-col gap-3 rounded-xl border border-line bg-white p-5 shadow-card">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-medium text-ink-muted">{label}</p>
        <div
          className="flex size-[34px] items-center justify-center rounded-lg"
          style={{ backgroundColor: accent }}
        >
          <span className="relative block size-[18px]">
            <Image src={iconSrc} alt="" fill className="object-contain" />
          </span>
        </div>
      </div>
      <p className="text-[28px] font-bold text-ink">{value}</p>
    </div>
  );
}

export function FertilizerGuideManagementScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All Rules");
  const [selectedRule, setSelectedRule] = useState<FertilizerRule | null>(MOCK_RULES[0] ?? null);

  const filteredRules = useMemo(() => {
    let filtered = MOCK_RULES;

    if (activeFilter === "Needs Review") {
      filtered = filtered.filter((r) => r.status === "Needs Review");
    } else if (activeFilter === "NPK Correction") {
      filtered = filtered.filter((r) => r.category === "NPK Correction");
    } else if (activeFilter === "Organic Fertilizer") {
      filtered = filtered.filter((r) => r.category === "Organic Fertilizer");
    } else if (activeFilter === "Chemical Fertilizer") {
      filtered = filtered.filter((r) => r.fertilizer !== "—");
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      filtered = filtered.filter(
        (r) =>
          r.crop.toLowerCase().includes(q) ||
          r.fertilizer.toLowerCase().includes(q) ||
          r.nutrientIssue.toLowerCase().includes(q),
      );
    }

    return filtered;
  }, [searchQuery, activeFilter]);

  return (
    <div className="flex h-full w-full font-geist">
      {/* Main Content */}
      <div className="flex flex-1 flex-col gap-6 overflow-auto p-8" data-node-id="1:3914">
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-gray-50"
          >
            <span className="relative block size-4">
              <Image src={ICON.download} alt="" fill className="object-contain" />
            </span>
            Export
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter("Needs Review")}
            className="rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-gray-50"
          >
            Review Pending
          </button>
          <Link
            href="/data/fertilizer/add"
            className="flex items-center gap-2 rounded-lg border border-brand-primary bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-primary/90"
          >
            <span className="relative block size-4">
              <Image src={ICON.plus} alt="" fill className="object-contain" />
            </span>
            + Add Fertilizer Rule
          </Link>
        </div>

        {/* Search */}
        <div className="flex items-center gap-3 rounded-xl border border-line bg-[#f9fafb] px-4 py-3">
          <span className="relative block size-[18px]">
            <Image src={ICON.search} alt="" fill className="object-contain" />
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search crop, fertilizer, nutrient..."
            className="flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-[#9ca3af]"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-5">
          <StatCard
            label="Fertilizer Rules"
            value="142"
            iconSrc={ICON.flaskConical}
            accent="rgba(5,150,105,0.06)"
          />
          <StatCard
            label="Crop Schedules"
            value="68"
            iconSrc={ICON.database}
            accent="#10b981"
          />
          <StatCard
            label="Needs Review"
            value="9"
            iconSrc={ICON.info}
            accent="rgba(239,68,68,0.06)"
          />
          <StatCard
            label="Last Updated"
            value="5 days ago"
            iconSrc={ICON.clock}
            accent="rgba(148,163,184,0.1)"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`rounded-lg px-4 py-2 text-[13px] font-medium transition-colors ${
                activeFilter === tab
                  ? "bg-brand-primary text-white"
                  : "bg-transparent text-ink-muted hover:bg-gray-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#f9fafb]">
              <tr className="border-b border-line text-xs font-medium uppercase text-ink">
                <th className="px-6 py-3">Crop</th>
                <th className="px-4 py-3">Growth Stage</th>
                <th className="px-4 py-3">Nutrient Issue</th>
                <th className="px-4 py-3">Fertilizer</th>
                <th className="px-4 py-3">Dosage</th>
                <th className="px-4 py-3">Timing</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRules.map((rule, idx) => (
                <tr
                  key={`${rule.crop}-${rule.stage}-${idx}`}
                  className={`cursor-pointer border-b border-line/70 transition-colors hover:bg-gray-50 ${
                    selectedRule === rule ? "bg-green-50/30" : ""
                  }`}
                  onClick={() => setSelectedRule(rule)}
                >
                  <td className="px-6 py-4 font-semibold text-ink">{rule.crop}</td>
                  <td className="px-4 py-4 text-ink-muted">{rule.stage}</td>
                  <td className="px-4 py-4 text-ink-muted">{rule.nutrientIssue}</td>
                  <td className="px-4 py-4 text-ink-muted">{rule.fertilizer}</td>
                  <td className="px-4 py-4 text-ink-muted">{rule.dosage}</td>
                  <td className="px-4 py-4 text-ink-muted">{rule.timing}</td>
                  <td className="px-4 py-4">
                    <StatusBadge
                      label={rule.status}
                      tone={rule.status === "Active" ? "success" : "warn"}
                    />
                  </td>
                  <td className="px-4 py-4 text-center">
                    <Link
                      href="/data/fertilizer/edit"
                      onClick={(e) => e.stopPropagation()}
                      className={`font-semibold hover:underline ${
                        rule.actionLabel === "Review" ? "text-[#f59e0b]" : "text-brand-primary"
                      }`}
                    >
                      {rule.actionLabel}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Panel */}
      {selectedRule && (
        <div className="flex w-[320px] flex-col gap-6 overflow-auto border-l border-line bg-white p-6">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-bold text-ink">Rule Detail</h2>
            <p className="text-xs text-ink-muted">
              {selectedRule.crop} • {selectedRule.fertilizer}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-ink-muted">Crop</span>
              <span className="font-semibold text-ink">{selectedRule.crop}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Stage</span>
              <span className="font-semibold text-ink">{selectedRule.stage}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Soil Issue</span>
              <span className="font-semibold text-ink">{selectedRule.nutrientIssue}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Recommended Fertilizer</span>
              <span className="font-semibold text-ink">{selectedRule.fertilizer}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Dosage</span>
              <span className="font-semibold text-ink">{selectedRule.dosage}</span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <h3 className="text-xs font-semibold uppercase text-ink-muted">
              Application Method
            </h3>
            <p className="text-sm text-ink">{selectedRule.applicationMethod}</p>
          </div>

          <div className="flex items-start gap-2 rounded-lg bg-[#fff3e0] px-3 py-2.5">
            <span className="relative mt-0.5 block size-4 shrink-0">
              <Image src={ICON.info} alt="" fill className="object-contain" />
            </span>
            <p className="text-xs leading-[1.5] text-[#92400e]">{selectedRule.safetyNote}</p>
          </div>

          <div className="flex flex-col gap-1.5">
            <h3 className="text-xs font-semibold uppercase text-ink-muted">Related Soil</h3>
            <div className="flex flex-wrap gap-1.5">
              {selectedRule.relatedSoil.map((soil) => (
                <span
                  key={soil}
                  className="rounded-md bg-[#f9fafb] px-2.5 py-1 text-xs font-medium text-ink-muted"
                >
                  {soil}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2.5 border-t border-line pt-4">
            <span className="relative block size-8 shrink-0 overflow-hidden rounded-full">
              <Image src={REVIEWER_AVATAR} alt="" fill className="object-cover" sizes="32px" />
            </span>
            <p className="text-xs text-ink-muted">
              Last Reviewed By{" "}
              <span className="font-semibold text-ink">{selectedRule.reviewedBy}</span>
              {" — "}
              {selectedRule.reviewedAgo}
            </p>
          </div>

          <div className="flex flex-col gap-2 rounded-xl bg-[#f0fdf4] p-4">
            <p className="text-xs font-semibold uppercase text-brand-primary">
              Farmer App Preview
            </p>
            <p className="text-sm leading-[1.5] text-ink">
              Low Phosphorus detected. Apply DAP before sowing as recommended.
            </p>
            <Link
              href="/data/fertilizer/crop-guide"
              className="flex items-center gap-1 text-sm font-semibold text-brand-primary hover:underline"
            >
              View Guide
              <span className="relative block size-3">
                <Image src={ICON.chevronRight} alt="" fill className="object-contain" />
              </span>
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <Link
              href="/data/fertilizer/edit"
              className="rounded-lg bg-brand-primary px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-primary/90"
            >
              Edit Rule
            </Link>
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-lg border border-line px-4 py-2.5 text-center text-sm font-semibold text-ink hover:bg-gray-50"
            >
              <span className="relative block size-4">
                <Image src={ICON.check} alt="" fill className="object-contain" />
              </span>
              Approve
            </button>
            <div className="flex gap-2">
              <Link
                href="/data/fertilizer/duplicate"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-line px-3 py-2 text-center text-sm font-semibold text-ink hover:bg-gray-50"
              >
                <span className="relative block size-3.5">
                  <Image src={ICON.copy} alt="" fill className="object-contain" />
                </span>
                Duplicate
              </Link>
              <Link
                href="/data/fertilizer/disable"
                className="flex-1 rounded-lg border border-[#ef4444] px-3 py-2 text-center text-sm font-semibold text-[#ef4444] hover:bg-red-50"
              >
                Disable
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
