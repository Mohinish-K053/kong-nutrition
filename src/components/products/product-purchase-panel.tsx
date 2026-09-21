"use client";

import { PackageCheck, Sparkles } from "lucide-react";

import { ProductGallery } from "@/components/products/product-gallery";
import {
    VariantSelector,
    type ProductVariant,
} from "@/components/products/variant-selector";

interface ProductImage {
    id: string;
    image_url: string;
    alt_text: string | null;
    image_type?: string | null;
    sort_order?: number | null;
    variant_id?: string | null;
}

interface ProductPurchasePanelProps {
    productId: string;
    productName: string;
    slug: string;
    basePrice: number;
    variants: ProductVariant[];
    images: ProductImage[];
    selectedVariantId: string | null;
    onVariantChange: (variantId: string) => void;
}

export function ProductPurchasePanel({
    productId,
    productName,
    slug,
    basePrice,
    variants,
    images,
    selectedVariantId,
    onVariantChange,
}: ProductPurchasePanelProps) {
    return (
        <div className="min-w-0">
            <ProductGallery
                productName={productName}
                images={images}
                variants={variants}
                selectedVariantId={selectedVariantId ?? undefined}
            />

            {variants.length > 0 ? (
                <section className="mt-8 overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-white/45 shadow-[var(--shadow-soft)] backdrop-blur-sm sm:mt-10">
                    <div className="border-b border-[var(--border-subtle)] bg-[var(--kong-stone-light)]/55 px-5 py-5 sm:px-6">
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--kong-plum)] text-[var(--kong-porcelain)]">
                                    <Sparkles
                                        size={17}
                                        strokeWidth={1.4}
                                    />
                                </span>

                                <div>
                                    <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                        Purchase
                                    </p>

                                    <h2 className="mt-1 font-display text-lg font-semibold tracking-[-0.03em] text-[var(--kong-plum)]">
                                        Choose your format
                                    </h2>
                                </div>
                            </div>

                            <span className="hidden rounded-full border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] px-3 py-1.5 font-mono text-[0.56rem] tracking-[0.1em] text-[var(--kong-muted)] sm:block">
                                {variants.length}{" "}
                                {variants.length === 1
                                    ? "OPTION"
                                    : "OPTIONS"}
                            </span>
                        </div>
                    </div>

                    <div className="p-5 sm:p-6">
                        <VariantSelector
                            productId={productId}
                            productName={productName}
                            slug={slug}
                            basePrice={basePrice}
                            variants={variants}
                            selectedVariantId={selectedVariantId}
                            onVariantChange={onVariantChange}
                            image={images[0]?.image_url}
                        />
                    </div>

                    <div className="grid grid-cols-2 border-t border-[var(--border-subtle)] bg-[var(--kong-stone-light)]/35">
                        <div className="flex items-center gap-2 border-r border-[var(--border-subtle)] px-5 py-4">
                            <PackageCheck
                                size={16}
                                strokeWidth={1.5}
                                className="shrink-0 text-[var(--kong-copper-dark)]"
                            />

                            <span className="text-[0.68rem] font-semibold text-[var(--kong-ink-soft)]">
                                Secure checkout
                            </span>
                        </div>

                        <div className="flex items-center gap-2 px-5 py-4">
                            <Sparkles
                                size={16}
                                strokeWidth={1.5}
                                className="shrink-0 text-[var(--kong-copper-dark)]"
                            />

                            <span className="text-[0.68rem] font-semibold text-[var(--kong-ink-soft)]">
                                Kong original
                            </span>
                        </div>
                    </div>
                </section>
            ) : null}
        </div>
    );
}