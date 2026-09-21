"use client";

import Link from "next/link";
import { FormEvent, Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
  MessageCircle,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const redirectTo = searchParams.get("redirect") || "/account";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsappPhone, setWhatsappPhone] = useState("");
  const [whatsappSameAsPhone, setWhatsappSameAsPhone] = useState(true);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (whatsappSameAsPhone) {
      setWhatsappPhone(phone);
    }
  }, [phone, whatsappSameAsPhone]);

  function cleanPhone(value: string) {
    return value.replace(/\D/g, "").slice(0, 10);
  }

  function isValidIndianPhone(value: string) {
    return /^[6-9]\d{9}$/.test(value);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    const cleanFullName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.replace(/\D/g, "");
    const cleanWhatsappPhone = (
      whatsappSameAsPhone ? phone : whatsappPhone
    ).replace(/\D/g, "");

    if (cleanFullName.length < 2) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    if (!isValidIndianPhone(cleanPhone)) {
      setErrorMessage(
        "Please enter a valid 10-digit Indian mobile number."
      );
      return;
    }

    if (!isValidIndianPhone(cleanWhatsappPhone)) {
      setErrorMessage(
        "Please enter a valid 10-digit WhatsApp number."
      );
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    const supabase = createClient();

    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: {
        data: {
          full_name: cleanFullName,
          phone: cleanPhone,
          whatsapp_phone: cleanWhatsappPhone,
          whatsapp_opt_in: true,
        },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(
          redirectTo
        )}`,
      },
    });

    if (error) {
      setErrorMessage(error.message);
      setIsSubmitting(false);
      return;
    }

    if (data.session) {
      router.push(redirectTo);
      router.refresh();
      return;
    }

    setSuccessMessage(
      "Account created successfully. Please check your email to confirm your account."
    );

    setIsSubmitting(false);
  }

  return (
    <main className="min-h-screen bg-[var(--kong-porcelain)] px-4 py-8 text-[var(--kong-ink)] sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-8 lg:grid-cols-[1fr_0.85fr]">
        {/* Brand panel */}
        <section className="relative hidden min-h-[720px] overflow-hidden rounded-[32px] bg-[var(--kong-plum)] text-[var(--kong-porcelain)] shadow-[0_24px_70px_rgba(53,30,41,0.18)] lg:flex lg:flex-col lg:justify-between">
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
                  Join Kong
                </p>
              </div>

              <h2 className="mt-5 font-[var(--font-display)] text-5xl font-bold leading-[0.98] tracking-[-0.055em] xl:text-6xl">
                Build.
                <br />
                Fuel.
                <br />
                Become.
              </h2>

              <p className="mt-6 max-w-sm text-sm leading-7 text-white/55">
                Create your Kong account and keep your orders, saved products,
                and shopping experience connected.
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
                Kong connected
              </p>

              <p className="mt-1 text-xs leading-5 text-white/40">
                Orders and saved products stay with your account.
              </p>
            </div>
          </div>
        </section>

        {/* Signup panel */}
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
                Join Kong
              </p>
            </div>

            <h1 className="mt-4 font-[var(--font-display)] text-4xl font-bold tracking-[-0.05em] text-[var(--kong-plum)] sm:text-5xl">
              Create Account
            </h1>

            <p className="mt-4 text-sm leading-7 text-[var(--kong-muted)]">
              Create your Kong account with your contact details for orders
              and customer communication.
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

            {successMessage && (
              <div
                role="status"
                className="rounded-xl border border-[rgba(73,100,82,0.25)] bg-[rgba(73,100,82,0.08)] p-4 text-sm leading-6 text-[var(--kong-success)]"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0"
                  />

                  <span>{successMessage}</span>
                </div>
              </div>
            )}

            <div className={errorMessage || successMessage ? "mt-6" : ""}>
              {/* Full name */}
              <label
                htmlFor="fullName"
                className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[var(--kong-plum)]"
              >
                Full Name
              </label>

              <div className="relative">
                <User
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--kong-muted)]"
                />

                <input
                  id="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] py-3.5 pl-11 pr-4 text-sm text-[var(--kong-ink)] outline-none transition-all duration-200 placeholder:text-[var(--kong-muted)] focus:border-[var(--kong-plum)] focus:bg-white focus:ring-2 focus:ring-[rgba(53,30,41,0.06)]"
                />
              </div>

              {/* Email */}
              <label
                htmlFor="email"
                className="mb-2 mt-5 block text-xs font-bold uppercase tracking-[0.12em] text-[var(--kong-plum)]"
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

              {/* Calling number */}
              <label
                htmlFor="phone"
                className="mb-2 mt-5 block text-xs font-bold uppercase tracking-[0.12em] text-[var(--kong-plum)]"
              >
                Calling / Mobile Number
              </label>

              <div className="relative">
                <Phone
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--kong-muted)]"
                />

                <input
                  id="phone"
                  type="tel"
                  required
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(event) =>
                    setPhone(cleanPhone(event.target.value))
                  }
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] py-3.5 pl-11 pr-4 text-sm text-[var(--kong-ink)] outline-none transition-all duration-200 placeholder:text-[var(--kong-muted)] focus:border-[var(--kong-plum)] focus:bg-white focus:ring-2 focus:ring-[rgba(53,30,41,0.06)]"
                />
              </div>

              {/* WhatsApp */}
              <div className="mt-5">
                <label
                  htmlFor="whatsappPhone"
                  className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[var(--kong-plum)]"
                >
                  WhatsApp Number
                </label>

                <div className="relative">
                  <MessageCircle
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--kong-muted)]"
                  />

                  <input
                    id="whatsappPhone"
                    type="tel"
                    required
                    inputMode="numeric"
                    autoComplete="tel"
                    maxLength={10}
                    disabled={whatsappSameAsPhone}
                    value={whatsappPhone}
                    onChange={(event) =>
                      setWhatsappPhone(cleanPhone(event.target.value))
                    }
                    placeholder="10-digit WhatsApp number"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] py-3.5 pl-11 pr-4 text-sm text-[var(--kong-ink)] outline-none transition-all duration-200 placeholder:text-[var(--kong-muted)] disabled:cursor-not-allowed disabled:opacity-60 focus:border-[var(--kong-plum)] focus:bg-white focus:ring-2 focus:ring-[rgba(53,30,41,0.06)]"
                  />
                </div>

                <label className="mt-3 flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--kong-stone-light)]/50 p-3.5">
                  <input
                    type="checkbox"
                    checked={whatsappSameAsPhone}
                    onChange={(event) =>
                      setWhatsappSameAsPhone(event.target.checked)
                    }
                    className="mt-0.5 h-4 w-4 accent-[var(--kong-plum)]"
                  />

                  <span>
                    <span className="block text-sm font-semibold text-[var(--kong-plum)]">
                      WhatsApp number is same as calling number
                    </span>

                    <span className="mt-1 block text-xs leading-5 text-[var(--kong-muted)]">
                      We&apos;ll use your calling number for WhatsApp
                      communication.
                    </span>
                  </span>
                </label>
              </div>

              {/* Password */}
              <label
                htmlFor="password"
                className="mb-2 mt-5 block text-xs font-bold uppercase tracking-[0.12em] text-[var(--kong-plum)]"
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
                  minLength={6}
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] py-3.5 pl-11 pr-4 text-sm text-[var(--kong-ink)] outline-none transition-all duration-200 placeholder:text-[var(--kong-muted)] focus:border-[var(--kong-plum)] focus:bg-white focus:ring-2 focus:ring-[rgba(53,30,41,0.06)]"
                />
              </div>

              {/* Confirm password */}
              <label
                htmlFor="confirmPassword"
                className="mb-2 mt-5 block text-xs font-bold uppercase tracking-[0.12em] text-[var(--kong-plum)]"
              >
                Confirm Password
              </label>

              <div className="relative">
                <Lock
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--kong-muted)]"
                />

                <input
                  id="confirmPassword"
                  type="password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                  placeholder="Repeat your password"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] py-3.5 pl-11 pr-4 text-sm text-[var(--kong-ink)] outline-none transition-all duration-200 placeholder:text-[var(--kong-muted)] focus:border-[var(--kong-plum)] focus:bg-white focus:ring-2 focus:ring-[rgba(53,30,41,0.06)]"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 w-full rounded-xl bg-[var(--kong-plum)] py-3.5 text-[var(--kong-porcelain)] hover:bg-[var(--kong-plum-soft)]"
            >
              {isSubmitting ? "Creating Account..." : "Create Account"}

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
                Your password is securely managed by Supabase
                authentication.
              </p>
            </div>

            <p className="mt-6 text-center text-sm text-[var(--kong-muted)]">
              Already have an account?{" "}
              <Link
                href={`/auth/login?redirect=${encodeURIComponent(
                  redirectTo
                )}`}
                className="font-bold text-[var(--kong-plum)] transition-colors hover:text-[var(--kong-copper-dark)]"
              >
                Sign in
              </Link>
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[var(--kong-porcelain)] px-4 py-20 text-[var(--kong-ink)]">
          <div className="mx-auto max-w-md text-center">
            <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[var(--kong-muted)]">
              Loading account creation...
            </p>
          </div>
        </main>
      }
    >
      <SignupForm />
    </Suspense>
  );
}