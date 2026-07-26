"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_CONFIG, isNavItemActive, type NavItem } from "@/lib/navigation/nav-config";

const ASSET = "/figma-assets/admin-overview-dashboard";

function parentUsesActiveFill(item: NavItem, pathname: string): boolean {
  if (item.children?.length) {
    return item.children.some((child) => isNavItemActive(child, pathname));
  }
  return isNavItemActive(item, pathname);
}

export function AdminSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <aside
      className="flex h-full w-sidebar max-w-[85vw] shrink-0 flex-col bg-brand-deep font-geist"
      data-node-id="1:85"
      data-name="sidebar"
    >
      <div className="flex shrink-0 items-center gap-3 p-5 pb-2">
        <div className="relative flex size-8 items-center justify-center rounded-lg">
          <span className="relative block size-5">
            <Image src={`${ASSET}/leaf.svg`} alt="" fill className="object-contain" />
          </span>
        </div>
        <p className="truncate text-xl font-bold text-white">KisanSangam</p>
      </div>

      <nav className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto overscroll-contain px-5 pb-5 pt-4">
        {NAV_CONFIG.map((item) => {
          const sectionActive = parentUsesActiveFill(item, pathname);
          const hasChildren = Boolean(item.children?.length);
          const parentFilled = hasChildren ? false : sectionActive;

          return (
            <div key={item.label} className="shrink-0">
              <Link
                href={item.href}
                onClick={onNavigate}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 ${
                  parentFilled || (hasChildren && sectionActive)
                    ? "bg-brand-primary text-white"
                    : "text-brand-mint"
                }`}
              >
                {item.icon ? (
                  <span className="relative block size-5 shrink-0">
                    <Image
                      src={`${ASSET}/${item.icon}`}
                      alt=""
                      fill
                      className="object-contain"
                    />
                  </span>
                ) : null}
                <span
                  className={`min-w-0 flex-1 truncate text-sm ${
                    parentFilled || (hasChildren && sectionActive)
                      ? "font-semibold"
                      : "font-medium"
                  }`}
                >
                  {item.label}
                </span>
              </Link>

              {hasChildren ? (
                <div className="flex flex-col gap-1 pt-1">
                  {item.children!.map((child) => {
                    const isChildActive = isNavItemActive(child, pathname);
                    return (
                      <Link
                        key={child.label}
                        href={child.href}
                        onClick={onNavigate}
                        className={`relative flex items-center overflow-hidden rounded-lg py-2 pl-12 pr-4 text-[13px] font-medium ${
                          isChildActive
                            ? "bg-[rgba(255,255,255,0.12)] text-white"
                            : "text-brand-mint"
                        }`}
                      >
                        {isChildActive ? (
                          <span
                            aria-hidden
                            className="absolute bottom-1 left-0 top-1 w-[3px] rounded-r bg-white"
                          />
                        ) : null}
                        <span className="truncate">{child.label}</span>
                      </Link>
                    );
                  })}
                </div>
              ) : null}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
