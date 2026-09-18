"use client";

import { useState } from "react";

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
}

export function ProductPurchasePanel({
    productId,
    productName,
    slug,
    basePrice,
    variants,
    images,
}: ProductPurchasePanelProps) {
    const defaultVariant =
        variants.find((variant) => variant.is_default) ??
        variants[0] ??
        null;

    const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
        defaultVariant?.id ?? null
    );

    return (
        <div className="min-w-0">
            <ProductGallery
                productName={productName}
                images={images}
                variants={variants}
                selectedVariantId={selectedVariantId ?? undefined}
            />

            {variants.length > 0 && (
                <div className="mt-10">
                    <VariantSelector
                        productId={productId}
                        productName={productName}
                        slug={slug}
                        basePrice={basePrice}
                        variants={variants}
                        selectedVariantId={selectedVariantId}
                        onVariantChange={setSelectedVariantId}
                    />
                </div>
            )}
        </div>
    );
}
