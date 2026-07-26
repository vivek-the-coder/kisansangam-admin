"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { getClientAuth, isFirebaseClientConfigured } from "@/lib/firebase/client";

export default function UnauthorizedPage() {
  const router = useRouter();

  async function onSignOut() {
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

  return (
    <main className="flex h-dvh items-center justify-center overflow-hidden bg-brand-page px-4 font-geist">
      <div className="w-full max-w-md rounded-2xl border border-line bg-white p-10 shadow-card">
        <h1 className="text-2xl font-bold text-ink">Unauthorized</h1>
        <p className="mt-2 text-sm text-ink-muted">
          You are signed in, but this account does not have an active admin role
          (or the account has been deactivated). Custom claims are the source of
          truth — contact a super admin to grant access.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/login"
            className="rounded-lg bg-brand-forest px-4 py-2 text-sm font-semibold text-white"
          >
            Back to login
          </Link>
          <button
            type="button"
            onClick={onSignOut}
            className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink"
          >
            Sign out
          </button>
        </div>
      </div>
    </main>
  );
}
