"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";

import { WishlistButton } from "@/components/products/wishlist-button";
import { ProductPurchasePanel } from "@/components/products/product-purchase-panel";
import type { ProductVariant } from "@/components/products/variant-selector";

interface ProductImage {
    id: string;
    image_url: string;
    alt_text: string | null;
    image_type?: string | null;
    sort_order?: number | null;
    variant_id?: string | null;
}

interface ProductDetailInteractiveProps {
    productId: string;
    productName: string;
    shortDescription: string | null;
    slug: string;
    brandDisplayName: string | null;
    categoryName: string | null;
    basePrice: number | null;
    productSalePrice: number | null;
    productMrp: number | null;
    variants: ProductVariant[];
    images: ProductImage[];
    isBestseller: boolean | null;
    isNewLaunch: boolean | null;
    isLimitedEdition: boolean | null;
    productCode: string;
    goalTags: string[];
}

function formatPrice(price: number | null) {
    if (price === null) {
        return "Price available soon";
    }

    return `₹${price.toLocaleString("en-IN")}`;
}

export function ProductDetailInteractive({
    productId,
    productName,
    shortDescription,
    slug,
    brandDisplayName,
    categoryName,
    basePrice,
    productSalePrice,
    productMrp,
    variants,
    images,
    isBestseller,
    isNewLaunch,
    isLimitedEdition,
    productCode,
    goalTags,
}: ProductDetailInteractiveProps) {
    const defaultVariant =
        variants.find((variant) => variant.is_default) ??
        variants[0] ??
        null;

    const [selectedVariantId, setSelectedVariantId] =
        useState<string | null>(
            defaultVariant?.id ?? null
        );

    const selectedVariant =
        variants.find(
            (variant) => variant.id === selectedVariantId
        ) ?? null;

    const selectedPrice =
        selectedVariant?.sale_price ??
        selectedVariant?.mrp ??
        basePrice;

    const selectedMrp =
        selectedVariant?.mrp ??
        productMrp;

    const hasDiscount =
        selectedPrice !== null &&
        selectedMrp !== null &&
        selectedPrice < selectedMrp;

    const selectedVariantAvailable =
        selectedVariant !== null &&
        typeof selectedVariant.stock_qty === "number" &&
        selectedVariant.stock_qty > 0;

    const hasConfiguredInventory =
        selectedVariant?.stock_qty !== null &&
        selectedVariant?.stock_qty !== undefined;

    return (
        <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(420px,0.92fr)] lg:gap-14 xl:gap-20">
            {/* ==================================================
                PRODUCT MEDIA + PURCHASE
            ================================================== */}
            <div className="min-w-0">
                <ProductPurchasePanel
                    productId={productId}
                    productName={productName}
                    slug={slug}
                    basePrice={basePrice ?? 0}
                    variants={variants}
                    images={images}
                    selectedVariantId={selectedVariantId}
                    onVariantChange={setSelectedVariantId}
                />
            </div>

            {/* ==================================================
                PRODUCT INFORMATION
            ================================================== */}
            <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
                {/* Category + status */}
                <div className="flex flex-wrap items-center gap-2">
                    <span className="kong-eyebrow rounded-full bg-[var(--kong-plum)] px-3 py-2 text-[var(--kong-porcelain)]">
                        {categoryName ?? "Kong Nutrition"}
                    </span>

                    {isBestseller && (
                        <span className="kong-eyebrow rounded-full border border-[var(--kong-copper)]/30 bg-[var(--kong-copper)]/10 px-3 py-2 text-[var(--kong-copper-dark)]">
                            Bestseller
                        </span>
                    )}

                    {isNewLaunch && (
                        <span className="kong-eyebrow rounded-full border border-[var(--kong-plum)]/15 bg-white/60 px-3 py-2 text-[var(--kong-plum)]">
                            New
                        </span>
                    )}

                    {isLimitedEdition && (
                        <span className="kong-eyebrow rounded-full border border-[var(--kong-plum)]/15 bg-white/60 px-3 py-2 text-[var(--kong-plum)]">
                            Limited
                        </span>
                    )}
                </div>

                {/* Product heading */}
                <div className="mt-6">
                    <h1 className="kong-display max-w-3xl text-4xl leading-[0.98] text-[var(--kong-plum)] sm:text-5xl lg:text-6xl xl:text-7xl">
                        {productName}
                    </h1>

                    {shortDescription && (
                        <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--kong-ink-soft)] sm:text-lg">
                            {shortDescription}
                        </p>
                    )}

                    {brandDisplayName && (
                        <p className="mt-5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[var(--kong-muted)]">
                            {brandDisplayName}
                        </p>
                    )}
                </div>

                {/* Price */}
                <div className="mt-8 flex flex-wrap items-end justify-between gap-5 border-y border-[var(--border-subtle)] py-6">
                    <div>
                        <p className="kong-eyebrow text-[var(--kong-muted)]">
                            {selectedVariant
                                ? "Selected format"
                                : "Starting from"}
                        </p>

                        <div className="mt-2 flex flex-wrap items-baseline gap-3">
                            <span
                                key={
                                    selectedVariantId ??
                                    "base-price"
                                }
                                className="kong-price text-3xl text-[var(--kong-plum)] sm:text-4xl"
                            >
                                {formatPrice(selectedPrice)}
                            </span>

                            {hasDiscount &&
                                selectedMrp !== null ? (
                                <span className="text-base text-[var(--kong-muted)] line-through">
                                    {formatPrice(selectedMrp)}
                                </span>
                            ) : null}
                        </div>

                        {selectedVariant ? (
                            <p className="mt-2 text-xs font-medium text-[var(--kong-muted)]">
                                {[
                                    selectedVariant.flavour,
                                    selectedVariant.size_weight,
                                ]
                                    .filter(Boolean)
                                    .join(" · ")}
                            </p>
                        ) : null}
                    </div>

                    <WishlistButton
                        productId={productId}
                        productName={productName}
                    />
                </div>

                {/* Product availability */}
                <div className="mt-6 rounded-[18px] border border-[var(--border-subtle)] bg-white/55 px-5 py-4">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <p className="kong-eyebrow text-[var(--kong-muted)]">
                                Availability
                            </p>

                            <p className="mt-1 text-sm font-semibold text-[var(--kong-ink-soft)]">
                                {selectedVariant
                                    ? selectedVariantAvailable
                                        ? "Available to order"
                                        : "Currently out of stock"
                                    : "Select a format"}
                            </p>
                        </div>

                        {selectedVariant && (
                            <span
                                className={`rounded-full px-3 py-1.5 font-mono text-[0.58rem] font-semibold tracking-[0.08em] ${selectedVariantAvailable
                                    ? "bg-[var(--kong-success)]/10 text-[var(--kong-success)]"
                                    : "bg-[var(--kong-error)]/10 text-[var(--kong-error)]"
                                    }`}
                            >
                                {hasConfiguredInventory
                                    ? selectedVariantAvailable
                                        ? "IN STOCK"
                                        : "OUT OF STOCK"
                                    : "UNCONFIRMED"}
                            </span>
                        )}
                    </div>
                </div>

                {/* No-variant product action */}
                {variants.length === 0 && (
                    <div className="mt-6 rounded-[18px] border border-[var(--border-subtle)] bg-white/55 px-5 py-4">
                        <p className="text-sm font-semibold text-[var(--kong-ink-soft)]">
                            Availability is not confirmed for this product.
                        </p>
                        <p className="mt-1 text-sm text-[var(--kong-muted)]">
                            This product cannot be added to your cart until inventory is configured.
                        </p>
                    </div>
                )}

                {/* Product facts */}
                <div className="mt-8 grid grid-cols-2 gap-3">
                    <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-white/55 p-4">
                        <p className="kong-eyebrow text-[var(--kong-muted)]">
                            Product code
                        </p>

                        <p className="mt-2 break-all font-mono text-xs font-medium text-[var(--kong-plum)]">
                            {productCode}
                        </p>
                    </div>

                    <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-white/55 p-4">
                        <p className="kong-eyebrow text-[var(--kong-muted)]">
                            Product format
                        </p>

                        <p className="mt-2 text-sm font-semibold leading-5 text-[var(--kong-ink-soft)]">
                            {selectedVariant
                                ? [
                                    selectedVariant.flavour,
                                    selectedVariant.size_weight,
                                ]
                                    .filter(Boolean)
                                    .join(" · ") ||
                                "Standard"
                                : "Select a format"}
                        </p>
                    </div>
                </div>

                {/* Goals */}
                {goalTags.length > 0 && (
                    <div className="mt-8">
                        <p className="kong-eyebrow text-[var(--kong-muted)]">
                            Designed around
                        </p>

                        <div className="mt-3 flex flex-wrap gap-2">
                            {goalTags.map((goal) => (
                                <span
                                    key={goal}
                                    className="rounded-full border border-[var(--border-medium)] bg-white/55 px-4 py-2.5 text-sm font-semibold text-[var(--kong-plum)] transition-colors hover:border-[var(--kong-copper)]"
                                >
                                    {goal}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}