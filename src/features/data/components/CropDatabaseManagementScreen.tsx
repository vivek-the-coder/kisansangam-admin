"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";
import { StatusBadge } from "@/components/hub/HubPrimitives";

const ASSET = "/figma-assets/crop-database-management";

type FilterTab = "All Crops" | "Kharif" | "Rabi" | "Summer" | "High Profit" | "Needs Review";

type CropRecord = {
  name: string;
  scientificName: string;
  season: string;
  suitableSoil: string;
  water: string;
  avgYield: string;
  status: "Active" | "Needs Review";
  thumbSrc: string;
  heroSrc: string;
};

const MOCK_CROPS: CropRecord[] = [
  {
    name: "Tomato",
    scientificName: "Solanum lycopersicum",
    season: "Kharif / Rabi",
    suitableSoil: "Black Soil, Loamy",
    water: "Medium",
    avgYield: "220 quintal/acre",
    status: "Active",
    thumbSrc: `${ASSET}/image-01.png`,
    heroSrc: `${ASSET}/image-11.png`,
  },
  {
    name: "Cotton",
    scientificName: "Gossypium hirsutum",
    season: "Kharif",
    suitableSoil: "Black Soil",
    water: "Medium",
    avgYield: "18 quintal/acre",
    status: "Active",
    thumbSrc: `${ASSET}/image-05.png`,
    heroSrc: `${ASSET}/image-06.png`,
  },
  {
    name: "Groundnut",
    scientificName: "Arachis hypogaea",
    season: "Kharif",
    suitableSoil: "Sandy Loam",
    water: "Low",
    avgYield: "16 quintal/acre",
    status: "Active",
    thumbSrc: `${ASSET}/image-09.png`,
    heroSrc: `${ASSET}/image-04.png`,
  },
  {
    name: "Maize",
    scientificName: "Zea mays",
    season: "Kharif",
    suitableSoil: "Loamy Soil",
    water: "Medium",
    avgYield: "35 quintal/acre",
    status: "Needs Review",
    thumbSrc: `${ASSET}/image-02.png`,
    heroSrc: `${ASSET}/image-08.png`,
  },
  {
    name: "Wheat",
    scientificName: "Triticum aestivum",
    season: "Rabi",
    suitableSoil: "Loamy Soil",
    water: "Medium",
    avgYield: "22 quintal/acre",
    status: "Active",
    thumbSrc: `${ASSET}/image-03.png`,
    heroSrc: `${ASSET}/image-07.png`,
  },
];

function StatCard({
  label,
  value,
  icon,
  iconBg,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  iconBg: string;
}) {
  return (
    <div className="flex flex-1 flex-col gap-3 rounded-xl border border-line bg-white p-5 shadow-card">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-medium text-ink-muted">{label}</p>
        <div
          className="flex size-[34px] items-center justify-center rounded-lg"
          style={{ backgroundColor: iconBg }}
        >
          {icon}
        </div>
      </div>
      <p className="text-[28px] font-bold text-ink">{value}</p>
    </div>
  );
}

