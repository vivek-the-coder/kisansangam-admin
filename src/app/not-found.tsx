import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-brand-page px-6 font-geist">
      <h1 className="text-2xl font-bold text-ink">Page not found</h1>
      <p className="text-sm text-ink-muted">The admin route you requested does not exist.</p>
      <Link href="/dashboard" className="text-sm font-semibold text-brand-primary">
        Back to dashboard
      </Link>
    </main>
  );
}
