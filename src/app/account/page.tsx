import Link from "next/link";
import {
  ArrowRight,
  Heart,
  LogOut,
  ShoppingBag,
  User,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { SignOutButton } from "@/components/account/sign-out-button";
import { ProfileAvatar } from "@/components/account/profile-avatar";

export default async function AccountPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <main className="min-h-screen bg-[var(--kong-porcelain)] px-4 py-12 text-[var(--kong-ink)] sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-lg text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white/60">
            <User
              size={32}
              strokeWidth={1.5}
              className="text-[var(--kong-plum)]"
            />
          </div>

          <p className="mt-8 font-[var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--kong-copper-dark)]">
            Kong Account
          </p>

          <h1 className="mt-3 font-[var(--font-display)] text-4xl font-bold tracking-[-0.045em] text-[var(--kong-plum)] sm:text-5xl">
            Sign In Required
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[var(--kong-muted)]">
            Sign in to access your Kong orders, wishlist, and shopping account.
          </p>

          <Link
            href="/auth/login?redirect=/account"
            className="group mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-[var(--kong-plum)] px-6 py-3.5 text-sm font-bold text-[var(--kong-porcelain)] shadow-[0_12px_30px_rgba(53,30,41,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--kong-plum-soft)]"
          >
            Sign In
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </main>
    );
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, phone, whatsapp_phone, profile_image_url")
    .eq("id", user.id)
    .maybeSingle();

  const customerName =
    profile?.full_name?.trim() || "Kong Customer";

  return (
    <main className="min-h-screen bg-[var(--kong-porcelain)] px-4 py-8 text-[var(--kong-ink)] sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Account hero */}
        <section className="overflow-hidden rounded-[30px] bg-[var(--kong-plum)] text-[var(--kong-porcelain)] shadow-[0_20px_60px_rgba(53,30,41,0.18)]">
          <div className="relative overflow-hidden px-6 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-[var(--kong-copper)]/20" />
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-[var(--kong-copper)]/15" />

            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[var(--kong-copper-light)]" />

                <p className="font-[var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--kong-copper-light)]">
                  My Account
                </p>
              </div>

              <div className="mt-8 grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center">
                <ProfileAvatar
                  userId={user.id}
                  initialImageUrl={profile?.profile_image_url}
                  fullName={customerName}
                />

                <div>
                  <h1 className="font-[var(--font-display)] text-4xl font-bold tracking-[-0.05em] sm:text-5xl lg:text-6xl">
                    {customerName}
                  </h1>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
                    Welcome to your Kong account. Manage your orders, saved
                    products, and shopping journey from one place.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5">
                      <p className="font-[var(--font-mono)] text-[8px] uppercase tracking-[0.16em] text-white/35">
                        Email
                      </p>
                      <p className="mt-1 max-w-[260px] truncate text-sm font-semibold text-white/80">
                        {user.email}
                      </p>
                    </div>

                    {profile?.phone && (
                      <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5">
                        <p className="font-[var(--font-mono)] text-[8px] uppercase tracking-[0.16em] text-white/35">
                          Mobile
                        </p>
                        <p className="mt-1 text-sm font-semibold text-white/80">
                          +91 {profile.phone}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Account actions */}
        <section className="mt-8 grid gap-4 md:grid-cols-3">
          <Link
            href="/account/orders"
            className="group relative overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-white/60 p-6 shadow-[0_8px_30px_rgba(41,37,38,0.045)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(53,30,41,0.22)] hover:bg-white/80 sm:p-7"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--kong-stone-light)] text-[var(--kong-plum)]">
                <ShoppingBag size={21} strokeWidth={1.7} />
              </div>

              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--kong-plum)] transition-all duration-300 group-hover:border-[var(--kong-plum)] group-hover:bg-[var(--kong-plum)] group-hover:text-[var(--kong-porcelain)]">
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </span>
            </div>

            <p className="mt-8 font-[var(--font-mono)] text-[9px] uppercase tracking-[0.2em] text-[var(--kong-copper-dark)]">
              Purchases
            </p>

            <h2 className="mt-2 font-[var(--font-display)] text-2xl font-bold tracking-[-0.03em] text-[var(--kong-plum)]">
              My Orders
            </h2>

            <p className="mt-3 text-sm leading-6 text-[var(--kong-muted)]">
              View your orders, payment status, and order details.
            </p>
          </Link>

          <Link
            href="/wishlist"
            className="group relative overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-white/60 p-6 shadow-[0_8px_30px_rgba(41,37,38,0.045)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(53,30,41,0.22)] hover:bg-white/80 sm:p-7"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--kong-stone-light)] text-[var(--kong-plum)]">
                <Heart size={21} strokeWidth={1.7} />
              </div>

              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--kong-plum)] transition-all duration-300 group-hover:border-[var(--kong-plum)] group-hover:bg-[var(--kong-plum)] group-hover:text-[var(--kong-porcelain)]">
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </span>
            </div>

            <p className="mt-8 font-[var(--font-mono)] text-[9px] uppercase tracking-[0.2em] text-[var(--kong-copper-dark)]">
              Saved
            </p>

            <h2 className="mt-2 font-[var(--font-display)] text-2xl font-bold tracking-[-0.03em] text-[var(--kong-plum)]">
              Wishlist
            </h2>

            <p className="mt-3 text-sm leading-6 text-[var(--kong-muted)]">
              View products you&apos;ve saved for later.
            </p>
          </Link>

          <Link
            href="/cart"
            className="group relative overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-white/60 p-6 shadow-[0_8px_30px_rgba(41,37,38,0.045)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(53,30,41,0.22)] hover:bg-white/80 sm:p-7"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--kong-stone-light)] text-[var(--kong-plum)]">
                <ShoppingBag size={21} strokeWidth={1.7} />
              </div>

              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--kong-plum)] transition-all duration-300 group-hover:border-[var(--kong-plum)] group-hover:bg-[var(--kong-plum)] group-hover:text-[var(--kong-porcelain)]">
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </span>
            </div>

            <p className="mt-8 font-[var(--font-mono)] text-[9px] uppercase tracking-[0.2em] text-[var(--kong-copper-dark)]">
              Checkout
            </p>

            <h2 className="mt-2 font-[var(--font-display)] text-2xl font-bold tracking-[-0.03em] text-[var(--kong-plum)]">
              Cart
            </h2>

            <p className="mt-3 text-sm leading-6 text-[var(--kong-muted)]">
              Continue shopping or proceed to checkout.
            </p>
          </Link>
        </section>

        {/* Account information */}
        <section className="mt-6 overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-white/50 shadow-[0_8px_30px_rgba(41,37,38,0.04)]">
          <div className="flex flex-col gap-5 p-6 sm:p-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--kong-stone-light)] text-[var(--kong-plum)]">
                <User size={19} strokeWidth={1.7} />
              </div>

              <div>
                <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.18em] text-[var(--kong-muted)]">
                  Account
                </p>

                <h2 className="mt-1 font-[var(--font-display)] text-lg font-bold text-[var(--kong-plum)]">
                  Account Access
                </h2>

                <p className="mt-1 text-sm text-[var(--kong-muted)]">
                  Signed in as {user.email}
                </p>
              </div>
            </div>

            <div className="lg:min-w-[220px]">
              <SignOutButton />
            </div>
          </div>

          <div className="border-t border-[var(--border-subtle)] bg-[var(--kong-stone-light)]/45 px-6 py-4 sm:px-7">
            <div className="flex items-center gap-2 text-xs text-[var(--kong-muted)]">
              <LogOut size={14} />

              <span>
                Sign out of your Kong account on this device.
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}