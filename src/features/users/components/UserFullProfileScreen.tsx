"use client";

import Image from "next/image";
import Link from "next/link";
import { StatusBadge } from "@/components/hub/HubPrimitives";
import { WorkflowBackBar } from "@/components/workflow/WorkflowPrimitives";

const ASSET = "/figma-assets/user-full-profile";

const ICON = {
  phone: `${ASSET}/phone.svg`,
  mail: `${ASSET}/mail.svg`,
  mapPin: `${ASSET}/map-pin.svg`,
  userX: `${ASSET}/user-x.svg`,
  edit3: `${ASSET}/edit-3.svg`,
  user: `${ASSET}/user.svg`,
  creditCard: `${ASSET}/credit-card.svg`,
  shieldCheck: `${ASSET}/shield-check.svg`,
  check: `${ASSET}/check.svg`,
  clock: `${ASSET}/clock.svg`,
  sprout: `${ASSET}/sprout.svg`,
  mapPinMarker: `${ASSET}/map-pin-marker.svg`,
  folder: `${ASSET}/folder.svg`,
  file: `${ASSET}/file.svg`,
  externalLink: `${ASSET}/external-link.svg`,
  activity: `${ASSET}/activity.svg`,
};

type InfoField = { label: string; value: string };

type VerificationItem = {
  label: string;
  submittedOn: string;
  status: "Verified" | "Pending";
};

type LinkedReport = {
  title: string;
  meta: string;
};

type ActivityItem = {
  title: string;
  time: string;
};

export type UserFullProfileData = {
  name: string;
  roleTag: string;
  statusTag: string;
  phone: string;
  email: string;
  district: string;
  registeredOn: string;
  photoSrc: string;
  personalInfo: InfoField[];
  farmSummary: InfoField[];
  farmMapSrc: string;
  farmLocationLabel: string;
  subscription: {
    plan: string;
    planStatus: string;
    billingAmount: string;
    startDate: string;
    renewalDate: string;
    paymentMethod: string;
    autoRenewal: boolean;
  };
  verification: VerificationItem[];
  linkedReports: LinkedReport[];
  recentActivity: ActivityItem[];
};

function SectionCard({
  title,
  iconSrc,
  action,
  children,
}: {
  title: string;
  iconSrc: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col rounded-2xl border border-line bg-white p-6 shadow-card">
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-line pb-4">
        <h2 className="text-base font-bold text-ink">{title}</h2>
        <div className="flex items-center gap-3">
          {action}
          <span className="relative block size-[18px] shrink-0 text-brand-primary">
            <Image src={iconSrc} alt="" fill className="object-contain" />
          </span>
        </div>
      </div>
      {children}
    </section>
  );
}

