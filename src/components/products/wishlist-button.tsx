"use client";

import { Heart } from "lucide-react";

import { useWishlistStore } from "@/store/wishlist";

interface WishlistButtonProps {
  productId: string;
  productName: string;
}

export function WishlistButton({
  productId,
  productName,
}: WishlistButtonProps) {
  const wishlistIds = useWishlistStore(
    (state) => state.productIds
  );

  const toggleWishlist = useWishlistStore(
    (state) => state.toggle
  );

  const isWishlisted = wishlistIds.includes(productId);

  return (
    <button
      type="button"
      aria-label={
        isWishlisted
          ? `Remove ${productName} from wishlist`
          : `Add ${productName} to wishlist`
      }
      onClick={() => toggleWishlist(productId)}
      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md border transition ${
        isWishlisted
          ? "border-red-500 bg-red-500/10 text-red-500"
          : "border-white/10 bg-transparent text-white hover:border-red-500 hover:text-red-500"
      }`}
    >
      <Heart
        size={21}
        fill={isWishlisted ? "currentColor" : "none"}
      />
    </button>
  );
}