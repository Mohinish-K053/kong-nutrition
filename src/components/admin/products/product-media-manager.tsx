"use client";

import Image from "next/image";
import {
    Check,
    ChevronDown,
    ChevronUp,
    ImagePlus,
    Loader2,
    Pencil,
    Star,
    Trash2,
    X,
} from "lucide-react";
import { useRef, useState } from "react";

import type { AdminProductImage } from "@/lib/admin/products";

type ProductMediaManagerProps = {
    productId: string;
    productName: string;
    initialImages: AdminProductImage[];
};

type ImageType =
    | "primary"
    | "secondary"
    | "info";

const IMAGE_TYPES: {
    value: ImageType;
    label: string;
}[] = [
    {
        value: "primary",
        label: "Primary",
    },
    {
        value: "secondary",
        label: "Secondary",
    },
    {
        value: "info",
        label: "Info",
    },
];

export function ProductMediaManager({
    productId,
    productName,
    initialImages,
}: ProductMediaManagerProps) {
    const fileInputRef =
        useRef<HTMLInputElement>(null);

    const [images, setImages] = useState<
        AdminProductImage[]
    >(
        [...initialImages].sort(
            (a, b) =>
                (a.sort_order ?? 0) -
                (b.sort_order ?? 0)
        )
    );

    const [uploading, setUploading] =
        useState(false);

    const [busyId, setBusyId] =
        useState<string | null>(null);

    const [message, setMessage] =
        useState("");

    const [error, setError] =
        useState("");

    const [editingAlt, setEditingAlt] =
        useState<string | null>(null);

    const [altDraft, setAltDraft] =
        useState("");

    function resetMessages() {
        setMessage("");
        setError("");
    }

    async function handleUpload(
        file: File
    ) {
        resetMessages();

        if (!file.type.startsWith("image/")) {
            setError(
                "Please select an image file."
            );
            return;
        }

        if (file.size > 8 * 1024 * 1024) {
            setError(
                "Image must be 8 MB or smaller."
            );
            return;
        }

        setUploading(true);

        try {
            const formData =
                new FormData();

            formData.append(
                "file",
                file
            );

            formData.append(
                "imageType",
                images.length === 0
                    ? "primary"
                    : "secondary"
            );

            formData.append(
                "altText",
                productName
            );

            const response =
                await fetch(
                    `/api/admin/products/${productId}/media`,
                    {
                        method: "POST",
                        body: formData,
                    }
                );

            const result =
                await response.json();

            if (!response.ok) {
                throw new Error(
                    result.error ??
                        "Unable to upload image."
                );
            }

            setImages(
                (current) =>
                    [
                        ...current,
                        result.image,
                    ].sort(
                        (a, b) =>
                            (a.sort_order ?? 0) -
                            (b.sort_order ?? 0)
                    )
            );

            setMessage(
                "Product image uploaded."
            );
        } catch (uploadError) {
            console.error(
                "Product image upload error:",
                uploadError
            );

            setError(
                uploadError instanceof Error
                    ? uploadError.message
                    : "Unable to upload image."
            );
        } finally {
            setUploading(false);

            if (
                fileInputRef.current
            ) {
                fileInputRef.current.value =
                    "";
            }
        }
    }

    function openFilePicker() {
        if (uploading) {
            return;
        }

        fileInputRef.current?.click();
    }

    function handleFileChange(
        event: React.ChangeEvent<HTMLInputElement>
    ) {
        const file =
            event.target.files?.[0];

        if (!file) {
            return;
        }

        void handleUpload(file);
    }

    async function updateImage(
        imageId: string,
        payload: {
            altText?: string;
            imageType?: ImageType;
            sortOrder?: number;
        }
    ) {
        resetMessages();

        setBusyId(imageId);

        try {
            const response =
                await fetch(
                    `/api/admin/products/${productId}/media`,
                    {
                        method: "PATCH",
                        headers: {
                            "Content-Type":
                                "application/json",
                        },
                        body: JSON.stringify({
                            imageId,
                            ...payload,
                        }),
                    }
                );

            const result =
                await response.json();

            if (!response.ok) {
                throw new Error(
                    result.error ??
                        "Unable to update image."
                );
            }

            setImages(
                (current) =>
                    current
                        .map((image) =>
                            image.id === imageId
                                ? result.image
                                : image
                        )
                        .sort(
                            (a, b) =>
                                (a.sort_order ?? 0) -
                                (b.sort_order ?? 0)
                        )
            );

            setMessage(
                "Image settings saved."
            );
        } catch (updateError) {
            console.error(
                "Product image update error:",
                updateError
            );

            setError(
                updateError instanceof Error
                    ? updateError.message
                    : "Unable to update image."
            );
        } finally {
            setBusyId(null);
        }
    }

    async function deleteImage(
        imageId: string
    ) {
        resetMessages();

        const confirmed =
            window.confirm(
                "Delete this product image permanently?"
            );

        if (!confirmed) {
            return;
        }

        setBusyId(imageId);

        try {
            const response =
                await fetch(
                    `/api/admin/products/${productId}/media`,
                    {
                        method: "DELETE",
                        headers: {
                            "Content-Type":
                                "application/json",
                        },
                        body: JSON.stringify({
                            imageId,
                        }),
                    }
                );

            const result =
                await response.json();

            if (!response.ok) {
                throw new Error(
                    result.error ??
                        "Unable to delete image."
                );
            }

            setImages(
                (current) =>
                    current.filter(
                        (image) =>
                            image.id !==
                            imageId
                    )
            );

            setMessage(
                "Product image deleted."
            );
        } catch (deleteError) {
            console.error(
                "Product image delete error:",
                deleteError
            );

            setError(
                deleteError instanceof Error
                    ? deleteError.message
                    : "Unable to delete image."
            );
        } finally {
            setBusyId(null);
        }
    }

    async function moveImage(
        index: number,
        direction: -1 | 1
    ) {
        const nextIndex =
            index + direction;

        if (
            nextIndex < 0 ||
            nextIndex >= images.length
        ) {
            return;
        }

        resetMessages();

        const nextImages = [
            ...images,
        ];

        const current =
            nextImages[index];

        nextImages[index] =
            nextImages[nextIndex];

        nextImages[nextIndex] =
            current;

        setImages(nextImages);

        setBusyId(
            current.id
        );

        try {
            const response =
                await fetch(
                    `/api/admin/products/${productId}/media`,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type":
                                "application/json",
                        },
                        body: JSON.stringify({
                            imageIds:
                                nextImages.map(
                                    (image) =>
                                        image.id
                                ),
                        }),
                    }
                );

            const result =
                await response.json();

            if (!response.ok) {
                throw new Error(
                    result.error ??
                        "Unable to save image order."
                );
            }

            setImages(
                nextImages.map(
                    (image, imageIndex) => ({
                        ...image,
                        sort_order:
                            imageIndex,
                    })
                )
            );

            setMessage(
                "Image order saved."
            );
        } catch (moveError) {
            console.error(
                "Product image reorder error:",
                moveError
            );

            setImages(images);

            setError(
                moveError instanceof Error
                    ? moveError.message
                    : "Unable to save image order."
            );
        } finally {
            setBusyId(null);
        }
    }

    function beginAltEdit(
        image: AdminProductImage
    ) {
        setEditingAlt(image.id);

        setAltDraft(
            image.alt_text ??
                productName
        );

        resetMessages();
    }

    function cancelAltEdit() {
        setEditingAlt(null);
        setAltDraft("");
    }

    async function saveAltText(
        imageId: string
    ) {
        await updateImage(
            imageId,
            {
                altText:
                    altDraft.trim() ||
                    productName,
            }
        );

        setEditingAlt(null);
        setAltDraft("");
    }

    return (
        <section className="mt-8 rounded-[28px] border border-[var(--border-subtle)] bg-white/75 p-5 shadow-[var(--shadow-soft)] sm:p-7">
            <div className="flex flex-col gap-5 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--kong-copper-dark)]">
                        Product media
                    </p>

                    <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--kong-plum)]">
                        Images
                    </h2>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--kong-muted)]">
                        Upload real Kong product
                        photography, control the
                        storefront order and set
                        the primary image used
                        across catalogue cards.
                    </p>
                </div>

                <div>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        className="hidden"
                        onChange={
                            handleFileChange
                        }
                    />

                    <button
                        type="button"
                        onClick={
                            openFilePicker
                        }
                        disabled={uploading}
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--kong-plum)] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--kong-plum-soft)] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {uploading ? (
                            <Loader2
                                size={17}
                                className="animate-spin"
                            />
                        ) : (
                            <ImagePlus
                                size={17}
                            />
                        )}

                        {uploading
                            ? "Uploading..."
                            : "Upload image"}
                    </button>
                </div>
            </div>

            {message && (
                <div className="mt-5 flex items-center gap-2 rounded-[14px] border border-[var(--kong-success)]/20 bg-[var(--kong-success)]/8 px-4 py-3 text-sm text-[var(--kong-success)]">
                    <Check
                        size={16}
                    />
                    {message}
                </div>
            )}

            {error && (
                <div className="mt-5 flex items-center justify-between gap-3 rounded-[14px] border border-[var(--kong-error)]/20 bg-[var(--kong-error)]/8 px-4 py-3 text-sm text-[var(--kong-error)]">
                    <span>
                        {error}
                    </span>

                    <button
                        type="button"
                        onClick={
                            () =>
                                setError(
                                    ""
                                )
                        }
                        className="shrink-0"
                        aria-label="Dismiss error"
                    >
                        <X size={16} />
                    </button>
                </div>
            )}

            <div className="mt-6">
                {images.length === 0 ? (
                    <button
                        type="button"
                        onClick={
                            openFilePicker
                        }
                        className="flex min-h-64 w-full flex-col items-center justify-center rounded-[22px] border border-dashed border-[var(--kong-stone-dark)] bg-[var(--kong-porcelain)] px-6 text-center transition-colors duration-200 hover:border-[var(--kong-copper)] hover:bg-white"
                    >
                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[var(--kong-plum)] shadow-[var(--shadow-soft)]">
                            <ImagePlus
                                size={24}
                            />
                        </span>

                        <span className="mt-4 font-display text-lg font-semibold text-[var(--kong-plum)]">
                            Add product photography
                        </span>

                        <span className="mt-2 max-w-md text-sm leading-6 text-[var(--kong-muted)]">
                            Upload the actual Kong
                            pack images. The first
                            image becomes the primary
                            catalogue image.
                        </span>
                    </button>
                ) : (
                    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {images.map(
                            (
                                image,
                                index
                            ) => {
                                const isBusy =
                                    busyId ===
                                    image.id;

                                const isPrimary =
                                    image.image_type ===
                                    "primary";

                                return (
                                    <article
                                        key={
                                            image.id
                                        }
                                        className="overflow-hidden rounded-[22px] border border-[var(--border-subtle)] bg-[var(--kong-porcelain)]"
                                    >
                                        <div className="relative aspect-square overflow-hidden bg-white">
                                            <Image
                                                src={
                                                    image.image_url
                                                }
                                                alt={
                                                    image.alt_text ??
                                                    productName
                                                }
                                                fill
                                                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                                className="object-contain p-5"
                                            />

                                            {isPrimary && (
                                                <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--kong-plum)] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-white">
                                                    <Star
                                                        size={11}
                                                        fill="currentColor"
                                                    />
                                                    Primary
                                                </div>
                                            )}

                                            {isBusy && (
                                                <div className="absolute inset-0 flex items-center justify-center bg-[var(--kong-plum)]/20 backdrop-blur-[2px]">
                                                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--kong-plum)] shadow-[var(--shadow-medium)]">
                                                        <Loader2
                                                            size={18}
                                                            className="animate-spin"
                                                        />
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="space-y-4 p-4">
                                            <div className="flex items-center justify-between gap-3">
                                                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--kong-muted)]">
                                                    Image{" "}
                                                    {index +
                                                        1}
                                                </span>

                                                <span className="rounded-full bg-[var(--kong-stone)] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-[var(--kong-plum)]">
                                                    {image.image_type ??
                                                        "secondary"}
                                                </span>
                                            </div>

                                            <div>
                                                <label className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--kong-muted)]">
                                                    Image role
                                                </label>

                                                <div className="mt-2 flex gap-2">
                                                    {IMAGE_TYPES.map(
                                                        (
                                                            type
                                                        ) => (
                                                            <button
                                                                key={
                                                                    type.value
                                                                }
                                                                type="button"
                                                                disabled={
                                                                    isBusy
                                                                }
                                                                onClick={() =>
                                                                    void updateImage(
                                                                        image.id,
                                                                        {
                                                                            imageType:
                                                                                type.value,
                                                                        }
                                                                    )
                                                                }
                                                                className={`rounded-full border px-3 py-1.5 text-[10px] font-semibold transition-colors duration-150 ${
                                                                    image.image_type ===
                                                                    type.value
                                                                        ? "border-[var(--kong-plum)] bg-[var(--kong-plum)] text-white"
                                                                        : "border-[var(--border-subtle)] bg-white text-[var(--kong-muted)] hover:border-[var(--kong-copper)] hover:text-[var(--kong-plum)]"
                                                                }`}
                                                            >
                                                                {
                                                                    type.label
                                                                }
                                                            </button>
                                                        )
                                                    )}
                                                </div>
                                            </div>

                                            <div>
                                                <div className="flex items-center justify-between gap-2">
                                                    <label className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--kong-muted)]">
                                                        Alt text
                                                    </label>

                                                    {editingAlt !==
                                                        image.id && (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                beginAltEdit(
                                                                    image
                                                                )
                                                            }
                                                            className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--kong-plum)]"
                                                        >
                                                            <Pencil
                                                                size={
                                                                    11
                                                                }
                                                            />
                                                            Edit
                                                        </button>
                                                    )}
                                                </div>

                                                {editingAlt ===
                                                image.id ? (
                                                    <div className="mt-2 flex gap-2">
                                                        <input
                                                            value={
                                                                altDraft
                                                            }
                                                            onChange={(
                                                                event
                                                            ) =>
                                                                setAltDraft(
                                                                    event
                                                                        .target
                                                                        .value
                                                                )
                                                            }
                                                            className="min-w-0 flex-1 rounded-xl border border-[var(--border-subtle)] bg-white px-3 py-2 text-xs text-[var(--kong-ink)] outline-none focus:border-[var(--kong-plum)]"
                                                        />

                                                        <button
                                                            type="button"
                                                            disabled={
                                                                isBusy
                                                            }
                                                            onClick={() =>
                                                                void saveAltText(
                                                                    image.id
                                                                )
                                                            }
                                                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--kong-plum)] text-white"
                                                            aria-label="Save alt text"
                                                        >
                                                            <Check
                                                                size={
                                                                    15
                                                                }
                                                            />
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={
                                                                cancelAltEdit
                                                            }
                                                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white text-[var(--kong-muted)]"
                                                            aria-label="Cancel alt text editing"
                                                        >
                                                            <X
                                                                size={
                                                                    15
                                                                }
                                                            />
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <p className="mt-2 rounded-xl bg-white px-3 py-2 text-xs leading-5 text-[var(--kong-ink-soft)]">
                                                        {image.alt_text ??
                                                            productName}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        disabled={
                                                            index ===
                                                                0 ||
                                                            isBusy
                                                        }
                                                        onClick={() =>
                                                            void moveImage(
                                                                index,
                                                                -1
                                                            )
                                                        }
                                                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white text-[var(--kong-plum)] transition-colors duration-150 hover:border-[var(--kong-copper)] disabled:cursor-not-allowed disabled:opacity-30"
                                                        aria-label="Move image up"
                                                    >
                                                        <ChevronUp
                                                            size={
                                                                16
                                                            }
                                                        />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        disabled={
                                                            index ===
                                                                images.length -
                                                                    1 ||
                                                            isBusy
                                                        }
                                                        onClick={() =>
                                                            void moveImage(
                                                                index,
                                                                1
                                                            )
                                                        }
                                                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white text-[var(--kong-plum)] transition-colors duration-150 hover:border-[var(--kong-copper)] disabled:cursor-not-allowed disabled:opacity-30"
                                                        aria-label="Move image down"
                                                    >
                                                        <ChevronDown
                                                            size={
                                                                16
                                                            }
                                                        />
                                                    </button>
                                                </div>

                                                <button
                                                    type="button"
                                                    disabled={
                                                        isBusy
                                                    }
                                                    onClick={() =>
                                                        void deleteImage(
                                                            image.id
                                                        )
                                                    }
                                                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--kong-error)]/15 bg-white text-[var(--kong-error)] transition-colors duration-150 hover:bg-[var(--kong-error)]/5 disabled:cursor-not-allowed disabled:opacity-40"
                                                    aria-label="Delete image"
                                                >
                                                    <Trash2
                                                        size={
                                                            15
                                                        }
                                                    />
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                );
                            }
                        )}
                    </div>
                )}
            </div>

            <p className="mt-5 text-xs leading-5 text-[var(--kong-muted)]">
                Supported formats: JPG, PNG,
                WEBP and AVIF. Maximum 8 MB per
                image. Product images are stored in
                the existing Supabase product-images
                bucket.
            </p>
        </section>
    );
}