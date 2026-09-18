"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

interface ProductImage {
    id: string;
    image_url: string;
    alt_text: string | null;
    image_type?: string | null;
    sort_order?: number | null;
    variant_id?: string | null;
}

interface ProductVariant {
    id: string;
    flavour: string | null;
    size_weight: string | null;
}

interface ProductGalleryProps {
    productName: string;
    images: ProductImage[];
    variants?: ProductVariant[];
    selectedVariantId?: string;
}

export function ProductGallery({
    productName,
    images,
    variants = [],
    selectedVariantId,
}: ProductGalleryProps) {
    const [selectedIndex, setSelectedIndex] = useState(0);

    const selectedVariant = variants.find(
        (variant) => variant.id === selectedVariantId
    );

    const variantImages = useMemo(() => {
        if (!selectedVariantId) {
            return [];
        }

        return images
            .filter((image) => image.variant_id === selectedVariantId)
            .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
    }, [images, selectedVariantId]);

    const productImages = useMemo(
        () =>
            images
                .filter((image) => !image.variant_id)
                .sort(
                    (a, b) =>
                        (a.sort_order ?? 0) - (b.sort_order ?? 0)
                ),
        [images]
    );

    /*
     * Image priority:
     *
     * 1. Selected variant images
     * 2. Product-level images
     * 3. First available product image
     *
     * We intentionally do NOT show an unrelated variant's image.
     */
    const visibleImages = useMemo(() => {
        if (variantImages.length > 0) {
            return variantImages;
        }

        if (productImages.length > 0) {
            return productImages;
        }

        return [];
    }, [variantImages, productImages]);

    useEffect(() => {
        setSelectedIndex(0);
    }, [selectedVariantId]);

    const selectedImage = visibleImages[selectedIndex];

    return (
        <div className="min-w-0">
            {/* Main product stage */}
            <div className="relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-linear-to-br from-zinc-950 via-zinc-900 to-black shadow-2xl shadow-black/50">
                {selectedImage?.image_url ? (
                    <>
                        {/* Soft studio glow */}
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.08),transparent_48%)]" />

                        <Image
                            src={selectedImage.image_url}
                            alt={
                                selectedImage.alt_text ??
                                `${productName}${selectedVariant?.flavour ? ` ${selectedVariant.flavour}` : ""}`
                            }
                            fill
                            priority
                            quality={90}
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="relative z-10 object-contain p-6 transition-transform duration-500 hover:scale-[1.03] sm:p-10"
                        />

                        {/* Product floor shadow */}
                        <div className="pointer-events-none absolute bottom-8 left-1/2 z-0 h-8 w-2/3 -translate-x-1/2 rounded-[50%] bg-black/70 blur-xl" />
                    </>
                ) : (
                    <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                        <span className="text-6xl font-black tracking-tight text-white/10 sm:text-8xl">
                            KONG
                        </span>

                        <p className="mt-4 text-sm font-semibold text-zinc-600">
                            Product image coming soon
                        </p>
                    </div>
                )}
            </div>

            {/* Selected variant label */}
            {selectedVariant && (
                <div className="mt-4 flex items-center justify-between gap-4">
                    <p className="text-sm font-bold text-white">
                        {selectedVariant.flavour ?? "Standard"}
                    </p>

                    {selectedVariant.size_weight && (
                        <p className="text-sm font-semibold text-zinc-500">
                            {selectedVariant.size_weight}
                        </p>
                    )}
                </div>
            )}

            {/* Image thumbnails */}
            {visibleImages.length > 1 && (
                <div className="mt-5 grid grid-cols-4 gap-3 sm:grid-cols-5">
                    {visibleImages.slice(0, 8).map((image, index) => (
                        <button
                            key={image.id}
                            type="button"
                            onClick={() => setSelectedIndex(index)}
                            aria-label={`View product image ${index + 1}`}
                            aria-pressed={selectedIndex === index}
                            className={`group relative aspect-square overflow-hidden rounded-lg border bg-zinc-950 transition ${
                                selectedIndex === index
                                    ? "border-red-500 ring-1 ring-red-500/40"
                                    : "border-white/10 hover:border-white/30"
                            }`}
                        >
                            <Image
                                src={image.image_url}
                                alt={
                                    image.alt_text ??
                                    `${productName} image ${index + 1}`
                                }
                                fill
                                quality={80}
                                sizes="120px"
                                className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                            />
                        </button>
                    ))}
                </div>
            )}

            {/* Image availability message */}
            {visibleImages.length === 0 && (
                <div className="mt-4 rounded-lg border border-white/10 bg-zinc-950 px-4 py-3">
                    <p className="text-xs font-semibold text-zinc-500">
                        Product imagery is being added progressively.
                    </p>
                </div>
            )}
        </div>
    );
}
