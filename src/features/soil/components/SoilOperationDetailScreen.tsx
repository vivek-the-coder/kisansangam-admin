"use client";

import Image from "next/image";
import Link from "next/link";
import { WorkflowBackBar } from "@/components/workflow/WorkflowPrimitives";
import { StatusBadge } from "@/components/hub/HubPrimitives";

const ASSET = "/figma-assets/soil-testing-operations-detail";
const SHELL = "/figma-assets/admin-overview-dashboard";

export type SoilOperationDetailData = {
  bookingId: string;
  status: string;
  farmer: { name: string; phone: string; village: string; district: string };
  farm: { plot: string; acres: string; soilType: string };
  assignee: { name: string; role: string; phone: string };
  schedule: { requested: string; assigned: string; visit: string; window: string };
  readings: Array<{ label: string; value: string; note?: string }>;
  timeline: Array<{ title: string; date: string; done: boolean }>;
};

export const defaultSoilOperationDetailData: SoilOperationDetailData = {
  bookingId: "ST-2041",
  status: "Assigned",
  farmer: {
    name: "Ramesh Patel",
    phone: "+91 98250 12345",
    village: "Mehsana",
    district: "Mehsana",
  },
  farm: {
    plot: "Survey 112",
    acres: "2.1 acres",
    soilType: "Black Soil",
  },
  assignee: {
    name: "Priya Shah",
    role: "Field Executive",
    phone: "+91 98765 43210",
  },
  schedule: {
    requested: "24 Jul 2026",
    assigned: "25 Jul 2026",
    visit: "26 Jul 2026 · 10:00",
    window: "Morning slot",
  },
  readings: [
    { label: "pH", value: "Pending", note: "Collect on visit" },
    { label: "N Status", value: "Pending" },
    { label: "P Status", value: "Pending" },
    { label: "K Status", value: "Pending" },
    { label: "Moisture", value: "Pending" },
    { label: "EC", value: "Pending" },
  ],
  timeline: [
    { title: "Request received", date: "24 Jul 2026", done: true },
    { title: "Employee assigned", date: "25 Jul 2026", done: true },
    { title: "Field visit scheduled", date: "26 Jul 2026 · 10:00", done: false },
    { title: "Sample collection", date: "Pending", done: false },
    { title: "Lab report", date: "Not started", done: false },
    { title: "Report pushed to farmer", date: "Not started", done: false },
  ],
};

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6b7280]">{label}</p>
      <p className="text-sm font-semibold text-[#1f2937]">{value}</p>
    </div>
  );
}

