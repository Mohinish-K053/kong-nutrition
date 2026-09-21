"use client";

import Link from "next/link";
import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const redirectTo = searchParams.get("redirect") || "/account";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErrorMessage("");
    setIsSubmitting(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setErrorMessage(error.message);
      setIsSubmitting(false);
      return;
    }

    router.push(redirectTo);
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-[var(--kong-porcelain)] px-4 py-8 text-[var(--kong-ink)] sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-8 lg:grid-cols-[1fr_0.85fr]">
        {/* Brand panel */}
        <section className="relative hidden min-h-[600px] overflow-hidden rounded-[32px] bg-[var(--kong-plum)] text-[var(--kong-porcelain)] shadow-[0_24px_70px_rgba(53,30,41,0.18)] lg:flex lg:flex-col lg:justify-between">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[var(--kong-copper)]/20" />
          <div className="pointer-events-none absolute -right-8 top-8 h-56 w-56 rounded-full border border-[var(--kong-copper)]/15" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-white/5" />

          <div className="relative p-10 xl:p-12">
            <Link
              href="/"
              className="inline-flex items-center font-[var(--font-display)] text-2xl font-bold tracking-[-0.04em]"
            >
              KONG
              <span className="ml-1 text-[var(--kong-copper-light)]">.</span>
            </Link>

            <div className="mt-24 max-w-md">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[var(--kong-copper-light)]" />

                <p className="font-[var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--kong-copper-light)]">
                  The Kong System
                </p>
              </div>

              <h2 className="mt-5 font-[var(--font-display)] text-5xl font-bold leading-[0.98] tracking-[-0.055em] xl:text-6xl">
                Train.
                <br />
                Recover.
                <br />
                Repeat.
              </h2>

              <p className="mt-6 max-w-sm text-sm leading-7 text-white/55">
                Your Kong account keeps your orders, saved products, and
                shopping experience connected.
              </p>
            </div>
          </div>

          <div className="relative grid grid-cols-2 gap-px border-t border-white/10 bg-white/10">
            <div className="bg-[var(--kong-plum)] p-7">
              <ShieldCheck
                size={20}
                className="text-[var(--kong-copper-light)]"
              />

              <p className="mt-4 font-[var(--font-display)] text-sm font-bold">
                Secure account
              </p>

              <p className="mt-1 text-xs leading-5 text-white/40">
                Protected authentication through Supabase.
              </p>
            </div>

            <div className="bg-[var(--kong-plum)] p-7">
              <CheckCircle2
                size={20}
                className="text-[var(--kong-copper-light)]"
              />

              <p className="mt-4 font-[var(--font-display)] text-sm font-bold">
                Your Kong history
              </p>

              <p className="mt-1 text-xs leading-5 text-white/40">
                Access your orders and saved products.
              </p>
            </div>
          </div>
        </section>

        {/* Login panel */}
        <section className="mx-auto w-full max-w-md lg:max-w-lg">
          <div className="text-center lg:text-left">
            <Link
              href="/"
              className="inline-flex font-[var(--font-display)] text-2xl font-bold tracking-[-0.04em] text-[var(--kong-plum)] lg:hidden"
            >
              KONG
              <span className="ml-1 text-[var(--kong-copper)]">.</span>
            </Link>

            <div className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
              <span className="h-px w-8 bg-[var(--kong-copper)]" />

              <p className="font-[var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--kong-copper-dark)]">
                Welcome Back
              </p>
            </div>

            <h1 className="mt-4 font-[var(--font-display)] text-4xl font-bold tracking-[-0.05em] text-[var(--kong-plum)] sm:text-5xl">
              Sign In
            </h1>

            <p className="mt-4 text-sm leading-7 text-[var(--kong-muted)]">
              Sign in to view your account, orders, and saved products.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-[26px] border border-[var(--border-subtle)] bg-white/60 p-6 shadow-[var(--shadow-soft)] backdrop-blur-sm sm:p-8"
          >
            {errorMessage && (
              <div
                role="alert"
                className="rounded-xl border border-[rgba(139,63,69,0.22)] bg-[rgba(139,63,69,0.06)] p-4 text-sm leading-6 text-[var(--kong-error)]"
              >
                {errorMessage}
              </div>
            )}

            <div className={errorMessage ? "mt-6" : ""}>
              <label
                htmlFor="email"
                className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[var(--kong-plum)]"
              >
                Email
              </label>

              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--kong-muted)]"
                />

                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] py-3.5 pl-11 pr-4 text-sm text-[var(--kong-ink)] outline-none transition-all duration-200 placeholder:text-[var(--kong-muted)] focus:border-[var(--kong-plum)] focus:bg-white focus:ring-2 focus:ring-[rgba(53,30,41,0.06)]"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="password"
                className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[var(--kong-plum)]"
              >
                Password
              </label>

              <div className="relative">
                <Lock
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--kong-muted)]"
                />

                <input
                  id="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Your password"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] py-3.5 pl-11 pr-4 text-sm text-[var(--kong-ink)] outline-none transition-all duration-200 placeholder:text-[var(--kong-muted)] focus:border-[var(--kong-plum)] focus:bg-white focus:ring-2 focus:ring-[rgba(53,30,41,0.06)]"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 w-full rounded-xl bg-[var(--kong-plum)] py-3.5 text-[var(--kong-porcelain)] hover:bg-[var(--kong-plum-soft)]"
            >
              {isSubmitting ? "Signing In..." : "Sign In"}

              {!isSubmitting && (
                <ArrowRight
                  className="ml-2"
                  size={17}
                />
              )}
            </Button>

            <div className="mt-6 flex items-center gap-3 border-t border-[var(--border-subtle)] pt-6">
              <ShieldCheck
                size={16}
                className="shrink-0 text-[var(--kong-copper-dark)]"
              />

              <p className="text-xs leading-5 text-[var(--kong-muted)]">
                Your account is protected with secure authentication.
              </p>
            </div>

            <p className="mt-6 text-center text-sm text-[var(--kong-muted)]">
              Don&apos;t have an account?{" "}
              <Link
                href={`/auth/signup?redirect=${encodeURIComponent(
                  redirectTo
                )}`}
                className="font-bold text-[var(--kong-plum)] transition-colors hover:text-[var(--kong-copper-dark)]"
              >
                Create one
              </Link>
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[var(--kong-porcelain)] px-4 py-20 text-[var(--kong-ink)]">
          <div className="mx-auto max-w-md text-center">
            <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[var(--kong-muted)]">
              Loading sign in...
            </p>
          </div>
        </main>
      }
    >
      <LoginForm />
    </Suspense>
  );
}