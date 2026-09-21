"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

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
    const [isFullscreen, setIsFullscreen] = useState(false);

    const selectedVariant = variants.find(
        (variant) => variant.id === selectedVariantId,
    );

    const variantImages = useMemo(() => {
        if (!selectedVariantId) {
            return [];
        }

        return images
            .filter((image) => image.variant_id === selectedVariantId)
            .sort(
                (a, b) =>
                    (a.sort_order ?? 0) - (b.sort_order ?? 0),
            );
    }, [images, selectedVariantId]);

    const productImages = useMemo(
        () =>
            images
                .filter((image) => !image.variant_id)
                .sort(
                    (a, b) =>
                        (a.sort_order ?? 0) -
                        (b.sort_order ?? 0),
                ),
        [images],
    );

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

    useEffect(() => {
        if (!isFullscreen) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsFullscreen(false);
            }

            if (event.key === "ArrowRight") {
                setSelectedIndex((current) =>
                    visibleImages.length > 0
                        ? (current + 1) % visibleImages.length
                        : 0,
                );
            }

            if (event.key === "ArrowLeft") {
                setSelectedIndex((current) =>
                    visibleImages.length > 0
                        ? (current - 1 + visibleImages.length) %
                          visibleImages.length
                        : 0,
                );
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isFullscreen, visibleImages.length]);

    useEffect(() => {
        if (!isFullscreen) {
            return;
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isFullscreen]);

    const selectedImage = visibleImages[selectedIndex];

    const variantLabel =
        selectedVariant?.flavour ?? "Standard";

    const hasMultipleImages = visibleImages.length > 1;

    const goToPrevious = () => {
        if (!hasMultipleImages) {
            return;
        }

        setSelectedIndex(
            (current) =>
                (current - 1 + visibleImages.length) %
                visibleImages.length,
        );
    };

    const goToNext = () => {
        if (!hasMultipleImages) {
            return;
        }

        setSelectedIndex(
            (current) =>
                (current + 1) % visibleImages.length,
        );
    };

    return (
        <>
            <div className="min-w-0">
                {/* ==================================================
                    MAIN PRODUCT STAGE
                ================================================== */}
                <div className="relative aspect-square overflow-hidden rounded-[32px] border border-[var(--border-subtle)] bg-[var(--kong-stone-light)] shadow-[var(--shadow-medium)]">
                    {/* Studio lighting */}
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(255,255,255,0.98),transparent_54%)]" />

                    <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[var(--kong-plum)]/[0.035] blur-3xl" />

                    <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[var(--kong-copper)]/[0.10] blur-3xl" />

                    {/* Technical frame */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-5 rounded-[25px] border border-[var(--kong-plum)]/[0.055] sm:inset-7"
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-5 h-px w-16 -translate-x-1/2 bg-[var(--kong-copper)]/35"
                    />

                    {selectedImage?.image_url ? (
                        <>
                            <Image
                                src={selectedImage.image_url}
                                alt={
                                    selectedImage.alt_text ??
                                    `${productName}${
                                        selectedVariant?.flavour
                                            ? ` ${selectedVariant.flavour}`
                                            : ""
                                    }`
                                }
                                fill
                                priority
                                quality={90}
                                sizes="(max-width: 1024px) 100vw, 55vw"
                                className="relative z-10 object-contain p-8 transition-transform duration-700 ease-out hover:scale-[1.018] sm:p-12 lg:p-14 xl:p-16"
                            />

                            {/* Product floor */}
                            <div className="pointer-events-none absolute bottom-10 left-1/2 z-0 h-9 w-[55%] -translate-x-1/2 rounded-[50%] bg-[var(--kong-plum)]/20 blur-2xl" />

                            {/* Product label */}
                            <div className="absolute left-6 top-6 z-20">
                                <span className="rounded-full border border-[var(--border-subtle)] bg-[rgba(245,241,234,0.84)] px-3 py-1.5 font-mono text-[0.56rem] tracking-[0.12em] text-[var(--kong-muted)] backdrop-blur-md">
                                    KONG ORIGINAL
                                </span>
                            </div>

                            {/* Image counter */}
                            {hasMultipleImages ? (
                                <div className="absolute bottom-6 left-6 z-20 rounded-full border border-[var(--border-subtle)] bg-[rgba(245,241,234,0.84)] px-3 py-1.5 font-mono text-[0.56rem] tracking-[0.1em] text-[var(--kong-plum)] backdrop-blur-md">
                                    {String(selectedIndex + 1).padStart(
                                        2,
                                        "0",
                                    )}{" "}
                                    /{" "}
                                    {String(visibleImages.length).padStart(
                                        2,
                                        "0",
                                    )}
                                </div>
                            ) : null}

                            {/* Fullscreen */}
                            <button
                                type="button"
                                onClick={() => setIsFullscreen(true)}
                                aria-label="Open product image"
                                className="absolute bottom-6 right-6 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[rgba(245,241,234,0.84)] text-[var(--kong-plum)] backdrop-blur-md transition-[transform,background-color,border-color] duration-300 hover:-translate-y-0.5 hover:border-[var(--kong-copper)] hover:bg-white"
                            >
                                <Maximize2
                                    size={15}
                                    strokeWidth={1.5}
                                />
                            </button>

                            {/* Desktop arrows */}
                            {hasMultipleImages ? (
                                <>
                                    <button
                                        type="button"
                                        onClick={goToPrevious}
                                        aria-label="Previous product image"
                                        className="absolute left-5 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[rgba(245,241,234,0.82)] text-[var(--kong-plum)] backdrop-blur-md transition-[transform,background-color,border-color] duration-300 hover:-translate-x-0.5 hover:border-[var(--kong-copper)] hover:bg-white sm:flex"
                                    >
                                        <ChevronLeft
                                            size={17}
                                            strokeWidth={1.5}
                                        />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={goToNext}
                                        aria-label="Next product image"
                                        className="absolute right-5 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[rgba(245,241,234,0.82)] text-[var(--kong-plum)] backdrop-blur-md transition-[transform,background-color,border-color] duration-300 hover:translate-x-0.5 hover:border-[var(--kong-copper)] hover:bg-white sm:flex"
                                    >
                                        <ChevronRight
                                            size={17}
                                            strokeWidth={1.5}
                                        />
                                    </button>
                                </>
                            ) : null}
                        </>
                    ) : (
                        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
                            <span className="font-display text-6xl font-semibold tracking-[-0.07em] text-[var(--kong-plum)]/10 sm:text-8xl">
                                KONG
                            </span>

                            <p className="kong-eyebrow mt-5 text-[var(--kong-muted)]">
                                Product image coming soon
                            </p>
                        </div>
                    )}
                </div>

                {/* ==================================================
                    SELECTED VARIANT
                ================================================== */}
                {selectedVariant ? (
                    <div className="mt-5 flex items-end justify-between gap-5 border-b border-[var(--border-subtle)] pb-5">
                        <div className="min-w-0">
                            <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                Selected variant
                            </p>

                            <p className="mt-2 truncate font-display text-lg font-semibold tracking-[-0.03em] text-[var(--kong-plum)]">
                                {variantLabel}
                            </p>
                        </div>

                        {selectedVariant.size_weight ? (
                            <p className="shrink-0 font-mono text-[0.68rem] tracking-[0.08em] text-[var(--kong-muted)]">
                                {selectedVariant.size_weight}
                            </p>
                        ) : null}
                    </div>
                ) : null}

                {/* ==================================================
                    THUMBNAILS
                ================================================== */}
                {hasMultipleImages ? (
                    <div className="mt-5 grid grid-cols-4 gap-3 sm:grid-cols-5 lg:grid-cols-6">
                        {visibleImages.slice(0, 8).map((image, index) => {
                            const isSelected =
                                selectedIndex === index;

                            return (
                                <button
                                    key={image.id}
                                    type="button"
                                    onClick={() =>
                                        setSelectedIndex(index)
                                    }
                                    aria-label={`View product image ${
                                        index + 1
                                    }`}
                                    aria-pressed={isSelected}
                                    className={`group relative aspect-square overflow-hidden rounded-[17px] border bg-[var(--kong-stone-light)] transition-[transform,border-color,box-shadow] duration-300 ${
                                        isSelected
                                            ? "border-[var(--kong-plum)] shadow-[0_8px_24px_rgba(53,30,41,0.12)]"
                                            : "border-[var(--border-subtle)] hover:-translate-y-0.5 hover:border-[var(--kong-copper)]"
                                    }`}
                                >
                                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.9),transparent_58%)]" />

                                    <Image
                                        src={image.image_url}
                                        alt={
                                            image.alt_text ??
                                            `${productName} image ${
                                                index + 1
                                            }`
                                        }
                                        fill
                                        quality={80}
                                        sizes="120px"
                                        className={`relative z-10 object-contain p-2.5 transition-transform duration-300 ${
                                            isSelected
                                                ? "scale-[1.03]"
                                                : "group-hover:scale-[1.06]"
                                        }`}
                                    />

                                    {isSelected ? (
                                        <span className="absolute bottom-1.5 left-1/2 z-20 h-0.5 w-7 -translate-x-1/2 rounded-full bg-[var(--kong-copper)]" />
                                    ) : null}
                                </button>
                            );
                        })}
                    </div>
                ) : null}

                {visibleImages.length === 0 ? (
                    <div className="mt-5 rounded-[17px] border border-[var(--border-subtle)] bg-[var(--kong-stone-light)] px-5 py-4">
                        <p className="kong-technical text-[var(--kong-muted)]">
                            Product imagery is being added progressively.
                        </p>
                    </div>
                ) : null}
            </div>

            {/* ======================================================
                FULLSCREEN VIEWER
            ====================================================== */}
            {isFullscreen && selectedImage?.image_url ? (
                <div
                    className="fixed inset-0 z-[10000] flex items-center justify-center bg-[var(--kong-plum)]/95 p-4 backdrop-blur-md sm:p-8"
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${productName} image viewer`}
                    onClick={() => setIsFullscreen(false)}
                >
                    <div
                        className="relative h-full w-full max-w-6xl overflow-hidden rounded-[28px] border border-white/10 bg-[var(--kong-porcelain)]"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <Image
                            src={selectedImage.image_url}
                            alt={
                                selectedImage.alt_text ??
                                `${productName} product image`
                            }
                            fill
                            quality={90}
                            sizes="100vw"
                            className="object-contain p-8 sm:p-12 lg:p-20"
                        />

                        <button
                            type="button"
                            onClick={() => setIsFullscreen(false)}
                            aria-label="Close product image viewer"
                            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[rgba(245,241,234,0.88)] text-[var(--kong-plum)] backdrop-blur-md transition-colors hover:border-[var(--kong-copper)] hover:bg-white"
                        >
                            <span className="text-xl leading-none">
                                ×
                            </span>
                        </button>

                        {hasMultipleImages ? (
                            <>
                                <button
                                    type="button"
                                    onClick={goToPrevious}
                                    aria-label="Previous product image"
                                    className="absolute left-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[rgba(245,241,234,0.88)] text-[var(--kong-plum)] backdrop-blur-md transition-colors hover:border-[var(--kong-copper)] hover:bg-white"
                                >
                                    <ChevronLeft
                                        size={19}
                                        strokeWidth={1.5}
                                    />
                                </button>

                                <button
                                    type="button"
                                    onClick={goToNext}
                                    aria-label="Next product image"
                                    className="absolute right-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[rgba(245,241,234,0.88)] text-[var(--kong-plum)] backdrop-blur-md transition-colors hover:border-[var(--kong-copper)] hover:bg-white"
                                >
                                    <ChevronRight
                                        size={19}
                                        strokeWidth={1.5}
                                    />
                                </button>
                            </>
                        ) : null}

                        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-white/20 bg-[var(--kong-plum)]/90 px-4 py-2 font-mono text-[0.58rem] tracking-[0.1em] text-[var(--kong-porcelain)]">
                            {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                            {String(visibleImages.length).padStart(2, "0")}
                        </div>
                    </div>
                </div>
            ) : null}
        </>
    );
}