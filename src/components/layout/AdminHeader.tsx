"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { getClientAuth, isFirebaseClientConfigured } from "@/lib/firebase/client";
import { getPageMeta } from "@/lib/navigation/page-meta";
import { formatRoleLabel } from "@/lib/permissions/roles";
import type { AdminSessionUser } from "@/types/admin";

const ASSET = "/figma-assets/admin-overview-dashboard";

export function AdminHeader({
  user,
  onMenuClick,
}: {
  user: AdminSessionUser;
  onMenuClick?: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const meta = getPageMeta(pathname);
  const displayName = user.name || "Admin";
  const roleLabel = formatRoleLabel(user.role);
  const photoSrc = user.photoUrl || `${ASSET}/avatar.png`;
  const primaryHref = meta.primaryHref;

  async function onLogout() {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      if (isFirebaseClientConfigured()) {
        await signOut(getClientAuth());
      }
    } finally {
      router.replace("/login");
      router.refresh();
    }
  }

  const primaryClassName = `flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 sm:px-4 sm:py-2.5 ${
    meta.exportVariant === "filled-green"
      ? "bg-[#1b5e20] text-white"
      : meta.exportVariant === "filled-blue"
        ? "bg-[#2563eb] text-white"
        : "border border-brand-primary text-brand-primary"
  }`;

  const primaryInner = (
    <>
      <span className="relative block size-4">
        <Image src={`${ASSET}/download.svg`} alt="" fill className="object-contain" />
      </span>
      <span className="hidden whitespace-nowrap text-sm font-semibold sm:inline">
        {meta.exportLabel ?? "Export Report"}
      </span>
    </>
  );

  return (
    <header
      className="flex w-full shrink-0 items-center justify-between gap-3 border-b border-[#e5e7eb] bg-white px-4 py-3 font-geist sm:gap-4 sm:px-6 sm:py-4 lg:px-8 lg:py-5"
      data-name="header"
    >
      <div className="flex min-w-0 items-center gap-3">
        {onMenuClick ? (
          <button
            type="button"
            onClick={onMenuClick}
            className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-[#e5e7eb] bg-white lg:hidden"
            aria-label="Open menu"
          >
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 rounded bg-[#1f2937]" />
              <span className="block h-0.5 w-5 rounded bg-[#1f2937]" />
              <span className="block h-0.5 w-5 rounded bg-[#1f2937]" />
            </span>
          </button>
        ) : null}

        <div className="flex min-w-0 flex-col gap-0.5 leading-none">
          <p className="truncate text-lg font-bold text-[#1f2937] sm:text-2xl lg:text-[28px]">
            {meta.title}
          </p>
          <p className="hidden truncate text-sm font-normal text-[#4b5563] sm:block">
            {meta.subtitle}
          </p>
        </div>
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-3 lg:gap-4">
        <div className="hidden min-w-0 max-w-md flex-1 items-center gap-3 rounded-lg border border-[#e5e7eb] bg-[#f5f7f5] px-4 py-2.5 md:flex lg:max-w-none">
          <span className="relative block size-[18px] shrink-0">
            <Image src={`${ASSET}/search.svg`} alt="" fill className="object-contain" />
          </span>
          <input
            type="search"
            placeholder={meta.searchPlaceholder}
            className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-[#9ca3af]"
          />
        </div>

        <button
          type="button"
          className="hidden shrink-0 items-center gap-2 rounded-lg border border-[#e5e7eb] bg-white px-3 py-2 md:flex"
        >
          <span className="whitespace-nowrap text-sm font-medium text-black">This Month</span>
          <span className="relative block size-3.5">
            <Image
              src={`${ASSET}/chevron-down.svg`}
              alt=""
              fill
              className="object-contain"
            />
          </span>
        </button>

        {primaryHref ? (
          <Link href={primaryHref} className={primaryClassName}>
            {primaryInner}
          </Link>
        ) : meta.exportLabel ? (
          <button type="button" className={primaryClassName} disabled title="No action configured">
            {primaryInner}
          </button>
        ) : null}

        <button
          type="button"
          className="relative flex size-10 shrink-0 items-center justify-center rounded-[20px] bg-[#f5f7f5]"
          aria-label="Notifications"
        >
          <span className="relative block size-5">
            <Image src={`${ASSET}/bell.svg`} alt="" fill className="object-contain" />
          </span>
          <span className="absolute right-2.5 top-2 size-2">
            <Image src={`${ASSET}/notif-dot.svg`} alt="" fill className="object-contain" />
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onLogout}
            title="Sign out"
            className="relative size-9 overflow-hidden rounded-[18px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoSrc}
              alt={displayName}
              className="size-9 rounded-[18px] object-cover"
              width={36}
              height={36}
            />
          </button>
          <div className="hidden min-w-0 flex-col items-start leading-none sm:flex">
            <p className="max-w-[120px] truncate text-[13px] font-semibold text-black" title={displayName}>
              {displayName}
            </p>
            <p
              className="max-w-[120px] truncate text-[11px] font-normal text-[#9ca3af]"
              title={user.email ? `${roleLabel} · ${user.email}` : roleLabel}
            >
              {roleLabel}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
