"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";

import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";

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

    const isWishlisted = id
        ? wishlistIds.includes(id)
        : false;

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
            image,
        });

        setAdded(true);

        window.setTimeout(() => {
            setAdded(false);
        }, 1500);
    }

    function handleWishlist(
        event: React.MouseEvent<HTMLButtonElement>
    ) {
        event.preventDefault();
        event.stopPropagation();

        if (id) {
            toggleWishlist(id);
        }
    }

    return (
        <article className="group relative min-w-0">
            {/* PRODUCT VISUAL */}
            <Link
                href={href}
                className="block"
                aria-label={`View ${name}`}
            >
                <div className="relative aspect-square overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-[var(--kong-stone-light)] shadow-[var(--shadow-soft)] transition-[transform,box-shadow,border-color] duration-500 group-hover:-translate-y-1 group-hover:border-[var(--kong-copper)]/30 group-hover:shadow-[var(--shadow-medium)]">
                    {/* Studio light */}
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(255,255,255,0.96),transparent_60%)]" />

                    {/* Copper atmosphere */}
                    <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[var(--kong-copper)] opacity-[0.07] blur-3xl transition-opacity duration-500 group-hover:opacity-[0.14]" />

                    {/* Plum atmosphere */}
                    <div className="pointer-events-none absolute -bottom-20 -left-16 h-40 w-40 rounded-full bg-[var(--kong-plum)] opacity-[0.035] blur-3xl" />

                    {image ? (
                        <Image
                            src={image}
                            alt={name}
                            fill
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                            quality={90}
                            className="relative z-10 object-contain p-5 transition-transform duration-700 ease-out group-hover:scale-[1.045] sm:p-7"
                        />
                    ) : (
                        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
                            <span className="font-display text-4xl font-semibold tracking-[-0.06em] text-[var(--kong-plum)]/10">
                                KONG
                            </span>

                            <span className="kong-eyebrow mt-3 text-[var(--kong-muted)]">
                                IMAGE COMING SOON
                            </span>
                        </div>
                    )}

                    {/* Product floor */}
                    {image ? (
                        <div className="pointer-events-none absolute bottom-8 left-1/2 z-0 h-5 w-[58%] -translate-x-1/2 rounded-[50%] bg-[var(--kong-plum)]/15 blur-xl transition-all duration-500 group-hover:w-[52%] group-hover:bg-[var(--kong-plum)]/20" />
                    ) : null}

                    {/* Badge */}
                    {badge ? (
                        <span className="absolute left-4 top-4 z-20 rounded-full border border-[var(--kong-copper)]/30 bg-[rgba(245,241,234,0.9)] px-3 py-1.5 font-mono text-[0.6rem] font-medium uppercase tracking-[0.1em] text-[var(--kong-plum)] backdrop-blur-md">
                            {badge}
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
                        className={`absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-[transform,background-color,border-color,color,box-shadow] duration-300 ${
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

                    {/* Desktop hover label */}
                    <div className="pointer-events-none absolute bottom-4 left-4 z-20 hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:block">
                        <span className="rounded-full bg-[rgba(53,30,41,0.9)] px-3 py-1.5 font-mono text-[0.56rem] tracking-[0.12em] text-[var(--kong-porcelain)] backdrop-blur-md">
                            VIEW PRODUCT
                        </span>
                    </div>
                </div>
            </Link>

            {/* PRODUCT INFORMATION */}
            <div className="pt-5">
                <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                        {/* Category */}
                        <Link href={href}>
                            <p className="kong-eyebrow truncate text-[var(--kong-copper)] transition-colors duration-300 hover:text-[var(--kong-plum)]">
                                {category}
                            </p>
                        </Link>

                        {/* Product name */}
                        <Link
                            href={href}
                            className="block"
                        >
                            <h3 className="mt-2 line-clamp-2 font-display text-[1.08rem] font-semibold leading-[1.18] tracking-[-0.035em] text-[var(--kong-plum)] transition-colors duration-300 group-hover:text-[var(--kong-copper-dark)] sm:text-[1.18rem]">
                                {name}
                            </h3>
                        </Link>

                        {/* Price */}
                        <p className="kong-price mt-3 text-[1rem] text-[var(--kong-ink)]">
                            {price !== null
                                ? `₹${price.toLocaleString(
                                      "en-IN"
                                  )}`
                                : "Price available soon"}
                        </p>

                        {/* Added feedback */}
                        {added ? (
                            <p className="mt-2 flex items-center gap-1.5 font-mono text-[0.6rem] font-medium tracking-[0.08em] text-[var(--kong-success)]">
                                <Check
                                    size={12}
                                    strokeWidth={2}
                                />
                                ADDED TO CART
                            </p>
                        ) : null}
                    </div>

                    {/* Quick add */}
                    <button
                        type="button"
                        aria-label={`Add ${name} to cart`}
                        aria-pressed={added}
                        disabled={price === null}
                        onClick={handleAddToCart}
                        className={`mt-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border shadow-[0_6px_18px_rgba(41,37,38,0.06)] transition-[transform,background-color,border-color,color,box-shadow] duration-300 ${
                            added
                                ? "border-[var(--kong-plum)] bg-[var(--kong-plum)] text-[var(--kong-porcelain)] shadow-[0_10px_26px_rgba(53,30,41,0.18)]"
                                : "border-[var(--border-subtle)] bg-[var(--kong-porcelain)] text-[var(--kong-plum)] hover:-translate-y-0.5 hover:border-[var(--kong-copper)] hover:bg-white hover:text-[var(--kong-copper-dark)] hover:shadow-[0_10px_26px_rgba(41,37,38,0.1)]"
                        } disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:border-[var(--border-subtle)]`}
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
                </div>

                {/* Editorial rule */}
                <div className="mt-5 h-px w-full bg-[var(--border-subtle)] transition-colors duration-500 group-hover:bg-[var(--kong-copper)]/30" />
            </div>
        </article>
    );
}