export function CropDatabaseManagementScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All Crops");
  const [selectedCrop, setSelectedCrop] = useState<CropRecord | null>(MOCK_CROPS[0]);

  const filteredCrops = useMemo(() => {
    let filtered = MOCK_CROPS;

    // Apply filter
    if (activeFilter === "Needs Review") {
      filtered = filtered.filter((c) => c.status === "Needs Review");
    } else if (activeFilter !== "All Crops") {
      filtered = filtered.filter((c) => c.season.includes(activeFilter));
    }

    // Apply search
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.season.toLowerCase().includes(q) ||
          c.suitableSoil.toLowerCase().includes(q),
      );
    }

    return filtered;
  }, [searchQuery, activeFilter]);

  const FILTER_TABS: FilterTab[] = [
    "All Crops",
    "Kharif",
    "Rabi",
    "Summer",
    "High Profit",
    "Needs Review",
  ];

  return (
    <div className="flex h-full w-full font-geist">
      {/* Main Content — title/actions live in AdminHeader + local toolbar to match Figma 1:3374 */}
      <div className="flex flex-1 flex-col gap-6 overflow-auto p-8" data-node-id="1:3374">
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
            Import CSV
          </button>
          <Link
            href="/data/crops/add"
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
            Add Crop
          </Link>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-line bg-[#f9fafb] px-4 py-3">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
            <circle cx="8" cy="8" r="6" stroke="#9ca3af" strokeWidth="1.5" />
            <path d="M12.5 12.5L16 16" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search crop name, season, soil type…"
            className="flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-[#9ca3af]"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-5">
          <StatCard
            label="Total Crops"
            value="86"
            icon={
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  d="M9 2L9 10M9 10L12 13M9 10L6 13"
                  stroke="#10b981"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            }
            iconBg="rgba(16,185,129,0.06)"
          />
          <StatCard
            label="Active Crops"
            value="78"
            icon={
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="7" stroke="#10b981" strokeWidth="1.5" />
                <path d="M6 9L8 11L12 7" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            }
            iconBg="rgba(16,185,129,0.06)"
          />
          <StatCard
            label="Needs Review"
            value="6"
            icon={
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  d="M9 2L15 16H3L9 2Z"
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path d="M9 7V10M9 12V12.5" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            }
            iconBg="rgba(245,158,11,0.06)"
          />
          <StatCard
            label="Last Updated"
            value="Today"
            icon={
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="7" stroke="#6b7280" strokeWidth="1.5" />
                <path d="M9 5V9L12 11" stroke="#6b7280" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            }
            iconBg="rgba(107,114,128,0.06)"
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
                <th className="px-6 py-3">Crop Name</th>
                <th className="px-4 py-3">Season</th>
                <th className="px-4 py-3">Suitable Soil</th>
                <th className="px-4 py-3">Water</th>
                <th className="px-4 py-3">Avg Yield</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredCrops.map((crop) => (
                <tr
                  key={crop.name}
                  className={`cursor-pointer border-b border-line/70 transition-colors hover:bg-gray-50 ${
                    selectedCrop?.name === crop.name ? "bg-green-50/30" : ""
                  }`}
                  onClick={() => setSelectedCrop(crop)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="relative block size-8 overflow-hidden rounded-md">
                        <Image
                          src={crop.thumbSrc}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="32px"
                        />
                      </span>
                      <span className="font-semibold text-ink">{crop.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-ink-muted">{crop.season}</td>
                  <td className="px-4 py-4 text-ink-muted">{crop.suitableSoil}</td>
                  <td className="px-4 py-4 text-ink-muted">{crop.water}</td>
                  <td className="px-4 py-4 text-ink-muted">{crop.avgYield}</td>
                  <td className="px-4 py-4">
                    <StatusBadge
                      label={crop.status}
                      tone={crop.status === "Active" ? "success" : "warn"}
                    />
                  </td>
                  <td className="px-4 py-4 text-center">
                    <Link
                      href={`/data/crops/edit/${crop.name.toLowerCase()}`}
                      className="font-semibold text-brand-primary hover:underline"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Panel */}
      {selectedCrop && (
        <div className="flex w-[320px] flex-col gap-6 border-l border-line bg-white p-6">
          <div className="relative aspect-video overflow-hidden rounded-xl">
            <Image
              src={selectedCrop.heroSrc}
              alt=""
              fill
              className="object-cover"
              sizes="320px"
            />
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-bold text-ink">{selectedCrop.name}</h2>
            <p className="text-sm text-ink-muted">{selectedCrop.scientificName}</p>
          </div>
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex justify-between">
              <span className="text-ink-muted">Season</span>
              <span className="font-semibold text-ink">{selectedCrop.season}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Soil Suitability</span>
              <span className="font-semibold text-ink">Black Soil, Loamy</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Water Requirement</span>
              <span className="font-semibold text-ink">{selectedCrop.water}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Expected Yield</span>
              <span className="font-semibold text-ink">{selectedCrop.avgYield}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Expected Profit Range</span>
              <span className="font-semibold text-ink">₹80K – ₹1.2L / acre</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Growth Duration</span>
              <span className="font-semibold text-ink">90 – 120 days</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Fertilizer Dependency</span>
              <span className="font-semibold text-ink">Medium</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Market Demand Score</span>
              <span className="font-semibold text-ink">High</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">AI Suitability Weight</span>
              <span className="font-semibold text-ink">0.85</span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Link
              href={`/data/crops/edit/${selectedCrop.name.toLowerCase()}`}
              className="rounded-lg bg-brand-primary px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-primary/90"
            >
              Edit Crop Details
            </Link>
            <button className="rounded-lg border border-[#ef4444] px-4 py-2.5 text-center text-sm font-semibold text-[#ef4444] hover:bg-red-50">
              Disable Crop
            </button>
          </div>
          <p className="text-xs text-ink-muted">
            Last modified by Admin on 24th Oct 2023
          </p>
        </div>
      )}
    </div>
  );
}
