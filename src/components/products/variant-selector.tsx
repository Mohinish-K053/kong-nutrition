"use client";

import { useState } from "react";

import { AddToCartButton } from "@/components/products/add-to-cart-button";

export interface ProductVariant {
    id: string;
    sku: string;
    flavour: string | null;
    size_weight: string | null;
    servings: number | null;
    mrp: number;
    sale_price: number | null;
    stock_qty: number | null;
    is_default: boolean | null;
}

interface VariantSelectorProps {
    productId: string;
    productName: string;
    slug: string;
    basePrice: number;
    variants: ProductVariant[];
}

export function VariantSelector({
    productId,
    productName,
    slug,
    basePrice,
    variants,
}: VariantSelectorProps) {
    const defaultVariant =
        variants.find((variant) => variant.is_default) ?? variants[0] ?? null;

    const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
        defaultVariant?.id ?? null
    );

    const selectedVariant =
        variants.find((variant) => variant.id === selectedVariantId) ?? null;

    const selectedPrice =
        selectedVariant?.sale_price ??
        selectedVariant?.mrp ??
        basePrice;

    if (variants.length === 0) {
        return (
            <AddToCartButton
                productId={productId}
                name={productName}
                slug={slug}
                price={basePrice}
            />
        );
    }

    return (
        <div className="w-full">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                Select Variant
            </p>

            <div className="mt-3 grid gap-3">
                {variants.map((variant) => {
                    const isSelected = variant.id === selectedVariantId;
                    const variantPrice = variant.sale_price ?? variant.mrp;

                    return (
                        <button
                            key={variant.id}
                            type="button"
                            onClick={() => setSelectedVariantId(variant.id)}
                            className={`flex w-full items-center justify-between gap-4 border p-4 text-left transition ${
                                isSelected
                                    ? "border-red-500 bg-red-500/10"
                                    : "border-white/10 bg-zinc-950 hover:border-white/30"
                            }`}
                        >
                            <div>
                                <p className="font-bold text-white">
                                    {variant.flavour || "Standard"}
                                </p>

                                <div className="mt-1 flex flex-wrap gap-3 text-sm text-zinc-400">
                                    {variant.size_weight && (
                                        <span>{variant.size_weight}</span>
                                    )}

                                    {variant.servings && (
                                        <span>{variant.servings} servings</span>
                                    )}
                                </div>
                            </div>

                            <div className="text-right">
                                <p className="font-bold text-white">
                                    ₹{variantPrice.toLocaleString("en-IN")}
                                </p>

                                <p className="mt-1 text-xs text-zinc-500">
                                    {isSelected ? "Selected" : "Select"}
                                </p>
                            </div>
                        </button>
                    );
                })}
            </div>

            {selectedVariant && (
                <div className="mt-5">
                    <AddToCartButton
                        productId={productId}
                        variantId={selectedVariant.id}
                        variantLabel={[
                            selectedVariant.flavour,
                            selectedVariant.size_weight,
                        ]
                            .filter(Boolean)
                            .join(" · ")}
                        name={productName}
                        slug={slug}
                        price={selectedPrice}
                    />
                </div>
            )}
        </div>
    );
}