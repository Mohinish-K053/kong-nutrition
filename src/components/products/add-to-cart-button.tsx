"use client";

import { Check, ShoppingBag } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart";

interface AddToCartButtonProps {
  productId: string;
  variantId?: string;
  variantLabel?: string;
  name: string;
  slug: string;
  price: number;
  image?: string;
}

export function AddToCartButton({
  productId,
  variantId,
  variantLabel,
  name,
  slug,
  price,
  image,
}: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);

  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    addItem({
      productId,
      variantId,
      name,
      variantLabel,
      slug,
      price,
      quantity: 1,
      image,
    });

    setAdded(true);

    window.setTimeout(() => {
      setAdded(false);
    }, 1600);
  }

  return (
    <Button
      type="button"
      className={`group relative flex min-h-14 flex-1 overflow-hidden rounded-full border px-6 font-display text-base font-semibold tracking-[-0.015em] transition-all duration-300 !text-[var(--kong-porcelain)] ${
        added
          ? "border-[var(--kong-success)] bg-[var(--kong-success)] hover:bg-[var(--kong-success)]"
          : "border-[var(--kong-plum)] bg-[var(--kong-plum)] hover:bg-[var(--kong-plum-soft)] hover:shadow-[0_14px_35px_rgba(53,30,41,0.18)]"
      }`}
      onClick={handleAddToCart}
    >
      <span className="absolute inset-0 bg-[linear-gradient(110deg,transparent_20%,rgba(255,255,255,0.08)_50%,transparent_80%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <span className="relative flex items-center justify-center !text-[var(--kong-porcelain)]">
        {added ? (
          <>
            <Check
              className="mr-2"
              size={18}
              strokeWidth={2}
            />
            Added to Cart
          </>
        ) : (
          <>
            <ShoppingBag
              className="mr-2 transition-transform duration-300 group-hover:-translate-y-0.5"
              size={18}
              strokeWidth={1.8}
            />
            Add to Cart
          </>
        )}
      </span>
    </Button>
  );
}