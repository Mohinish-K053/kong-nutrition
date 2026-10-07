"use client";

import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    Check,
    Heart,
    ShoppingBag,
} from "lucide-react";
import { useState } from "react";

import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";

type ProductVariant = {
    id: string;
    sku: string;
    flavour: string | null;
    size_weight: string | null;
    servings: number | null;
    mrp: number | null;
    sale_price: number | null;
    stock_qty: number | null;
    is_default: boolean | null;
};

export interface ProductCardProps {
    id: string;
    name: string;
    category?: string | null;
    price: number;
    mrp?: number | null;
    image?: string | null;
    href: string;
    badge?: string | null;
    variants?: ProductVariant[];
    hasConfiguredInventory?: boolean;
    hasAvailableVariant?: boolean;
    discountPercentage?: number;
}

function isSupabaseStorageImage(
    image?: string | null
) {
    return Boolean(
        image?.includes(
            ".supabase.co/storage/v1/object/public/"
        )
    );
}

export function ProductCard({
    id,
    name,
    category,
    price,
    mrp,
    image,
    href,
    badge,
    variants = [],
    hasConfiguredInventory = false,
    hasAvailableVariant = false,
    discountPercentage = 0,
}: ProductCardProps) {
    const addItem = useCartStore(
        (state) => state.addItem
    );

    const wishlistIds = useWishlistStore(
        (state) => state.productIds
    );

    const toggleWishlist = useWishlistStore(
        (state) => state.toggle
    );

    const [added, setAdded] = useState(false);

    const isWishlisted =
        wishlistIds.includes(id);

    const defaultVariant =
        variants.find(
            (variant) => variant.is_default
        ) ??
        variants[0] ??
        null;

    const displaySize =
        defaultVariant?.size_weight ?? null;

    const displayFlavour =
        defaultVariant?.flavour ?? null;

    const displayServings =
        defaultVariant?.servings ?? null;

    const hasVariants =
        variants.length > 0;

    const hasMultipleFormats =
        variants.length > 1;

    /*
     * INVENTORY STATE
     *
     * Important:
     *
     * 1. No variants = inventory not configured.
     * 2. Any variant with NULL stock = inventory not configured.
     * 3. Variants with stock 0 are unavailable.
     * 4. At least one variant with stock > 0 = available.
     *
     * We intentionally do not trust a missing/undefined prop
     * as proof that a product is purchasable.
     */

    const hasAnyUnknownStock =
        hasVariants &&
        variants.some(
            (variant) =>
                variant.stock_qty === null
        );

    const hasAnyPositiveStock =
        variants.some(
            (variant) =>
                typeof variant.stock_qty ===
                    "number" &&
                variant.stock_qty > 0
        );

    const hasAnyConfiguredStock =
        variants.some(
            (variant) =>
                typeof variant.stock_qty ===
                "number"
        );

    const isInventoryUnconfirmed =
        !hasVariants ||
        hasAnyUnknownStock ||
        (!hasConfiguredInventory &&
            !hasAnyConfiguredStock);

    const isOutOfStock =
        hasVariants &&
        !hasAnyUnknownStock &&
        hasAnyConfiguredStock &&
        !hasAnyPositiveStock;

    const isAvailable =
        hasVariants &&
        !isInventoryUnconfirmed &&
        !isOutOfStock &&
        hasAnyPositiveStock &&
        hasAvailableVariant;

    const defaultVariantPrice =
        defaultVariant?.sale_price ??
        defaultVariant?.mrp ??
        price;

    const usesDirectSupabaseImage =
        isSupabaseStorageImage(image);

    function handleWishlist(
        event: React.MouseEvent<HTMLButtonElement>
    ) {
        event.preventDefault();
        event.stopPropagation();

        toggleWishlist(id);
    }

    function handleAddToCart(
        event: React.MouseEvent<HTMLButtonElement>
    ) {
        event.preventDefault();
        event.stopPropagation();

        /*
         * Never allow the card to add an item unless:
         *
         * - a real variant exists
         * - inventory is configured
         * - the selected variant has positive stock
         */
        if (
            !isAvailable ||
            !defaultVariant ||
            typeof defaultVariant.stock_qty !==
                "number" ||
            defaultVariant.stock_qty <= 0
        ) {
            return;
        }

        addItem({
            productId: id,
            variantId: defaultVariant.id,
            variantLabel: [
                defaultVariant.flavour,
                defaultVariant.size_weight,
            ]
                .filter(Boolean)
                .join(" · "),
            name,
            slug:
                href.split("/").pop() ?? "",
            price: Number(
                defaultVariantPrice
            ),
            quantity: 1,
            image: image ?? undefined,
        });

        setAdded(true);

        window.setTimeout(() => {
            setAdded(false);
        }, 1400);
    }

    return (
        <article className="group relative min-w-0">
            {/* PRODUCT VISUAL */}
            <Link
                href={href}
                className="block"
                aria-label={`View ${name}`}
            >
                <div className="relative aspect-square overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-[var(--kong-stone-light)] shadow-[var(--shadow-soft)] transition-[transform,box-shadow,border-color] duration-300 ease-out group-hover:-translate-y-1 group-hover:border-[var(--kong-copper)]/30 group-hover:shadow-[var(--shadow-medium)]">
                    {/* Studio light */}
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(255,255,255,0.96),transparent_60%)]" />

                    {/* Copper atmosphere */}
                    <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[var(--kong-copper)] opacity-[0.07] blur-3xl transition-opacity duration-300 group-hover:opacity-[0.13]" />

                    {/* Plum atmosphere */}
                    <div className="pointer-events-none absolute -bottom-20 -left-16 h-40 w-40 rounded-full bg-[var(--kong-plum)] opacity-[0.035] blur-3xl" />

                    {image ? (
                        usesDirectSupabaseImage ? (
                            // Public Supabase Storage images bypass
                            // Next's optimizer because those remote
                            // optimizer requests were timing out.
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={image}
                                alt={name}
                                loading="lazy"
                                decoding="async"
                                className="relative z-10 h-full w-full object-contain p-5 transition-transform duration-500 ease-out group-hover:scale-[1.035] sm:p-7"
                            />
                        ) : (
                            <Image
                                src={image}
                                alt={name}
                                fill
                                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                quality={85}
                                className="relative z-10 object-contain p-5 transition-transform duration-500 ease-out group-hover:scale-[1.035] sm:p-7"
                            />
                        )
                    ) : (
                        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
                            <span className="font-display text-4xl font-semibold tracking-[-0.06em] text-[var(--kong-plum)]/10">
                                KONG
                            </span>

                            <span className="mt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--kong-muted)]">
                                Image coming soon
                            </span>
                        </div>
                    )}

                    {/* Product floor */}
                    {image ? (
                        <div className="pointer-events-none absolute bottom-8 left-1/2 z-0 h-5 w-[58%] -translate-x-1/2 rounded-[50%] bg-[var(--kong-plum)]/15 blur-xl transition-all duration-300 group-hover:w-[52%] group-hover:bg-[var(--kong-plum)]/20" />
                    ) : null}

                    {/* Badge */}
                    {badge ? (
                        <span className="absolute left-4 top-4 z-20 rounded-full border border-[var(--kong-copper)]/30 bg-[rgba(245,241,234,0.9)] px-3 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-[var(--kong-plum)] backdrop-blur-md">
                            {badge}
                        </span>
                    ) : null}

                    {/* Inventory state */}
                    {isOutOfStock ? (
                        <span className="absolute bottom-4 left-4 z-20 rounded-full border border-[var(--kong-plum)]/15 bg-[rgba(245,241,234,0.94)] px-3 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-[var(--kong-plum)] backdrop-blur-md">
                            OUT OF STOCK
                        </span>
                    ) : isInventoryUnconfirmed ? (
                        <span className="absolute bottom-4 left-4 z-20 rounded-full border border-[var(--kong-copper)]/25 bg-[rgba(245,241,234,0.94)] px-3 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-[var(--kong-copper-dark)] backdrop-blur-md">
                            AVAILABILITY UNCONFIRMED
                        </span>
                    ) : null}

                    {/* Discount */}
                    {discountPercentage > 0 ? (
                        <span className="absolute bottom-4 right-4 z-20 rounded-full bg-[var(--kong-plum)] px-3 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-[var(--kong-porcelain)] shadow-[0_8px_20px_rgba(53,30,41,0.14)]">
                            {discountPercentage}% OFF
                        </span>
                    ) : null}

                    {/* Wishlist */}
                    <button
                        type="button"
                        aria-label={
                            isWishlisted
                                ? `Remove ${name} from wishlist`
                                : `Add ${name} to wishlist`
                        }
                        aria-pressed={isWishlisted}
                        onClick={handleWishlist}
                        className={`absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-[transform,background-color,border-color,color,box-shadow] duration-200 ${
                            isWishlisted
                                ? "border-[var(--kong-plum)] bg-[var(--kong-plum)] text-[var(--kong-porcelain)] shadow-[0_8px_24px_rgba(53,30,41,0.16)]"
                                : "border-[var(--border-subtle)] bg-[rgba(245,241,234,0.84)] text-[var(--kong-plum)] hover:-translate-y-0.5 hover:border-[var(--kong-copper)] hover:bg-[var(--kong-porcelain)] hover:text-[var(--kong-copper)]"
                        }`}
                    >
                        <Heart
                            size={17}
                            strokeWidth={1.7}
                            fill={
                                isWishlisted
                                    ? "currentColor"
                                    : "none"
                            }
                        />
                    </button>
                </div>
            </Link>

            {/* PRODUCT INFORMATION */}
            <div className="pt-5">
                <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                        <p className="truncate font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--kong-copper)]">
                            {category ??
                                "KONG NUTRITION"}
                        </p>

                        <Link
                            href={href}
                            className="block"
                        >
                            <h3 className="mt-1.5 line-clamp-2 font-display text-[1.08rem] font-semibold leading-[1.18] tracking-[-0.035em] text-[var(--kong-plum)] transition-colors duration-200 group-hover:text-[var(--kong-copper-dark)] sm:text-[1.12rem]">
                                {name}
                            </h3>
                        </Link>

                        {(displaySize ||
                            displayFlavour ||
                            displayServings) && (
                            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                                {displaySize ? (
                                    <span className="text-xs text-[var(--kong-muted)]">
                                        {displaySize}
                                    </span>
                                ) : null}

                                {displayFlavour ? (
                                    <>
                                        {displaySize ? (
                                            <span className="text-[var(--kong-stone-dark)]">
                                                ·
                                            </span>
                                        ) : null}

                                        <span className="text-xs text-[var(--kong-muted)]">
                                            {displayFlavour}
                                        </span>
                                    </>
                                ) : null}

                                {displayServings ? (
                                    <>
                                        <span className="text-[var(--kong-stone-dark)]">
                                            ·
                                        </span>

                                        <span className="text-xs text-[var(--kong-muted)]">
                                            {
                                                displayServings
                                            }{" "}
                                            servings
                                        </span>
                                    </>
                                ) : null}
                            </div>
                        )}

                        <div className="mt-3 flex flex-wrap items-baseline gap-2">
                            <p className="font-display text-base font-semibold tracking-[-0.025em] text-[var(--kong-ink)]">
                                ₹
                                {Number(
                                    defaultVariantPrice
                                ).toLocaleString(
                                    "en-IN"
                                )}
                            </p>

                            {typeof mrp ===
                                "number" &&
                            mrp >
                                defaultVariantPrice ? (
                                <p className="text-xs text-[var(--kong-muted)] line-through">
                                    ₹
                                    {mrp.toLocaleString(
                                        "en-IN"
                                    )}
                                </p>
                            ) : null}
                        </div>

                        {discountPercentage >
                            0 ? (
                            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--kong-copper-dark)]">
                                Save{" "}
                                {
                                    discountPercentage
                                }
                                %
                            </p>
                        ) : null}

                        <p className="mt-2 font-mono text-[9px] font-medium uppercase tracking-[0.08em]">
                            {isOutOfStock ? (
                                <span className="text-[var(--kong-error)]">
                                    Currently unavailable
                                </span>
                            ) : isInventoryUnconfirmed ? (
                                <span className="text-[var(--kong-muted)]">
                                    Availability unconfirmed
                                </span>
                            ) : (
                                <span className="text-[var(--kong-success)]">
                                    Available to order
                                </span>
                            )}
                        </p>

                        {added ? (
                            <p className="mt-2 flex items-center gap-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.08em] text-[var(--kong-success)]">
                                <Check
                                    size={12}
                                />
                                Added to cart
                            </p>
                        ) : null}
                    </div>

                    {/* ACTION */}
                    {isInventoryUnconfirmed ? (
                        <span className="mt-4 inline-flex h-11 shrink-0 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--kong-stone-light)] px-4 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--kong-muted)]">
                            Unavailable
                        </span>
                    ) : isOutOfStock ? (
                        <span className="mt-4 inline-flex h-11 shrink-0 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--kong-stone-light)] px-4 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--kong-muted)]">
                            Out of stock
                        </span>
                    ) : hasMultipleFormats ? (
                        <Link
                            href={href}
                            aria-label={`Choose options for ${name}`}
                            className="mt-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] text-[var(--kong-plum)] shadow-[0_6px_18px_rgba(41,37,38,0.06)] transition-[transform,background-color,border-color,color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[var(--kong-copper)] hover:bg-white hover:text-[var(--kong-copper-dark)] hover:shadow-[0_10px_26px_rgba(41,37,38,0.1)]"
                        >
                            <ArrowRight
                                size={17}
                                strokeWidth={1.7}
                            />
                        </Link>
                    ) : (
                        <button
                            type="button"
                            aria-label={
                                added
                                    ? `${name} added to cart`
                                    : `Add ${name} to cart`
                            }
                            aria-pressed={added}
                            onClick={
                                handleAddToCart
                            }
                            disabled={
                                !isAvailable ||
                                !defaultVariant
                            }
                            className={`mt-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border shadow-[0_6px_18px_rgba(41,37,38,0.06)] transition-[transform,background-color,border-color,color,box-shadow] duration-200 ${
                                added
                                    ? "border-[var(--kong-plum)] bg-[var(--kong-plum)] text-[var(--kong-porcelain)] shadow-[0_10px_26px_rgba(53,30,41,0.18)]"
                                    : "border-[var(--border-subtle)] bg-[var(--kong-porcelain)] text-[var(--kong-plum)] hover:-translate-y-0.5 hover:border-[var(--kong-copper)] hover:bg-white hover:text-[var(--kong-copper-dark)] hover:shadow-[0_10px_26px_rgba(41,37,38,0.1)]"
                            } disabled:cursor-not-allowed disabled:opacity-40`}
                        >
                            {added ? (
                                <Check
                                    size={18}
                                    strokeWidth={1.9}
                                />
                            ) : (
                                <ShoppingBag
                                    size={18}
                                    strokeWidth={1.7}
                                />
                            )}
                        </button>
                    )}
                </div>

                {/* Editorial rule */}
                <div className="mt-5 h-px w-full bg-[var(--border-subtle)] transition-colors duration-300 group-hover:bg-[var(--kong-copper)]/30" />
            </div>
        </article>
    );
}