"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { getClientAuth, isFirebaseClientConfigured } from "@/lib/firebase/client";
import { loginSchema, type LoginFormValues } from "@/features/auth/schemas/login.schema";

function canUsePreviewAuth() {
  return (
    process.env.NEXT_PUBLIC_ADMIN_UI_PREVIEW === "true" &&
    process.env.NODE_ENV !== "production"
  );
}

const ASSET = "/figma-assets/admin-login";

const ROLE_OPTIONS = [
  "Super Admin",
  "Admin",
  "Soil Manager",
  "Finance Manager",
  "Field Employee",
] as const;

const FEATURES = [
  "Manage farmers and land owners",
  "Track subscriptions and payments",
  "Assign soil testing field operations",
  "View reports and platform analytics",
] as const;

async function exchangeSession(idToken: string) {
  const sessionRes = await fetch("/api/auth/session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken }),
  });
  const payload = (await sessionRes.json().catch(() => ({}))) as {
    error?: string;
    code?: string;
  };
  if (!sessionRes.ok) {
    try {
      await signOut(getClientAuth());
    } catch {
      // ignore
    }
    throw new Error(payload.error || "Session could not be created");
  }
}

export function AdminLoginScreen() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/dashboard";
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<"email" | "google" | "preview" | null>(
    null,
  );

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      role: "Super Admin",
      remember: false,
    },
  });

  async function finishLogin(idToken: string) {
    await exchangeSession(idToken);
    router.replace(nextPath.startsWith("/") ? nextPath : "/dashboard");
    router.refresh();
  }

  async function onSubmit(values: LoginFormValues) {
    setError(null);
    setSubmitting("email");
    try {
      if (canUsePreviewAuth() && !isFirebaseClientConfigured()) {
        router.replace("/dashboard");
        return;
      }

      const credential = await signInWithEmailAndPassword(
        getClientAuth(),
        values.email,
        values.password,
      );
      const idToken = await credential.user.getIdToken(true);
      await finishLogin(idToken);
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign in. Check credentials and admin role claims.",
      );
    } finally {
      setSubmitting(null);
    }
  }

  async function onGoogleSignIn() {
    setError(null);
    setSubmitting("google");
    try {
      if (!isFirebaseClientConfigured()) {
        throw new Error("Firebase web app is not configured.");
      }
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      const credential = await signInWithPopup(getClientAuth(), provider);
      const idToken = await credential.user.getIdToken(true);
      await finishLogin(idToken);
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Google sign-in failed. Use an authorized company account.",
      );
    } finally {
      setSubmitting(null);
    }
  }

  async function onPreviewContinue() {
    if (!canUsePreviewAuth()) {
      return;
    }
    setSubmitting("preview");
    router.replace("/dashboard");
  }

  const busy = submitting !== null;

  return (
    <div
      className="flex h-dvh w-full overflow-hidden bg-brand-canvas font-manrope"
      data-node-id="1:2"
      data-name="admin-login"
    >
      {/* Brand panel — desktop only */}
      <aside
        className="hidden h-full min-h-0 w-[min(44vw,640px)] shrink-0 flex-col justify-between overflow-hidden bg-brand-forest p-8 text-white xl:p-16 lg:flex"
        data-node-id="1:3"
      >
        <div className="flex w-full shrink-0 flex-col gap-6 xl:gap-10">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white xl:size-12">
              <span className="relative block size-6 xl:size-8">
                <Image src={`${ASSET}/leaf.svg`} alt="" fill className="object-contain" />
              </span>
            </div>
            <p className="truncate text-2xl font-extrabold leading-none xl:text-[28px]">
              KisanSangam
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 xl:gap-4">
            <h1 className="text-3xl font-extrabold leading-[1.2] xl:text-[40px]">Admin Portal</h1>
            <p className="text-base font-normal leading-[1.6] text-brand-soft xl:text-[18px]">
              Centralized control center for smart agriculture field operations, analytics,
              and platform management.
            </p>
          </div>
        </div>

        <div className="my-6 min-h-0 w-full flex-1">
          <div className="relative mx-auto aspect-[16/10] h-full max-h-[280px] w-full overflow-hidden rounded-[20px] xl:max-h-[360px]">
            <Image
              src={`${ASSET}/illustration.png`}
              alt="Smart agriculture field operations"
              fill
              className="object-cover"
              priority
              sizes="(min-width: 1024px) 640px, 0px"
            />
            <div className="absolute inset-0 rounded-[20px] bg-black/10" />
          </div>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-3 xl:gap-5">
          {FEATURES.map((feature) => (
            <div key={feature} className="flex w-full items-center gap-3">
              <div className="flex size-6 shrink-0 items-center justify-center rounded-xl bg-brand-mid">
                <span className="relative block size-3.5">
                  <Image src={`${ASSET}/check.svg`} alt="" fill className="object-contain" />
                </span>
              </div>
              <p className="text-sm font-medium text-white xl:text-base">{feature}</p>
            </div>
          ))}
          <p className="pt-2 text-sm font-normal text-brand-muted">
            © 2024 KisanSangam. All rights reserved.
          </p>
        </div>
      </aside>

      {/* Form column — fills viewport, scrolls internally only if needed */}
      <section className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <div className="flex shrink-0 items-center gap-3 bg-brand-forest px-5 py-4 text-white lg:hidden">
          <div className="flex size-9 items-center justify-center rounded-lg bg-white">
            <span className="relative block size-5">
              <Image src={`${ASSET}/leaf.svg`} alt="" fill className="object-contain" />
            </span>
          </div>
          <div className="min-w-0">
            <p className="truncate text-lg font-extrabold">KisanSangam</p>
            <p className="truncate text-xs text-brand-soft">Admin Portal</p>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto overscroll-contain px-4 py-6 sm:px-8 sm:py-8 lg:px-10">
          <div className="flex w-full max-w-[480px] flex-col items-center gap-4">
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex w-full flex-col gap-6 rounded-2xl bg-white p-6 shadow-login sm:gap-8 sm:rounded-3xl sm:p-10 lg:p-12"
              data-node-id="1:38"
            >
              <div className="flex w-full flex-col gap-2">
                <h2 className="text-2xl font-extrabold text-ink-strong sm:text-[32px]">
                  Admin Login
                </h2>
                <p className="text-sm font-normal text-ink-gray sm:text-base">
                  Sign in to manage KisanSangam operations
                </p>
              </div>

              <div className="flex w-full flex-col gap-5 sm:gap-6">
                <label className="flex w-full flex-col gap-2">
                  <span className="text-sm font-semibold text-ink-strong">Email Address</span>
                  <div className="flex h-12 w-full items-center gap-3 rounded-lg border border-line-soft bg-white px-4">
                    <span className="relative block size-5 shrink-0">
                      <Image src={`${ASSET}/mail.svg`} alt="" fill className="object-contain" />
                    </span>
                    <input
                      type="email"
                      autoComplete="username"
                      placeholder="Enter admin email"
                      disabled={busy}
                      className="min-w-0 flex-1 bg-transparent text-[15px] text-ink-strong outline-none placeholder:text-ink-gray disabled:opacity-60"
                      {...form.register("email")}
                    />
                  </div>
                  {form.formState.errors.email ? (
                    <p className="text-xs font-medium text-status-danger">
                      {form.formState.errors.email.message}
                    </p>
                  ) : null}
                </label>

                <label className="flex w-full flex-col gap-2">
                  <span className="text-sm font-semibold text-ink-strong">Password</span>
                  <div className="flex h-12 w-full items-center gap-3 rounded-lg border border-line-soft bg-white px-4">
                    <span className="relative block size-5 shrink-0">
                      <Image src={`${ASSET}/lock.svg`} alt="" fill className="object-contain" />
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter password"
                      disabled={busy}
                      className="min-w-0 flex-1 bg-transparent text-[15px] text-ink-strong outline-none placeholder:text-ink-gray disabled:opacity-60"
                      {...form.register("password")}
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="relative block size-5 shrink-0"
                      onClick={() => setShowPassword((value) => !value)}
                    >
                      <Image src={`${ASSET}/eye.svg`} alt="" fill className="object-contain" />
                    </button>
                  </div>
                  {form.formState.errors.password ? (
                    <p className="text-xs font-medium text-status-danger">
                      {form.formState.errors.password.message}
                    </p>
                  ) : null}
                </label>

                <label className="flex w-full flex-col gap-2">
                  <span className="text-sm font-semibold text-ink-strong">Assign Role</span>
                  <div className="relative flex h-12 w-full items-center gap-3 rounded-lg border border-line-soft bg-white px-4">
                    <span className="relative block size-5 shrink-0">
                      <Image src={`${ASSET}/users.svg`} alt="" fill className="object-contain" />
                    </span>
                    <select
                      className="min-w-0 flex-1 appearance-none bg-transparent text-[15px] text-ink-strong outline-none disabled:opacity-60"
                      disabled={busy}
                      title="Display only — authorization uses Firebase custom claims"
                      {...form.register("role")}
                    >
                      {ROLE_OPTIONS.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none relative block size-4 shrink-0">
                      <Image
                        src={`${ASSET}/chevron-down.svg`}
                        alt=""
                        fill
                        className="object-contain"
                      />
                    </span>
                  </div>
                </label>
              </div>

              <div className="flex w-full flex-wrap items-center justify-between gap-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    disabled={busy}
                    className="size-5 appearance-none rounded border-2 border-line-soft bg-brand-canvas checked:border-brand-forest checked:bg-brand-forest disabled:opacity-60"
                    {...form.register("remember")}
                  />
                  <span className="text-sm font-medium text-ink-strong">Remember me</span>
                </label>
                <button
                  type="button"
                  className="text-sm font-semibold text-brand-forest"
                >
                  Forgot password?
                </button>
              </div>

              {error ? <p className="text-sm font-medium text-status-danger">{error}</p> : null}

              <div className="flex w-full flex-col gap-3 sm:gap-4">
                <button
                  type="submit"
                  disabled={busy}
                  className="flex h-12 w-full items-center justify-center rounded-xl bg-brand-forest text-base font-bold text-white disabled:opacity-70 sm:h-14 sm:text-lg"
                >
                  {submitting === "email" ? "Signing in…" : "Login to Dashboard"}
                </button>

                <p className="w-full text-center text-sm font-normal text-ink-gray">
                  Secure access only for authorized staff
                </p>
              </div>

              <div className="flex w-full flex-col items-center gap-2 border-t border-line-soft pt-4">
                <button
                  type="button"
                  disabled={busy}
                  onClick={onGoogleSignIn}
                  className="text-sm font-semibold text-ink-gray underline-offset-2 hover:underline disabled:opacity-70"
                >
                  {submitting === "google" ? "Connecting Google…" : "Continue with Google"}
                </button>
                {canUsePreviewAuth() ? (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={onPreviewContinue}
                    className="text-sm font-semibold text-brand-primary underline-offset-2 hover:underline disabled:opacity-70"
                  >
                    {submitting === "preview"
                      ? "Opening preview…"
                      : "Continue in UI preview mode"}
                  </button>
                ) : null}
              </div>
            </form>

            <div className="flex items-center gap-2 px-2">
              <span className="relative block size-[18px] shrink-0">
                <Image
                  src={`${ASSET}/shield-check.svg`}
                  alt=""
                  fill
                  className="object-contain"
                />
              </span>
              <p className="text-center text-xs font-medium text-ink-gray sm:text-sm">
                Protected admin access •{" "}
                <span className="font-bold">Activity is monitored</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
