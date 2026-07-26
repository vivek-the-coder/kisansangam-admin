import { Suspense } from "react";
import { AdminLoginScreen } from "@/features/auth/components/AdminLoginScreen";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-dvh items-center justify-center bg-brand-canvas font-manrope text-ink-gray">
          Loading login…
        </div>
      }
    >
      <AdminLoginScreen />
    </Suspense>
  );
}
