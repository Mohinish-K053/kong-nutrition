import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Heart, LogOut, ShoppingBag, User } from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { SignOutButton } from "@/components/account/sign-out-button";

export default async function AccountPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <main className="min-h-screen bg-black px-4 py-20 text-white">
        <div className="mx-auto max-w-lg text-center">
          <User className="mx-auto text-zinc-500" size={48} />

          <h1 className="mt-6 text-4xl font-black uppercase">
            Sign In Required
          </h1>

          <p className="mt-4 text-zinc-400">
            Sign in to access your KONG account.
          </p>

          <Link
            href="/auth/login?redirect=/account"
            className="mt-8 inline-flex items-center justify-center rounded-md border border-red-500 bg-red-600 px-6 py-3 font-bold transition-colors hover:bg-red-500"
          >
            Sign In
            <ArrowRight className="ml-2" size={18} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black px-4 py-12 text-white md:px-6 md:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="border-b border-white/10 pb-10">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-500">
            My Account
          </p>

          <h1 className="mt-3 wrap-break-words text-3xl font-black uppercase leading-tight sm:text-4xl md:text-5xl">
            Welcome Back
          </h1>

          <p className="mt-4 text-zinc-400">
            {user.email}
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Link
            href="/account/orders"
            className="group border border-white/10 bg-zinc-950 p-6 transition-colors hover:border-red-500"
          >
            <ShoppingBag
              size={28}
              className="text-red-500"
            />

            <h2 className="mt-6 text-xl font-black uppercase">
              My Orders
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              View your orders and order status.
            </p>

            <ArrowRight
              size={18}
              className="mt-6 transition-transform group-hover:translate-x-1"
            />
          </Link>

          <Link
            href="/wishlist"
            className="group border border-white/10 bg-zinc-950 p-6 transition-colors hover:border-red-500"
          >
            <Heart size={28} className="text-red-500" />

            <h2 className="mt-6 text-xl font-black uppercase">
              Wishlist
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              View products you've saved.
            </p>

            <ArrowRight
              size={18}
              className="mt-6 transition-transform group-hover:translate-x-1"
            />
          </Link>

          <Link
            href="/cart"
            className="group border border-white/10 bg-zinc-950 p-6 transition-colors hover:border-red-500"
          >
            <ShoppingBag size={28} className="text-red-500" />

            <h2 className="mt-6 text-xl font-black uppercase">
              Cart
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Continue shopping and checkout.
            </p>

            <ArrowRight
              size={18}
              className="mt-6 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="mt-10 border border-white/10 bg-zinc-950 p-6">
          <div className="flex items-center gap-3">
            <LogOut size={20} className="text-zinc-400" />

            <div>
              <h2 className="font-bold">Sign Out</h2>
              <p className="text-sm text-zinc-500">
                Sign out of your KONG account on this device.
              </p>
            </div>
          </div>

          <div className="mt-5">
            <SignOutButton />
          </div>
        </div>
      </div>
    </main>
  );
}