"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { mockUserService } from "@/lib/services/mock-mutations";

const ASSET = "/figma-assets/block-user-confirmation";

const ICON = {
  arrowLeft: `${ASSET}/arrow-left.svg`,
  chevronRight: `${ASSET}/chevron-right.svg`,
  alertTriangle: `${ASSET}/alert-triangle.svg`,
  chevronDown: `${ASSET}/chevron-down.svg`,
  calendar: `${ASSET}/calendar.svg`,
  check: `${ASSET}/check.svg`,
  lock: `${ASSET}/lock.svg`,
  alertCircle: `${ASSET}/alert-circle.svg`,
  radioSelected: `${ASSET}/radio-selected.svg`,
  radioUnselected: `${ASSET}/radio-unselected.svg`,
};

const BLOCK_REASONS = [
  "Fraudulent Activity",
  "Repeated Policy Violations",
  "Suspicious Payment Behaviour",
  "Farmer Requested Deactivation",
  "Other",
];

type BlockDuration = "Temporary" | "Permanent";

export type BlockUserConfirmationData = {
  userId: string;
  name: string;
  role: string;
  membership: string;
  status: string;
  district: string;
  phone: string;
  memberSince: string;
  avatarSrc: string;
  subscriptionLabel: string;
  pendingSoilRequests: number;
  activeLandListings: number;
};

