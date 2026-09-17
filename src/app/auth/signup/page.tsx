"use client";

import Link from "next/link";
import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Lock, Mail } from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const redirectTo = searchParams.get("redirect") || "/account";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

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
      email: email.trim(),
      password,
      options: {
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
      "Account created. Please check your email to confirm your account."
    );

    setIsSubmitting(false);
  }

  return (
    <main className="min-h-screen bg-black px-4 py-16 text-white md:py-24">
      <div className="mx-auto max-w-md">
        <div className="text-center">
          <Link
            href="/"
            className="text-3xl font-black tracking-tight"
          >
            KONG<span className="text-red-500">.</span>
          </Link>

          <p className="mt-8 text-sm font-bold uppercase tracking-[0.25em] text-red-500">
            Join KONG
          </p>

          <h1 className="mt-3 text-4xl font-black uppercase">
            Create Account
          </h1>

          <p className="mt-4 text-zinc-400">
            Create your account to manage orders and your KONG experience.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-5 border border-white/10 bg-zinc-950 p-6 md:p-8"
        >
          {errorMessage && (
            <div
              role="alert"
              className="border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
            >
              {errorMessage}
            </div>
          )}

          {successMessage && (
            <div
              role="status"
              className="border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-300"
            >
              {successMessage}
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-bold"
            >
              Email
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
              />

              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full border border-white/10 bg-black py-3 pl-10 pr-4 text-white outline-none placeholder:text-zinc-600 focus:border-red-500"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-bold"
            >
              Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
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
                className="w-full border border-white/10 bg-black py-3 pl-10 pr-4 text-white outline-none placeholder:text-zinc-600 focus:border-red-500"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-sm font-bold"
            >
              Confirm Password
            </label>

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
              className="w-full border border-white/10 bg-black px-4 py-3 text-white outline-none placeholder:text-zinc-600 focus:border-red-500"
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? "Creating Account..." : "Create Account"}

            {!isSubmitting && (
              <ArrowRight className="ml-2" size={18} />
            )}
          </Button>

          <p className="text-center text-sm text-zinc-500">
            Already have an account?{" "}
            <Link
              href={`/auth/login?redirect=${encodeURIComponent(
                redirectTo
              )}`}
              className="font-bold text-white hover:text-red-500"
            >
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-black px-4 py-20 text-white">
          <div className="mx-auto max-w-md text-center">
            <p className="text-zinc-400">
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