"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";

import { useWishlistStore } from "@/store/wishlist";
import { useCartStore } from "@/store/cart";

export interface ProductCardProps {
  id?: string;
  name: string;
  category: string;
  price: number | null;
  image?: string;
  href: string;
  badge?: string;
}

export function ProductCard({
  id,
  name,
  category,
  price,
  image,
  href,
  badge,
}: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);

  const wishlistIds = useWishlistStore(
    (state) => state.productIds
  );

  const toggleWishlist = useWishlistStore(
    (state) => state.toggle
  );

  const isWishlisted =
    id ? wishlistIds.includes(id) : false;

  function handleAddToCart(
    event: React.MouseEvent<HTMLButtonElement>
  ) {
    event.preventDefault();
    event.stopPropagation();

    if (!id || price === null) {
      return;
    }

    addItem({
      productId: id,
      name,
      slug: href.split("/").pop() ?? "",
      price,
      quantity: 1,
    });

    setAdded(true);

    window.setTimeout(() => {
      setAdded(false);
    }, 1500);
  }

  return (
    <article className="group relative min-w-0">
      <Link href={href} className="block">
        <div className="relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-linear-to-br from-zinc-900 via-zinc-950 to-black shadow-lg shadow-black/30">
          {/* Studio lighting */}
          <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.14),transparent_55%)]" />

          {image ? (
            <Image
              src={image}
              alt={name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              quality={90}
              className="relative z-10 object-contain p-5 transition-transform duration-500 group-hover:scale-[1.04] sm:p-7"
            />
          ) : (
            <div className="relative z-10 flex h-full flex-col items-center justify-center">
              <span className="text-4xl font-black tracking-tight text-white/10">
                KONG
              </span>
              <span className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-700">
                Image coming soon
              </span>
            </div>
          )}

          {/* Floor shadow */}
          {image && (
            <div className="pointer-events-none absolute bottom-7 left-1/2 z-0 h-6 w-2/3 -translate-x-1/2 rounded-[50%] bg-black/70 blur-xl" />
          )}

          {badge && (
            <span className="absolute left-3 top-3 z-20 rounded-sm bg-red-600 px-3 py-1 text-xs font-bold text-white">
              {badge}
            </span>
          )}

          <button
            type="button"
            aria-label={
              isWishlisted
                ? `Remove ${name} from wishlist`
                : `Add ${name} to wishlist`
            }
            className={`absolute right-3 top-3 z-20 rounded-full border bg-black/70 p-2 backdrop-blur transition ${
              isWishlisted
                ? "border-red-500 text-red-500"
                : "border-white/10 text-white hover:border-red-500 hover:text-red-500"
            }`}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();

              if (id) {
                toggleWishlist(id);
              }
            }}
          >
            <Heart
              size={18}
              fill={isWishlisted ? "currentColor" : "none"}
            />
          </button>
        </div>
      </Link>

      <div className="pt-5">
        <p className="text-xs font-bold tracking-[0.2em] text-red-500">
          {category}
        </p>

        <div className="mt-2 flex min-w-0 items-start justify-between gap-4">
          <Link href={href} className="min-w-0">
            <h3 className="wrap-break-words text-lg font-black transition-colors group-hover:text-red-500">
              {name}
            </h3>
          </Link>

          <button
            type="button"
            aria-label={`Add ${name} to cart`}
            disabled={price === null}
            className={`shrink-0 rounded-full border p-2 transition ${
              added
                ? "border-green-500 bg-green-500 text-white"
                : "border-white/10 text-white hover:border-red-500 hover:bg-red-600"
            } disabled:cursor-not-allowed disabled:opacity-40`}
            onClick={handleAddToCart}
          >
            {added ? <Check size={18} /> : <ShoppingBag size={18} />}
          </button>
        </div>

        <p className="mt-3 text-sm font-semibold text-zinc-400">
          {price !== null
            ? `₹${price.toLocaleString("en-IN")}`
            : "Price available soon"}
        </p>

        {added && (
          <p className="mt-2 text-xs font-bold text-green-400">
            +1 added to cart
          </p>
        )}
      </div>
    </article>
  );
}
