"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { StatusBadge } from "@/components/hub/HubPrimitives";

type FilterTab = "Soil Types" | "NPK Rules" | "pH Rules" | "Moisture Rules" | "EC Rules" | "Needs Review";

type SoilRecord = {
  name: string;
  phRange: string;
  moisture: string;
  nStatus: string;
  pStatus: string;
  kStatus: string;
  suitableCrops: string;
  action: string;
};

const MOCK_SOILS: SoilRecord[] = [
  {
    name: "Black Soil",
    phRange: "6.5–7.5",
    moisture: "55–75%",
    nStatus: "Med–High",
    pStatus: "Medium",
    kStatus: "Med–High",
    suitableCrops: "Cotton, Tom...",
    action: "Edit",
  },
  {
    name: "Loamy Soil",
    phRange: "6.0–7.2",
    moisture: "50–70%",
    nStatus: "Medium",
    pStatus: "Med–High",
    kStatus: "Medium",
    suitableCrops: "Wheat, Toma...",
    action: "Edit",
  },
  {
    name: "Sandy Soil",
    phRange: "5.8–7.0",
    moisture: "35–55%",
    nStatus: "Low–Med",
    pStatus: "Medium",
    kStatus: "Low",
    suitableCrops: "Groundnut...",
    action: "Edit",
  },
  {
    name: "Red Soil",
    phRange: "5.5–6.8",
    moisture: "40–60%",
    nStatus: "Low",
    pStatus: "Low–Med",
    kStatus: "Medium",
    suitableCrops: "Cotton, Puls...",
    action: "Review",
  },
];

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col gap-3 rounded-xl border border-line bg-white p-5 shadow-card">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-medium text-ink-muted">{label}</p>
        <div className="flex size-[34px] items-center justify-center rounded-lg bg-[rgba(107,114,128,0.06)]">
          {icon}
        </div>
      </div>
      <p className="text-[28px] font-bold text-ink">{value}</p>
    </div>
  );
}