export function BlockUserConfirmationScreen({ data }: { data: BlockUserConfirmationData }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [reason, setReason] = useState(BLOCK_REASONS[0]!);
  const [duration, setDuration] = useState<BlockDuration>("Temporary");
  const [endDate, setEndDate] = useState("2024-04-15");
  const [notes, setNotes] = useState("");
  const [sendSms, setSendSms] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const formattedEndDate = new Date(endDate).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  function handleConfirm() {
    setError(null);
    startTransition(async () => {
      try {
        await mockUserService.blockUser(data.userId);
        router.push("/users");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to block this user.");
      }
    });
  }

  return (
    <div className="flex w-full flex-col gap-6 p-8 font-geist" data-node-id="6:2144">
      {/* Breadcrumb */}
      <div className="flex items-center gap-3">
        <Link
          href="/users/profile/demo"
          className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-white"
        >
          <span className="relative block size-4">
            <Image src={ICON.arrowLeft} alt="" fill className="object-contain" />
          </span>
        </Link>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5 text-sm text-ink-muted">
            <Link href="/users" className="hover:text-brand-primary hover:underline">
              Users
            </Link>
            <span className="relative block size-2.5">
              <Image src={ICON.chevronRight} alt="" fill className="object-contain" />
            </span>
            <Link href="/users/profile/demo" className="hover:text-brand-primary hover:underline">
              {data.name}
            </Link>
            <span className="relative block size-2.5">
              <Image src={ICON.chevronRight} alt="" fill className="object-contain" />
            </span>
            <span className="font-semibold text-status-danger">Block User</span>
          </div>
          <h1 className="text-lg font-bold text-ink">Manage Suspension</h1>
        </div>
      </div>

      {/* Warning banner */}
      <div className="flex items-start gap-4 rounded-xl border border-[#f5c6cb] bg-[#fdecea] p-4">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#f8d7da]">
          <span className="relative block size-5">
            <Image src={ICON.alertTriangle} alt="" fill className="object-contain" />
          </span>
        </span>
        <div>
          <p className="text-sm font-bold text-status-danger">You are about to block this user</p>
          <p className="mt-1 text-sm text-status-danger/90">
            Blocked users will lose immediate access to all platform features, including soil reports,
            ongoing leasing transactions, and AI-driven market intelligence.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.6fr_1fr]">
        {/* Left column */}
        <div className="flex flex-col gap-6">
          <section className="flex flex-col gap-5 rounded-2xl border border-line bg-white p-6 shadow-card">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-ink">User Profile Summary</h2>
              <span className="rounded-full bg-[#e8f5e9] px-3 py-1 text-xs font-semibold text-brand-accent">
                {data.status}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="relative block size-16 shrink-0 overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={data.avatarSrc} alt={data.name} className="size-16 object-cover" />
              </span>
              <div className="flex flex-col gap-1">
                <p className="text-lg font-bold text-ink">{data.name}</p>
                <p className="flex items-center gap-2 text-sm text-ink-muted">
                  Role: {data.role}
                  <span className="size-1 rounded-full bg-ink-muted" />
                  {data.membership}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 border-t border-line pt-5">
              <div className="flex flex-col gap-1">
                <p className="text-[11px] font-semibold uppercase text-ink-muted">District</p>
                <p className="text-sm font-semibold text-ink">{data.district}</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[11px] font-semibold uppercase text-ink-muted">Phone Number</p>
                <p className="text-sm font-semibold text-ink">{data.phone}</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[11px] font-semibold uppercase text-ink-muted">Member Since</p>
                <p className="text-sm font-semibold text-ink">{data.memberSince}</p>
              </div>
            </div>
          </section>

          <section className="flex flex-col gap-5 rounded-2xl border border-line bg-white p-6 shadow-card">
            <h2 className="text-base font-bold text-ink">Suspension Parameters</h2>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-ink">
                Reason for Blocking <span className="text-status-danger">*</span>
              </span>
              <div className="relative">
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-brand-primary"
                >
                  {BLOCK_REASONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 block size-4 -translate-y-1/2">
                  <Image src={ICON.chevronDown} alt="" fill className="object-contain" />
                </span>
              </div>
            </label>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-ink">Block Duration</span>
              <div className="flex items-center gap-6">
                {(["Temporary", "Permanent"] as BlockDuration[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setDuration(option)}
                    className="flex items-center gap-2 text-sm font-medium text-ink"
                  >
                    <span className="relative block size-4">
                      <Image
                        src={duration === option ? ICON.radioSelected : ICON.radioUnselected}
                        alt=""
                        fill
                        className="object-contain"
                      />
                    </span>
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {duration === "Temporary" ? (
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-ink">Suspension End Date</span>
                <div className="relative">
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full rounded-lg border border-line bg-white px-3 py-2.5 pr-10 text-sm text-ink outline-none focus:border-brand-primary"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 block size-4 -translate-y-1/2">
                    <Image src={ICON.calendar} alt="" fill className="object-contain" />
                  </span>
                </div>
              </label>
            ) : null}

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-ink">Internal Admin Notes (Optional)</span>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Add notes about why this user is being blocked..."
                className="w-full resize-none rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none placeholder:text-ink-muted focus:border-brand-primary"
              />
            </label>

            <label className="flex items-start gap-3">
              <span className="relative mt-0.5 block size-[18px] shrink-0">
                <input
                  type="checkbox"
                  checked={sendSms}
                  onChange={(e) => setSendSms(e.target.checked)}
                  className="peer sr-only"
                />
                <span
                  className={`flex size-[18px] items-center justify-center rounded border ${
                    sendSms ? "border-brand-accent bg-brand-accent" : "border-line bg-white"
                  }`}
                >
                  {sendSms ? (
                    <span className="relative block size-3">
                      <Image src={ICON.check} alt="" fill className="object-contain" />
                    </span>
                  ) : null}
                </span>
              </span>
              <span className="text-sm text-ink">
                Send SMS notification to user about account suspension
              </span>
            </label>
          </section>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-6">
          <section className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 shadow-card">
            <div>
              <h2 className="text-base font-bold text-ink">Impact of Blocking</h2>
              <p className="mt-1 text-xs text-ink-muted">
                Please review the system-level cascade before committing.
              </p>
            </div>
            <ul className="flex flex-col gap-4">
              {[
                `Active subscription will be suspended (${data.subscriptionLabel})`,
                `${data.pendingSoilRequests} pending soil test requests will be cancelled`,
                `${data.activeLandListings} active land listing${data.activeLandListings === 1 ? "" : "s"} will be delisted`,
                "Access to AI recommendations will be revoked",
                "User will receive a notification via SMS",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#fdecea]">
                    <span className="relative block size-3">
                      <Image src={ICON.alertCircle} alt="" fill className="object-contain" />
                    </span>
                  </span>
                  <p className="text-sm text-ink">{line}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-2 rounded-2xl bg-[#f4f6f4] p-5">
            <h3 className="text-sm font-bold text-ink">Unblock Procedure</h3>
            <p className="text-sm text-ink-muted">
              Since {data.name} is flagged as {duration}, the scheduler will automatically reactivate this
              profile on {formattedEndDate}. Manual override remains possible via the Admin Actions console.
            </p>
          </section>
        </div>
      </div>

      {error ? <p className="text-sm font-medium text-status-danger">{error}</p> : null}

      {/* Bottom actions */}
      <div className="flex items-center justify-between border-t border-line pt-6">
        <Link
          href="/users/profile/demo"
          className="rounded-lg border border-line bg-white px-6 py-2.5 text-sm font-semibold text-ink hover:bg-[#f4f6f4]"
        >
          Cancel
        </Link>
        <button
          type="button"
          disabled={pending}
          onClick={handleConfirm}
          className="flex items-center gap-2 rounded-lg bg-status-danger px-6 py-2.5 text-sm font-semibold text-white hover:bg-status-danger/90 disabled:opacity-60"
        >
          <span className="relative block size-4">
            <Image src={ICON.lock} alt="" fill className="object-contain" />
          </span>
          {pending ? "Blocking…" : "Confirm Block User"}
        </button>
      </div>
    </div>
  );
}

export const defaultBlockUserConfirmationData: BlockUserConfirmationData = {
  userId: "vivek-patel",
  name: "Vivek Patel",
  role: "Farmer",
  membership: "Premium Member",
  status: "Active",
  district: "Anand, Gujarat",
  phone: "+91 98765 43210",
  memberSince: "Jan 2023",
  avatarSrc: "/figma-assets/block-user-confirmation/farmer-avatar.png",
  subscriptionLabel: "Premium - ₹999/year",
  pendingSoilRequests: 2,
  activeLandListings: 1,
};
