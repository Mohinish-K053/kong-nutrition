"use client";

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

  function handleAddToCart(event: React.MouseEvent<HTMLButtonElement>) {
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
  const wishlistIds = useWishlistStore(
    (state) => state.productIds
  );

  const toggleWishlist = useWishlistStore(
    (state) => state.toggle
  );

  const isWishlisted =
    id ? wishlistIds.includes(id) : false;

  return (
    <article className="group relative">
      <Link href={href}>
        <div className="relative aspect-square overflow-hidden border border-white/10 bg-zinc-900">
          {image ? (
            <img
              src={image}
              alt={name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-linear-to-br from-zinc-800 to-black">
              <span className="text-center text-3xl font-black tracking-tight text-white/10">
                KONG
              </span>
            </div>
          )}

          {badge && (
            <span className="absolute left-3 top-3 bg-red-600 px-3 py-1 text-xs font-bold text-white">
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
            className={`absolute right-3 top-3 rounded-full border bg-black/60 p-2 backdrop-blur transition ${isWishlisted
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

        <div className="mt-2 flex-1 min-w-0 items-start justify-between gap-4">
          <Link href={href}>
            <h3 className="text-lg font-black transition-colors group-hover:text-red-500">
              {name}
            </h3>
          </Link>

          <button
            type="button"
            aria-label={`Add ${name} to cart`}
            disabled={price === null}
            className={`shrink-0 rounded-full border p-2 transition ${added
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