export function SoilDatabaseManagementScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterTab>("Soil Types");
  const [selectedSoil, setSelectedSoil] = useState<SoilRecord | null>(MOCK_SOILS[0]);

  const filteredSoils = useMemo(() => {
    let filtered = MOCK_SOILS;

    // Apply search
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      filtered = filtered.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.phRange.toLowerCase().includes(q) ||
          s.suitableCrops.toLowerCase().includes(q),
      );
    }

    return filtered;
  }, [searchQuery]);

  const FILTER_TABS: FilterTab[] = [
    "Soil Types",
    "NPK Rules",
    "pH Rules",
    "Moisture Rules",
    "EC Rules",
    "Needs Review",
  ];

  return (
    <div className="flex h-full w-full font-geist">
      {/* Main Content */}
      <div className="flex flex-1 flex-col gap-8 overflow-auto p-8" data-node-id="1:3636">
        {/* Header */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            className="rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-gray-50"
          >
            Export
          </button>
          <button
            type="button"
            className="rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-gray-50"
          >
            Edit Thresholds
          </button>
          <Link
            href="/data/soil/add"
            className="flex items-center gap-2 rounded-lg border border-brand-primary bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-primary/90"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path
                d="M8 3V13M3 8H13"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            Add Soil Type
          </Link>
        </div>

        {/* Search */}
        <div className="flex items-center gap-3 rounded-xl border border-line bg-[#f9fafb] px-4 py-3">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="8" cy="8" r="6" stroke="#9ca3af" strokeWidth="1.5" />
            <path d="M12.5 12.5L16 16" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search soil type, pH range, nutrient rule..."
            className="flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-[#9ca3af]"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-5">
          <StatCard
            label="Soil Types"
            value="12"
            icon={
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <rect x="2" y="4" width="14" height="2.5" stroke="#6b7280" strokeWidth="1.5" />
                <rect x="2" y="8" width="14" height="2.5" stroke="#6b7280" strokeWidth="1.5" />
                <rect x="2" y="12" width="14" height="2.5" stroke="#6b7280" strokeWidth="1.5" />
              </svg>
            }
          />
          <StatCard
            label="NPK Rules"
            value="36"
            icon={
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <rect x="2" y="2" width="14" height="14" rx="2" stroke="#6b7280" strokeWidth="1.5" />
                <path d="M6 8H12M6 11H10" stroke="#6b7280" strokeWidth="1.5" />
              </svg>
            }
          />
          <StatCard
            label="Health Score Rules"
            value="24"
            icon={
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="7" stroke="#6b7280" strokeWidth="1.5" />
                <path d="M9 5V9L12 11" stroke="#6b7280" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            }
          />
          <StatCard
            label="Last Updated"
            value="Yesterday"
            icon={
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="7" stroke="#6b7280" strokeWidth="1.5" />
                <path d="M9 5V9L12 11" stroke="#6b7280" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            }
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
                <th className="px-6 py-3">Soil Type</th>
                <th className="px-4 py-3">pH Range</th>
                <th className="px-4 py-3">Moisture</th>
                <th className="px-4 py-3">N Status</th>
                <th className="px-4 py-3">P Status</th>
                <th className="px-4 py-3">K Status</th>
                <th className="px-4 py-3">Suitable Crops</th>
                <th className="px-4 py-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredSoils.map((soil) => (
                <tr
                  key={soil.name}
                  className="border-b border-line/70 transition-colors hover:bg-gray-50"
                  onClick={() => setSelectedSoil(soil)}
                >
                  <td className="px-6 py-4 font-semibold text-ink">{soil.name}</td>
                  <td className="px-4 py-4 text-ink-muted">{soil.phRange}</td>
                  <td className="px-4 py-4 text-ink-muted">{soil.moisture}</td>
                  <td className="px-4 py-4 text-ink-muted">{soil.nStatus}</td>
                  <td className="px-4 py-4 text-ink-muted">{soil.pStatus}</td>
                  <td className="px-4 py-4 text-ink-muted">{soil.kStatus}</td>
                  <td className="px-4 py-4 text-ink-muted">{soil.suitableCrops}</td>
                  <td className="px-4 py-4 text-center">
                    <Link
                      href={`/data/soil/edit-rule`}
                      className="font-semibold text-brand-primary hover:underline"
                    >
                      {soil.action}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Panel */}
      {selectedSoil && (
        <div className="flex w-[320px] flex-col gap-6 border-l border-line bg-white p-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-bold text-ink">{selectedSoil.name}</h2>
            <StatusBadge label="Active Status" tone="success" />
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <h3 className="mb-2 text-sm font-semibold uppercase text-ink-muted">
                Properties & Mapping
              </h3>
              <div className="flex flex-col gap-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-ink-muted">Ideal pH</span>
                  <span className="font-semibold text-ink">{selectedSoil.phRange}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">Moisture</span>
                  <span className="font-semibold text-ink">{selectedSoil.moisture}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">EC Normal Range</span>
                  <span className="font-semibold text-ink">0.2–1.2 dS/m</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">Organic Matter</span>
                  <span className="font-semibold text-ink">2.5%+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">Suitable Crops</span>
                  <span className="font-semibold text-ink">Cotton, Tomato, Groundnut</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">Common Deficiencies</span>
                  <span className="font-semibold text-ink">Zinc, Iron</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-semibold uppercase text-ink-muted">
                Nutrient Thresholds (KG/HA)
              </h3>
              <div className="flex flex-col gap-3">
                <div>
                  <p className="text-sm font-semibold text-ink">NITROGEN (N)</p>
                  <div className="mt-1.5 flex flex-col gap-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Low</span>
                      <span className="text-[#ef4444]">&lt;140</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Medium</span>
                      <span className="text-[#f59e0b]">140–280</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-muted">High</span>
                      <span className="text-brand-primary">&gt;280</span>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">PHOSPHORUS (P)</p>
                  <div className="mt-1.5 flex flex-col gap-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Low</span>
                      <span className="text-[#ef4444]">&lt;12</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Medium</span>
                      <span className="text-[#f59e0b]">12–25</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-muted">High</span>
                      <span className="text-brand-primary">&gt;25</span>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">POTASSIUM (K)</p>
                  <div className="mt-1.5 flex flex-col gap-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Low</span>
                      <span className="text-[#ef4444]">&lt;110</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Medium</span>
                      <span className="text-[#f59e0b]">110–290</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-muted">High</span>
                      <span className="text-brand-primary">&gt;280</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-semibold uppercase text-ink-muted">
                Management Rules
              </h3>
              <p className="text-xs leading-[1.6] text-ink-muted">
                Recommendation Rule: Apply organic mulch to retain moisture. Add decomposed
                organic matter annually to maintain carbon levels.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button className="rounded-lg bg-brand-primary px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-primary/90">
              Edit Soil Rule
            </button>
            <Link
              href="/data/soil/add-crop-mapping"
              className="rounded-lg border border-line px-4 py-2.5 text-center text-sm font-semibold text-ink hover:bg-gray-50"
            >
              Add Crop Mapping
            </Link>
            <div className="flex gap-2">
              <Link
                href="/data/soil/review-changes"
                className="flex-1 rounded-lg border border-line px-3 py-2 text-center text-sm font-semibold text-ink hover:bg-gray-50"
              >
                Review
              </Link>
              <button className="flex-1 rounded-lg border border-line px-3 py-2 text-center text-sm font-semibold text-ink hover:bg-gray-50">
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
