"use client";

import {
    Check,
    ShoppingBag,
} from "lucide-react";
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
    onAdded?: () => void;
}

export function AddToCartButton({
    productId,
    variantId,
    variantLabel,
    name,
    slug,
    price,
    image,
    onAdded,
}: AddToCartButtonProps) {
    const addItem =
        useCartStore(
            (state) => state.addItem
        );

    const [added, setAdded] =
        useState(false);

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

        onAdded?.();

        window.setTimeout(
            () => setAdded(false),
            1600
        );
    }

    return (
        <Button
            type="button"
            disabled={added}
            onClick={handleAddToCart}
            className="min-h-11 gap-2 rounded-full px-4 text-xs sm:px-5"
        >
            {added ? (
                <>
                    <Check
                        size={15}
                    />
                    Added
                </>
            ) : (
                <>
                    <ShoppingBag
                        size={15}
                    />
                    Add to Cart
                </>
            )}
        </Button>
    );
}