function InfoGrid({ fields }: { fields: InfoField[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-5">
      {fields.map((field) => (
        <div key={field.label} className="flex flex-col gap-1">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
            {field.label}
          </p>
          <p className="text-sm font-semibold text-ink">{field.value}</p>
        </div>
      ))}
    </div>
  );
}

export function UserFullProfileScreen({ data }: { data: UserFullProfileData }) {
  return (
    <div className="flex min-h-full w-full flex-col gap-6 p-8 font-geist" data-node-id="6:1659">
      <WorkflowBackBar parentHref="/users" parentLabel="Users" />

      {/* Profile header card */}
      <section className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-line bg-white p-6 shadow-card">
        <div className="flex items-center gap-5">
          <span className="relative block size-20 shrink-0 overflow-hidden rounded-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={data.photoSrc} alt={data.name} className="size-20 rounded-full object-cover" />
          </span>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-ink">{data.name}</h1>
              <StatusBadge label={data.roleTag} tone="success" />
              <StatusBadge label={data.statusTag} tone="success" />
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-ink-muted">
              <span className="flex items-center gap-1.5">
                <span className="relative block size-3.5">
                  <Image src={ICON.phone} alt="" fill className="object-contain" />
                </span>
                {data.phone}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="relative block size-3.5">
                  <Image src={ICON.mail} alt="" fill className="object-contain" />
                </span>
                {data.email}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="relative block size-3.5">
                  <Image src={ICON.mapPin} alt="" fill className="object-contain" />
                </span>
                {data.district}
              </span>
            </div>
            <p className="text-xs text-ink-muted">
              Registered on <span className="font-semibold text-ink">{data.registeredOn}</span>
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/users/block-confirmation"
            className="flex items-center gap-2 rounded-lg border border-status-danger px-4 py-2.5 text-sm font-semibold text-status-danger hover:bg-status-dangerBg"
          >
            <span className="relative block size-4">
              <Image src={ICON.userX} alt="" fill className="object-contain" />
            </span>
            Block User
          </Link>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-primary/90"
          >
            <span className="relative block size-4">
              <Image src={ICON.edit3} alt="" fill className="object-contain" />
            </span>
            Edit Profile
          </button>
        </div>
      </section>

      {/* Two-column details grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Left column */}
        <div className="flex flex-col gap-6">
          <SectionCard title="Personal Information" iconSrc={ICON.user}>
            <InfoGrid fields={data.personalInfo} />
          </SectionCard>

          <SectionCard title="Subscription Details" iconSrc={ICON.creditCard}>
            <div className="mb-5 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#f4f6f4] p-4">
                <p className="text-[11px] font-semibold uppercase text-ink-muted">Current Plan</p>
                <div className="mt-2 flex items-center gap-2">
                  <p className="text-xl font-bold text-ink">{data.subscription.plan}</p>
                  <StatusBadge label={data.subscription.planStatus} tone="success" />
                </div>
              </div>
              <div className="rounded-xl bg-[#f4f6f4] p-4">
                <p className="text-[11px] font-semibold uppercase text-ink-muted">Billing Amount</p>
                <p className="mt-2 text-xl font-bold text-ink">{data.subscription.billingAmount}</p>
              </div>
            </div>
            <InfoGrid
              fields={[
                { label: "Start Date", value: data.subscription.startDate },
                { label: "Renewal Date", value: data.subscription.renewalDate },
              ]}
            />
            <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5">
              <div className="flex flex-col gap-1">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                  Payment Method
                </p>
                <p className="text-sm font-semibold text-ink">{data.subscription.paymentMethod}</p>
              </div>
              <div className="flex flex-col gap-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                  Auto-Renewal
                </p>
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${
                      data.subscription.autoRenewal ? "bg-brand-accent justify-end" : "bg-line justify-start"
                    }`}
                  >
                    <span className="size-4 rounded-full bg-white shadow" />
                  </span>
                  <span className="text-sm font-semibold text-ink">
                    {data.subscription.autoRenewal ? "On" : "Off"}
                  </span>
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard
            title="Verification Status"
            iconSrc={ICON.shieldCheck}
            action={
              <Link
                href="/users/pending-documents"
                className="text-xs font-semibold text-brand-primary hover:underline"
              >
                Verify Documents
              </Link>
            }
          >
            <div className="flex flex-col gap-1">
              {data.verification.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-3 rounded-lg px-2 py-3.5"
                >
                  <div className="flex flex-col gap-0.5">
                    <p className="text-sm font-semibold text-ink">{item.label}</p>
                    <p className="text-xs text-ink-muted">Submitted on {item.submittedOn}</p>
                  </div>
                  <span
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                      item.status === "Verified"
                        ? "bg-[#e8f5e9] text-brand-accent"
                        : "bg-status-warnBg text-status-warn"
                    }`}
                  >
                    <span className="relative block size-3.5">
                      <Image
                        src={item.status === "Verified" ? ICON.check : ICON.clock}
                        alt=""
                        fill
                        className="object-contain"
                      />
                    </span>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-6">
          <SectionCard title="Farm Profile Summary" iconSrc={ICON.sprout}>
            <InfoGrid fields={data.farmSummary} />
            <div className="relative mt-5 h-40 w-full overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.farmMapSrc} alt="Farm plot" className="size-full object-cover" />
              <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-md bg-black/60 px-3 py-1.5 text-xs font-medium text-white">
                <span className="relative block size-3">
                  <Image src={ICON.mapPinMarker} alt="" fill className="object-contain" />
                </span>
                {data.farmLocationLabel}
              </span>
            </div>
          </SectionCard>

          <SectionCard title="Linked Reports" iconSrc={ICON.folder}>
            <div className="flex flex-col gap-1">
              {data.linkedReports.map((report) => (
                <button
                  key={report.title}
                  type="button"
                  className="flex items-center justify-between gap-3 rounded-lg px-2 py-3.5 text-left hover:bg-[#f4f6f4]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#f4f6f4]">
                      <span className="relative block size-[18px]">
                        <Image src={ICON.file} alt="" fill className="object-contain" />
                      </span>
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <p className="text-sm font-semibold text-ink">{report.title}</p>
                      <p className="text-xs text-ink-muted">{report.meta}</p>
                    </div>
                  </div>
                  <span className="relative block size-4 shrink-0 text-ink-muted">
                    <Image src={ICON.externalLink} alt="" fill className="object-contain" />
                  </span>
                </button>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Recent Activity" iconSrc={ICON.activity}>
            <ol className="flex flex-col">
              {data.recentActivity.map((item, index) => (
                <li key={item.title} className="relative flex gap-4 pb-7 last:pb-0">
                  {index !== data.recentActivity.length - 1 ? (
                    <span className="absolute left-[3px] top-3 h-full w-px bg-line" />
                  ) : null}
                  <span className="relative z-10 mt-1.5 size-2 shrink-0 rounded-full bg-brand-accent" />
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium text-ink">{item.title}</p>
                    <p className="text-xs text-ink-muted">{item.time}</p>
                  </div>
                </li>
              ))}
            </ol>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

export const defaultUserFullProfileData: UserFullProfileData = {
  name: "Vivek Patel",
  roleTag: "FARMER",
  statusTag: "ACTIVE",
  phone: "+91 98765 43210",
  email: "vivek.patel@email.com",
  district: "Anand, Gujarat",
  registeredOn: "Jan 15, 2023",
  photoSrc: `${ASSET}/profile-photo.png`,
  personalInfo: [
    { label: "Full Name", value: "Vivek Patel" },
    { label: "Aadhaar Number", value: "•••• •••• 4521" },
    { label: "Date of Birth", value: "May 12, 1983" },
    { label: "Gender", value: "Male" },
    { label: "Phone Number", value: "+91 98765 43210" },
    { label: "Email Address", value: "vivek.patel@email.com" },
    { label: "Address", value: "Village Vasad, Borsad Road" },
    { label: "District", value: "Anand" },
    { label: "State", value: "Gujarat" },
    { label: "PIN Code", value: "388306" },
  ],
  farmSummary: [
    { label: "Land Size", value: "2.5 Acres" },
    { label: "Soil Type", value: "Black Soil (Regur)" },
    { label: "Crop Plan", value: "Tomato (Solanum lycopersicum)" },
    { label: "Irrigation Type", value: "Drip Irrigation" },
  ],
  farmMapSrc: `${ASSET}/farm-map.png`,
  farmLocationLabel: "Farm Location: Anand, GJ",
  subscription: {
    plan: "Premium",
    planStatus: "ACTIVE",
    billingAmount: "₹999 / Year",
    startDate: "Jan 15, 2025",
    renewalDate: "Jan 14, 2026",
    paymentMethod: "UPI (Google Pay)",
    autoRenewal: true,
  },
  verification: [
    { label: "Aadhaar Card", submittedOn: "Jan 15, 2023", status: "Verified" },
    { label: "Land Ownership", submittedOn: "Jan 18, 2023", status: "Verified" },
    { label: "Bank Passbook", submittedOn: "Oct 10, 2025", status: "Pending" },
    { label: "Selfie Verification", submittedOn: "Jan 15, 2023", status: "Verified" },
  ],
  linkedReports: [
    { title: "Soil Report - Jan 2026", meta: "Generated on Jan 08, 2026" },
    { title: "Profit Projection Report", meta: "Generated on Dec 14, 2025" },
    { title: "AI Recommendation History", meta: "Updated 2 days ago" },
    { title: "Fertilizer Usage Report", meta: "Generated on Nov 02, 2025" },
  ],
  recentActivity: [
    { title: "Soil test requested for Tomato parcel", time: "2 days ago" },
    { title: "Premium subscription renewed", time: "1 week ago" },
    { title: "Land leasing listing updated", time: "2 weeks ago" },
    { title: "Bank Passbook statement uploaded", time: "3 weeks ago" },
    { title: "Farmer profile details updated by Field Representative", time: "1 month ago" },
  ],
};
