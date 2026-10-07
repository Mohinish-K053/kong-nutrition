"use client";

import { Check, ChevronDown } from "lucide-react";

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
    selectedVariantId: string | null;
    onVariantChange: (variantId: string) => void;
    image?: string;
}

export function VariantSelector({
    productId,
    productName,
    slug,
    basePrice,
    variants,
    selectedVariantId,
    onVariantChange,
    image,
}: VariantSelectorProps) {
    const selectedVariant =
        variants.find(
            (variant) => variant.id === selectedVariantId
        ) ?? null;

    const selectedVariantAvailable =
        selectedVariant !== null &&
        typeof selectedVariant.stock_qty === "number" &&
        selectedVariant.stock_qty > 0;

    const selectedPrice =
        selectedVariant?.sale_price ??
        selectedVariant?.mrp ??
        basePrice;

    if (variants.length === 0) {
        return (
            <div className="rounded-[18px] border border-[var(--border-subtle)] bg-white/55 px-5 py-4">
                <p className="text-sm font-semibold text-[var(--kong-ink-soft)]">
                    Availability is not confirmed for this product.
                </p>
                <p className="mt-1 text-sm text-[var(--kong-muted)]">
                    This product cannot be added to your cart until inventory is configured.
                </p>
            </div>
        );
    }

    return (
        <div className="w-full">
            {/* ======================================================
                HEADER
            ====================================================== */}
            <div className="flex items-end justify-between gap-4">
                <div>
                    <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                        Select format
                    </p>

                    <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.035em] text-[var(--kong-plum)]">
                        Choose your variant
                    </h3>
                </div>

                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] px-3 py-1.5 font-mono text-[0.56rem] tracking-[0.1em] text-[var(--kong-muted)]">
                    {variants.length}{" "}
                    {variants.length === 1
                        ? "OPTION"
                        : "OPTIONS"}
                </span>
            </div>

            {/* ======================================================
                VARIANT OPTIONS
            ====================================================== */}
            <div className="mt-5 grid gap-3">
                {variants.map((variant) => {
                    const isOutOfStock =
                        typeof variant.stock_qty !== "number" ||
                        variant.stock_qty <= 0;

                    const isInventoryConfigured =
                        typeof variant.stock_qty === "number";

                    const isSelected =
                        variant.id === selectedVariantId;

                    const variantPrice =
                        variant.sale_price ?? variant.mrp;

                    const variantName =
                        variant.flavour || "Standard";

                    const hasDiscount =
                        variant.sale_price !== null &&
                        variant.mrp > variant.sale_price;

                    return (
                        <button
                            key={variant.id}
                            type="button"
                            disabled={isOutOfStock}
                            onClick={() => {
                                if (!isOutOfStock) {
                                    onVariantChange(
                                        variant.id
                                    );
                                }
                            }}
                            aria-pressed={isSelected}
                            aria-label={
                                isOutOfStock
                                    ? `${variantName} ${variant.size_weight ??
                                    ""
                                    } — out of stock`
                                    : `${variantName} ${variant.size_weight ??
                                    ""
                                    }`
                            }
                            className={`group relative w-full overflow-hidden rounded-[20px] border p-4 text-left transition-[transform,border-color,background-color,box-shadow] duration-300 sm:p-5 ${isOutOfStock
                                ? "cursor-not-allowed border-[var(--border-subtle)] bg-[var(--kong-stone-light)]/50 opacity-55"
                                : isSelected
                                    ? "border-[var(--kong-plum)] bg-[var(--kong-porcelain)] shadow-[0_12px_30px_rgba(53,30,41,0.09)]"
                                    : "border-[var(--border-subtle)] bg-white/35 hover:-translate-y-0.5 hover:border-[var(--kong-copper)]/60 hover:bg-white/60"
                                }`}
                        >
                            {/* Active rail */}
                            <span
                                className={`absolute bottom-0 left-0 top-0 w-[3px] transition-opacity duration-300 ${isSelected
                                    ? "bg-[var(--kong-copper)] opacity-100"
                                    : "opacity-0"
                                    }`}
                            />

                            <div className="flex items-center justify-between gap-4">
                                <div className="flex min-w-0 items-start gap-4">
                                    <div className="min-w-0">
                                        <p
                                            className={`font-display text-base font-semibold tracking-[-0.025em] ${isSelected
                                                ? "text-[var(--kong-plum)]"
                                                : "text-[var(--kong-ink)] group-hover:text-[var(--kong-plum)]"
                                                }`}
                                        >
                                            {variantName}
                                        </p>

                                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
                                            {variant.size_weight ? (
                                                <span className="font-mono text-[0.6rem] tracking-[0.06em] text-[var(--kong-muted)]">
                                                    {variant.size_weight}
                                                </span>
                                            ) : null}

                                            {variant.servings ? (
                                                <span className="font-mono text-[0.6rem] tracking-[0.06em] text-[var(--kong-muted)]">
                                                    {variant.servings}{" "}
                                                    SERVINGS
                                                </span>
                                            ) : null}

                                            {isOutOfStock ? (
                                                <span className="font-mono text-[0.6rem] font-semibold tracking-[0.06em] text-[var(--kong-error)]">
                                                    OUT OF STOCK
                                                </span>
                                            ) : isInventoryConfigured ? (
                                                <span className="font-mono text-[0.6rem] tracking-[0.06em] text-[var(--kong-success)]">
                                                    IN STOCK
                                                </span>
                                            ) : (
                                                <span className="font-mono text-[0.6rem] tracking-[0.06em] text-[var(--kong-muted)]">
                                                    AVAILABILITY
                                                    UNCONFIRMED
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex shrink-0 items-center gap-3">
                                    <div className="text-right">
                                        <p className="kong-price text-base text-[var(--kong-plum)]">
                                            ₹
                                            {variantPrice.toLocaleString(
                                                "en-IN"
                                            )}
                                        </p>

                                        {hasDiscount ? (
                                            <p className="mt-1 text-[0.68rem] text-[var(--kong-muted)] line-through">
                                                ₹
                                                {variant.mrp.toLocaleString(
                                                    "en-IN"
                                                )}
                                            </p>
                                        ) : null}
                                    </div>

                                    <span
                                        className={`flex h-8 w-8 items-center justify-center rounded-full border transition-[background-color,border-color,color] duration-300 ${isSelected
                                            ? "border-[var(--kong-plum)] bg-[var(--kong-plum)] text-[var(--kong-porcelain)]"
                                            : "border-[var(--border-medium)] text-transparent group-hover:border-[var(--kong-copper)]"
                                            }`}
                                    >
                                        <Check
                                            size={14}
                                            strokeWidth={2}
                                        />
                                    </span>
                                </div>
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* ======================================================
                SELECTED SUMMARY
            ====================================================== */}
            {selectedVariant ? (
                <div className="mt-5 rounded-[20px] border border-[var(--border-subtle)] bg-[var(--kong-stone-light)]/70 p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                            <p className="kong-eyebrow text-[var(--kong-muted)]">
                                Your selection
                            </p>

                            <p className="mt-1.5 truncate font-display text-sm font-semibold text-[var(--kong-plum)]">
                                {[
                                    selectedVariant.flavour,
                                    selectedVariant.size_weight,
                                ]
                                    .filter(Boolean)
                                    .join(" · ") ||
                                    "Standard"}
                            </p>

                            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                                {selectedVariant.servings ? (
                                    <span className="font-mono text-[0.6rem] tracking-[0.06em] text-[var(--kong-muted)]">
                                        {selectedVariant.servings}{" "}
                                        SERVINGS
                                    </span>
                                ) : null}

                                {selectedVariant.stock_qty !==
                                    null ? (
                                    <span
                                        className={`font-mono text-[0.6rem] font-semibold tracking-[0.06em] ${selectedVariantAvailable
                                            ? "text-[var(--kong-success)]"
                                            : "text-[var(--kong-error)]"
                                            }`}
                                    >
                                        {selectedVariantAvailable
                                            ? "IN STOCK"
                                            : "OUT OF STOCK"}
                                    </span>
                                ) : (
                                    <span className="font-mono text-[0.6rem] tracking-[0.06em] text-[var(--kong-muted)]">
                                        AVAILABILITY UNCONFIRMED
                                    </span>
                                )}
                            </div>
                        </div>

                        <p className="kong-price shrink-0 text-lg text-[var(--kong-plum)]">
                            ₹
                            {selectedPrice.toLocaleString(
                                "en-IN"
                            )}
                        </p>
                    </div>
                </div>
            ) : null}

            {/* ======================================================
                ADD TO CART
            ====================================================== */}
            {selectedVariant && selectedVariantAvailable ? (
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
                        image={image}
                    />
                </div>
            ) : null}

            {!selectedVariantAvailable ? (
                <div className="mt-5 rounded-[20px] border border-[var(--border-subtle)] bg-[var(--kong-stone-light)]/70 p-4 text-center">
                    <p className="font-mono text-[0.62rem] font-semibold tracking-[0.08em] text-[var(--kong-error)]">
                        {selectedVariant
                            ? "SELECT AN AVAILABLE VARIANT TO CONTINUE"
                            : "SELECT A VARIANT TO CONTINUE"}
                    </p>
                </div>
            ) : null}

            <div className="mt-4 flex items-center justify-center gap-2 text-center text-[0.68rem] leading-5 text-[var(--kong-muted)]">
                <ChevronDown
                    size={13}
                    strokeWidth={1.5}
                    className="text-[var(--kong-copper-dark)]"
                />

                Select a format above to continue
            </div>
        </div>
    );
}
