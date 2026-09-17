"use client";

import { ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart";

interface AddToCartButtonProps {
  productId: string;
  variantId?: string;
  variantLabel?: string;
  name: string;
  slug: string;
  price: number;
}

export function AddToCartButton({
  productId,
  variantId,
  variantLabel,
  name,
  slug,
  price,
}: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);

  function handleAddToCart() {
    addItem({
      productId,
      variantId,
      name,
      variantLabel,
      slug,
      price,
      quantity: 1,
    });
  }

  return (
    <Button type="button" className="flex-1" onClick={handleAddToCart}>
      <ShoppingBag className="mr-2" size={18} />
      Add to Cart
    </Button>
  );
}