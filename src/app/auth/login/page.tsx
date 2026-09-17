"use client";

import Link from "next/link";
import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Lock, Mail } from "lucide-react";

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
            Welcome Back
          </p>

          <h1 className="mt-3 text-4xl font-black uppercase">
            Sign In
          </h1>

          <p className="mt-4 text-zinc-400">
            Sign in to view your account and orders.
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
                className="w-full border border-white/10 bg-black py-3 pl-10 pr-4 text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-red-500"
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
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Your password"
                className="w-full border border-white/10 bg-black py-3 pl-10 pr-4 text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-red-500"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? "Signing In..." : "Sign In"}

            {!isSubmitting && (
              <ArrowRight className="ml-2" size={18} />
            )}
          </Button>

          <p className="text-center text-sm text-zinc-500">
            Don't have an account?{" "}
            <Link
              href={`/auth/signup?redirect=${encodeURIComponent(
                redirectTo
              )}`}
              className="font-bold text-white transition-colors hover:text-red-500"
            >
              Create one
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-black px-4 py-20 text-white">
          <div className="mx-auto max-w-md text-center">
            <p className="text-zinc-400">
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