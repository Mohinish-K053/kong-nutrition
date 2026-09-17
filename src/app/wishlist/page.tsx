"use client";

import Link from "next/link";
import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useWishlistStore } from "@/store/wishlist";

export default function WishlistPage() {
  const productIds = useWishlistStore(
    (state) => state.productIds
  );

  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white md:px-10 md:py-24">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-bold tracking-[0.3em] text-red-500">
          KONG NUTRITION
        </p>

        <h1 className="mt-4 text-5xl font-black uppercase">
          Wishlist
        </h1>

        {productIds.length === 0 ? (
          <div className="mt-12 border border-white/10 bg-zinc-950 p-12 text-center">
            <Heart
              size={40}
              className="mx-auto text-zinc-600"
            />

            <h2 className="mt-5 text-2xl font-black uppercase">
              Your wishlist is empty
            </h2>

            <p className="mt-3 text-zinc-400">
              Save products here while you shop.
            </p>

            <Link
              href="/shop"
              className="mt-8 inline-flex"
            >
              <Button>Explore Products</Button>
            </Link>
          </div>
        ) : (
          <div className="mt-12 border border-white/10 p-6">
            <p className="text-zinc-300">
              {productIds.length} saved product
              {productIds.length === 1 ? "" : "s"}.
            </p>

            <p className="mt-3 text-sm text-zinc-500">
              Product details are available from the Shop.
            </p>

            <Link
              href="/shop"
              className="mt-6 inline-flex"
            >
              <Button>Browse Shop</Button>
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}