export function SoilOperationDetailScreen({
  data = defaultSoilOperationDetailData,
}: {
  data?: SoilOperationDetailData;
}) {
  return (
    <div
      className="flex w-full flex-col gap-6 p-8 font-geist"
      data-node-id="9:4"
      data-name="soil-testing-operations-detail"
    >
      <WorkflowBackBar parentHref="/soil" parentLabel="Soil Testing" />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-[28px] font-bold text-[#1f2937]">Booking {data.bookingId}</h1>
            <StatusBadge label={data.status} tone="info" />
          </div>
          <p className="text-sm text-[#4b5563]">
            Soil testing operations detail — assignee, visit schedule and report status
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/soil/reassign-visit"
            className="rounded-lg border border-[#e5e7eb] bg-white px-4 py-2.5 text-sm font-semibold text-[#1f2937]"
          >
            Reassign Visit
          </Link>
          <Link
            href="/soil/push-report"
            className="rounded-lg bg-[#1b5e20] px-4 py-2.5 text-sm font-semibold text-white"
          >
            Push Report
          </Link>
          <Link
            href="/soil/cancel-request"
            className="rounded-lg border border-[#fecaca] bg-white px-4 py-2.5 text-sm font-semibold text-[#b91c1c]"
          >
            Cancel Request
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <section className="rounded-xl border border-[#e5e7eb] bg-white p-5 shadow-[0_4px_6px_rgba(0,0,0,0.03)]">
          <div className="mb-4 flex items-center gap-2">
            <span className="relative block size-5">
              <Image src={`${ASSET}/user.svg`} alt="" fill className="object-contain" />
            </span>
            <h2 className="text-base font-bold text-[#1f2937]">Farmer &amp; farm</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Farmer" value={data.farmer.name} />
            <Field label="Phone" value={data.farmer.phone} />
            <Field label="Village" value={data.farmer.village} />
            <Field label="District" value={data.farmer.district} />
            <Field label="Plot" value={data.farm.plot} />
            <Field label="Area" value={data.farm.acres} />
            <Field label="Soil type" value={data.farm.soilType} />
          </div>
        </section>

        <section className="rounded-xl border border-[#e5e7eb] bg-white p-5 shadow-[0_4px_6px_rgba(0,0,0,0.03)]">
          <div className="mb-4 flex items-center gap-2">
            <span className="relative block size-5">
              <Image src={`${ASSET}/user-round-pen.svg`} alt="" fill className="object-contain" />
            </span>
            <h2 className="text-base font-bold text-[#1f2937]">Assigned employee</h2>
          </div>
          <div className="grid grid-cols-1 gap-4">
            <Field label="Name" value={data.assignee.name} />
            <Field label="Role" value={data.assignee.role} />
            <Field label="Phone" value={data.assignee.phone} />
            <Link
              href="/soil/reassign-visit"
              className="mt-2 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#059669]"
            >
              Reassign
              <span className="relative block size-4">
                <Image src={`${ASSET}/arrow-right.svg`} alt="" fill className="object-contain" />
              </span>
            </Link>
          </div>
        </section>

        <section className="rounded-xl border border-[#e5e7eb] bg-white p-5 shadow-[0_4px_6px_rgba(0,0,0,0.03)]">
          <div className="mb-4 flex items-center gap-2">
            <span className="relative block size-5">
              <Image src={`${ASSET}/route.svg`} alt="" fill className="object-contain" />
            </span>
            <h2 className="text-base font-bold text-[#1f2937]">Visit schedule</h2>
          </div>
          <div className="grid grid-cols-1 gap-4">
            <Field label="Requested" value={data.schedule.requested} />
            <Field label="Assigned" value={data.schedule.assigned} />
            <Field label="Scheduled visit" value={data.schedule.visit} />
            <Field label="Window" value={data.schedule.window} />
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="rounded-xl border border-[#e5e7eb] bg-white p-5 shadow-[0_4px_6px_rgba(0,0,0,0.03)]">
          <div className="mb-4 flex items-center gap-2">
            <span className="relative block size-5">
              <Image src={`${ASSET}/activity-square.svg`} alt="" fill className="object-contain" />
            </span>
            <h2 className="text-base font-bold text-[#1f2937]">Soil readings / report</h2>
          </div>
          <div className="overflow-hidden rounded-lg border border-[#e5e7eb]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#f9fafb] text-[11px] uppercase text-[#6b7280]">
                <tr>
                  <th className="px-4 py-2 font-semibold">Parameter</th>
                  <th className="px-4 py-2 font-semibold">Value</th>
                  <th className="px-4 py-2 font-semibold">Note</th>
                </tr>
              </thead>
              <tbody>
                {data.readings.map((row) => (
                  <tr key={row.label} className="border-t border-[#e5e7eb]">
                    <td className="px-4 py-3 font-semibold text-[#1f2937]">{row.label}</td>
                    <td className="px-4 py-3 text-[#4b5563]">{row.value}</td>
                    <td className="px-4 py-3 text-[#9ca3af]">{row.note ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl border border-[#e5e7eb] bg-white p-5 shadow-[0_4px_6px_rgba(0,0,0,0.03)]">
          <div className="mb-4 flex items-center gap-2">
            <span className="relative block size-5">
              <Image src={`${ASSET}/sparkles.svg`} alt="" fill className="object-contain" />
            </span>
            <h2 className="text-base font-bold text-[#1f2937]">Task timeline</h2>
          </div>
          <ol className="flex flex-col gap-3">
            {data.timeline.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <span
                  className={`mt-1 size-2.5 shrink-0 rounded-full ${
                    item.done ? "bg-[#059669]" : "bg-[#d1d5db]"
                  }`}
                />
                <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-[#1f2937]">{item.title}</p>
                  <p className="shrink-0 text-xs text-[#6b7280]">{item.date}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-5 flex flex-wrap gap-2 border-t border-[#e5e7eb] pt-4">
            <Link
              href="/soil/tasks/demo"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#059669]"
            >
              View Task Detail
              <span className="relative block size-4">
                <Image src={`${SHELL}/chevron-right.svg`} alt="" fill className="object-contain" />
              </span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
