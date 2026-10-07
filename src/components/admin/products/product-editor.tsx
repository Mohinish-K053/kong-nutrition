"use client";

import Link from "next/link";
import { ArrowLeft, Check, Package, Save } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

import type {
    AdminCategory,
    AdminProductDetail,
} from "@/lib/admin/products";

import {
    AdminInput,
    AdminSelect,
    AdminTextarea,
    FormField,
} from "@/components/admin/form-field";
import { FormSection } from "@/components/admin/form-section";
import { Button } from "@/components/ui/button";

type ProductEditorProps = {
    product?: AdminProductDetail | null;
    categories: AdminCategory[];
};

type ProductFormState = {
    product_code: string;
    name: string;
    slug: string;
    brand_display_name: string;
    category_id: string;
    goal_tags: string;
    short_description: string;
    long_description: string;
    key_ingredients: string;
    benefits: string;
    how_to_use: string;
    warnings: string;
    mrp: string;
    sale_price: string;
    is_bestseller: boolean;
    is_new_launch: boolean;
    is_limited_edition: boolean;
    catalog_status: string;
    stock_status: string;
    is_published: boolean;
    meta_title: string;
    meta_description: string;
    source_notes: string;
};

function createInitialForm(
    product?: AdminProductDetail | null
): ProductFormState {
    if (!product) {
        return {
            product_code: "",
            name: "",
            slug: "",
            brand_display_name: "",
            category_id: "",
            goal_tags: "",
            short_description: "",
            long_description: "",
            key_ingredients: "",
            benefits: "",
            how_to_use: "",
            warnings: "",
            mrp: "",
            sale_price: "",
            is_bestseller: false,
            is_new_launch: false,
            is_limited_edition: false,
            catalog_status: "PENDING",
            stock_status: "in_stock",
            is_published: false,
            meta_title: "",
            meta_description: "",
            source_notes: "",
        };
    }

    return {
        product_code: product.product_code,
        name: product.name,
        slug: product.slug,
        brand_display_name: product.brand_display_name ?? "",
        category_id: product.category_id ?? "",
        goal_tags: product.goal_tags?.join(", ") ?? "",
        short_description: product.short_description ?? "",
        long_description: product.long_description ?? "",
        key_ingredients: product.key_ingredients ?? "",
        benefits: product.benefits?.join("\n") ?? "",
        how_to_use: product.how_to_use ?? "",
        warnings: product.warnings ?? "",
        mrp: String(product.mrp),
        sale_price:
            product.sale_price === null ? "" : String(product.sale_price),
        is_bestseller: product.is_bestseller,
        is_new_launch: product.is_new_launch,
        is_limited_edition: product.is_limited_edition,
        catalog_status: product.catalog_status ?? "PENDING",
        stock_status: product.stock_status ?? "in_stock",
        is_published: product.is_published,
        meta_title: product.meta_title ?? "",
        meta_description: product.meta_description ?? "",
        source_notes: product.source_notes ?? "",
    };
}

export function ProductEditor({
    product,
    categories,
}: ProductEditorProps) {
    const router = useRouter();
    const isCreateMode = !product;

    const [form, setForm] = useState<ProductFormState>(() =>
        createInitialForm(product)
    );

    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState("");

    function updateField<K extends keyof ProductFormState>(
        field: K,
        value: ProductFormState[K]
    ) {
        setSaved(false);
        setError("");

        setForm((current) => ({
            ...current,
            [field]: value,
        }));
    }

    async function handleSave() {
        setSaving(true);
        setSaved(false);
        setError("");

        const mrp = Number(form.mrp);

        const salePrice =
            form.sale_price.trim() === ""
                ? null
                : Number(form.sale_price);

        if (!form.name.trim()) {
            setError("Product name is required.");
            setSaving(false);
            return;
        }

        if (!form.product_code.trim()) {
            setError("Product code is required.");
            setSaving(false);
            return;
        }

        if (!form.slug.trim()) {
            setError("Product slug is required.");
            setSaving(false);
            return;
        }

        if (!Number.isFinite(mrp) || mrp < 0) {
            setError("MRP must be a valid non-negative number.");
            setSaving(false);
            return;
        }

        if (
            salePrice !== null &&
            (!Number.isFinite(salePrice) || salePrice < 0)
        ) {
            setError("Sale price must be a valid non-negative number.");
            setSaving(false);
            return;
        }

        if (salePrice !== null && salePrice > mrp) {
            setError("Sale price cannot be greater than MRP.");
            setSaving(false);
            return;
        }

        try {
            const payload = {
                ...(product ? { id: product.id } : {}),
                product_code: form.product_code,
                name: form.name,
                slug: form.slug,
                brand_display_name: form.brand_display_name || null,
                category_id: form.category_id || null,
                goal_tags: form.goal_tags
                    .split(",")
                    .map((tag) => tag.trim())
                    .filter(Boolean),
                short_description: form.short_description || null,
                long_description: form.long_description || null,
                key_ingredients: form.key_ingredients || null,
                benefits: form.benefits
                    .split("\n")
                    .map((benefit) => benefit.trim())
                    .filter(Boolean),
                how_to_use: form.how_to_use || null,
                warnings: form.warnings || null,
                mrp,
                sale_price: salePrice,
                is_bestseller: form.is_bestseller,
                is_new_launch: form.is_new_launch,
                is_limited_edition: form.is_limited_edition,
                catalog_status: form.catalog_status || "PENDING",
                stock_status: form.stock_status || "in_stock",
                is_published: form.is_published,
                meta_title: form.meta_title || null,
                meta_description: form.meta_description || null,
                source_notes: form.source_notes || null,
            };

            const response = await fetch("/api/admin/products", {
                method: isCreateMode ? "POST" : "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const result = (await response.json()) as {
                error?: string;
                product?: {
                    id: string;
                };
            };

            if (!response.ok) {
                throw new Error(
                    result.error ||
                    (isCreateMode
                        ? "Unable to create product."
                        : "Unable to save product.")
                );
            }

            if (isCreateMode && result.product?.id) {
                router.push(`/admin/products/${result.product.id}`);
                router.refresh();
                return;
            }

            setSaved(true);
            router.refresh();
        } catch (saveError) {
            setError(
                saveError instanceof Error
                    ? saveError.message
                    : "Unable to save product."
            );
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="space-y-8">
            <header className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div>
                    <Link
                        href="/admin/products"
                        className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--kong-muted)] transition hover:text-[var(--kong-plum)]"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to products
                    </Link>

                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--kong-copper)]">
                        {isCreateMode ? "New Product" : "Product Editor"}
                    </p>

                    <h1 className="mt-2 font-display text-4xl font-semibold tracking-[-0.04em] text-[var(--kong-plum)]">
                        {form.name || "Untitled product"}
                    </h1>

                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--kong-muted)]">
                        {form.product_code || "NEW PRODUCT"} ·{" "}
                        {form.slug || "new-product"}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <StatusPill
                        published={form.is_published}
                        catalogStatus={form.catalog_status}
                    />

                    {saved && (
                        <span className="inline-flex items-center gap-2 rounded-full bg-[var(--kong-success)]/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--kong-success)]">
                            <Check className="h-3.5 w-3.5" />
                            Saved
                        </span>
                    )}

                    <Button
                        type="button"
                        onClick={handleSave}
                        disabled={saving}
                    >
                        <Save className="mr-2 h-4 w-4" />
                        {saving
                            ? isCreateMode
                                ? "Creating..."
                                : "Saving..."
                            : isCreateMode
                                ? "Create product"
                                : "Save changes"}
                    </Button>
                </div>
            </header>

            {error && (
                <div className="rounded-[18px] border border-[var(--kong-error)]/20 bg-[var(--kong-error)]/5 px-5 py-4 text-sm font-medium text-[var(--kong-error)]">
                    {error}
                </div>
            )}

            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
                <div className="space-y-6">
                    <FormSection
                        eyebrow="Identity"
                        title="Product information"
                        description="Core catalogue information used across the Kong storefront."
                    >
                        <div className="grid gap-5 md:grid-cols-2">
                            <FormField label="Product name" required>
                                <AdminInput
                                    value={form.name}
                                    onChange={(event) =>
                                        updateField("name", event.target.value)
                                    }
                                />
                            </FormField>

                            <FormField label="Product code" required>
                                <AdminInput
                                    value={form.product_code}
                                    onChange={(event) =>
                                        updateField(
                                            "product_code",
                                            event.target.value
                                        )
                                    }
                                />
                            </FormField>

                            <FormField
                                label="Slug"
                                required
                                hint="Use a clean lowercase URL slug."
                            >
                                <AdminInput
                                    value={form.slug}
                                    onChange={(event) =>
                                        updateField("slug", event.target.value)
                                    }
                                />
                            </FormField>

                            <FormField label="Brand display name">
                                <AdminInput
                                    value={form.brand_display_name}
                                    onChange={(event) =>
                                        updateField(
                                            "brand_display_name",
                                            event.target.value
                                        )
                                    }
                                />
                            </FormField>

                            <FormField label="Category">
                                <AdminSelect
                                    value={form.category_id}
                                    onChange={(event) =>
                                        updateField(
                                            "category_id",
                                            event.target.value
                                        )
                                    }
                                >
                                    <option value="">Uncategorised</option>

                                    {categories.map((category) => (
                                        <option
                                            key={category.id}
                                            value={category.id}
                                        >
                                            {category.name}
                                        </option>
                                    ))}
                                </AdminSelect>
                            </FormField>

                            <FormField
                                label="Goal tags"
                                hint="Separate multiple tags with commas."
                            >
                                <AdminInput
                                    value={form.goal_tags}
                                    onChange={(event) =>
                                        updateField(
                                            "goal_tags",
                                            event.target.value
                                        )
                                    }
                                />
                            </FormField>
                        </div>
                    </FormSection>

                    <FormSection
                        eyebrow="Content"
                        title="Product story"
                        description="Customer-facing copy that explains the product and its intended use."
                    >
                        <div className="space-y-5">
                            <FormField label="Short description">
                                <AdminTextarea
                                    value={form.short_description}
                                    onChange={(event) =>
                                        updateField(
                                            "short_description",
                                            event.target.value
                                        )
                                    }
                                />
                            </FormField>

                            <FormField label="Long description">
                                <AdminTextarea
                                    value={form.long_description}
                                    onChange={(event) =>
                                        updateField(
                                            "long_description",
                                            event.target.value
                                        )
                                    }
                                    className="min-h-44"
                                />
                            </FormField>

                            <FormField label="Key ingredients">
                                <AdminTextarea
                                    value={form.key_ingredients}
                                    onChange={(event) =>
                                        updateField(
                                            "key_ingredients",
                                            event.target.value
                                        )
                                    }
                                />
                            </FormField>

                            <FormField
                                label="Benefits"
                                hint="Enter one benefit per line."
                            >
                                <AdminTextarea
                                    value={form.benefits}
                                    onChange={(event) =>
                                        updateField(
                                            "benefits",
                                            event.target.value
                                        )
                                    }
                                />
                            </FormField>

                            <div className="grid gap-5 md:grid-cols-2">
                                <FormField label="How to use">
                                    <AdminTextarea
                                        value={form.how_to_use}
                                        onChange={(event) =>
                                            updateField(
                                                "how_to_use",
                                                event.target.value
                                            )
                                        }
                                    />
                                </FormField>

                                <FormField label="Warnings">
                                    <AdminTextarea
                                        value={form.warnings}
                                        onChange={(event) =>
                                            updateField(
                                                "warnings",
                                                event.target.value
                                            )
                                        }
                                    />
                                </FormField>
                            </div>
                        </div>
                    </FormSection>

                    <FormSection
                        eyebrow="Commercial"
                        title="Pricing & positioning"
                        description="Product-level commercial values and merchandising flags."
                    >
                        <div className="grid gap-5 md:grid-cols-2">
                            <FormField label="MRP" required>
                                <AdminInput
                                    value={form.mrp}
                                    onChange={(event) =>
                                        updateField("mrp", event.target.value)
                                    }
                                    type="number"
                                    min="0"
                                    step="0.01"
                                />
                            </FormField>

                            <FormField label="Sale price">
                                <AdminInput
                                    value={form.sale_price}
                                    onChange={(event) =>
                                        updateField(
                                            "sale_price",
                                            event.target.value
                                        )
                                    }
                                    type="number"
                                    min="0"
                                    step="0.01"
                                />
                            </FormField>

                            <ToggleField
                                label="Bestseller"
                                enabled={form.is_bestseller}
                                onChange={(value) =>
                                    updateField("is_bestseller", value)
                                }
                            />

                            <ToggleField
                                label="New launch"
                                enabled={form.is_new_launch}
                                onChange={(value) =>
                                    updateField("is_new_launch", value)
                                }
                            />

                            <ToggleField
                                label="Limited edition"
                                enabled={form.is_limited_edition}
                                onChange={(value) =>
                                    updateField(
                                        "is_limited_edition",
                                        value
                                    )
                                }
                            />
                        </div>
                    </FormSection>

                    <FormSection
                        eyebrow="Publishing"
                        title="Catalogue visibility"
                        description="Control whether this product is available on the customer storefront."
                    >
                        <div className="grid gap-5 md:grid-cols-2">
                            <FormField label="Catalog status">
                                <AdminInput
                                    value={form.catalog_status}
                                    onChange={(event) =>
                                        updateField(
                                            "catalog_status",
                                            event.target.value
                                        )
                                    }
                                />
                            </FormField>

                            <FormField
                                label="Stock status"
                                hint="This does not change variant stock quantities."
                            >
                                <AdminInput
                                    value={form.stock_status}
                                    onChange={(event) =>
                                        updateField(
                                            "stock_status",
                                            event.target.value
                                        )
                                    }
                                />
                            </FormField>

                            <ToggleField
                                label="Published on storefront"
                                enabled={form.is_published}
                                onChange={(value) =>
                                    updateField("is_published", value)
                                }
                            />
                        </div>
                    </FormSection>

                    <FormSection
                        eyebrow="SEO"
                        title="Search metadata"
                        description="Search engine metadata stored directly on the product."
                    >
                        <div className="space-y-5">
                            <FormField label="Meta title">
                                <AdminInput
                                    value={form.meta_title}
                                    onChange={(event) =>
                                        updateField(
                                            "meta_title",
                                            event.target.value
                                        )
                                    }
                                />
                            </FormField>

                            <FormField label="Meta description">
                                <AdminTextarea
                                    value={form.meta_description}
                                    onChange={(event) =>
                                        updateField(
                                            "meta_description",
                                            event.target.value
                                        )
                                    }
                                />
                            </FormField>

                            <FormField
                                label="Source notes"
                                hint="Internal Admin notes. These are not customer-facing."
                            >
                                <AdminTextarea
                                    value={form.source_notes}
                                    onChange={(event) =>
                                        updateField(
                                            "source_notes",
                                            event.target.value
                                        )
                                    }
                                />
                            </FormField>
                        </div>
                    </FormSection>

                    {product && (
                        <ReadOnlyProductData product={product} />
                    )}
                </div>

                <aside className="space-y-6">
                    <div className="sticky top-6 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--kong-plum)] p-6 text-white shadow-[var(--shadow-medium)]">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                                <Package className="h-5 w-5" />
                            </div>

                            <div>
                                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--kong-copper-light)]">
                                    Catalogue status
                                </p>

                                <p className="mt-1 font-display text-lg font-semibold">
                                    {getStatusLabel(
                                        form.is_published,
                                        form.catalog_status
                                    )}
                                </p>
                            </div>
                        </div>

                        {product ? (
                            <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                                <SummaryRow
                                    label="Variants"
                                    value={String(product.variants.length)}
                                />

                                <SummaryRow
                                    label="Images"
                                    value={String(product.images.length)}
                                />

                                <SummaryRow
                                    label="Ingredients"
                                    value={String(product.ingredients.length)}
                                />

                                <SummaryRow
                                    label="Nutrition rows"
                                    value={String(product.nutrition.length)}
                                />
                            </div>
                        ) : (
                            <div className="mt-6 rounded-[16px] bg-white/10 p-4">
                                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--kong-copper-light)]">
                                    Creation mode
                                </p>

                                <p className="mt-2 text-sm leading-6 text-white/75">
                                    The product will start as a draft. Variants,
                                    inventory, ingredients, nutrition and media
                                    are configured separately.
                                </p>
                            </div>
                        )}

                        <div className="mt-6 rounded-[16px] bg-white/10 p-4">
                            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--kong-copper-light)]">
                                Inventory
                            </p>

                            <p className="mt-2 text-sm leading-6 text-white/75">
                                Variant inventory remains protected here.
                                Stock quantities are not changed by this save.
                            </p>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}

function ReadOnlyProductData({
    product,
}: {
    product: AdminProductDetail;
}) {
    return (
        <>
            <FormSection
                eyebrow="Variants"
                title="Product variants"
                description="Variant editing will be enabled in the dedicated catalogue variant milestone."
            >
                {product.variants.length === 0 ? (
                    <EmptyState text="No variants configured." />
                ) : (
                    <div className="space-y-4">
                        {product.variants.map((variant) => (
                            <div
                                key={variant.id}
                                className="rounded-[18px] border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] p-5"
                            >
                                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                                    <div>
                                        <p className="font-display text-sm font-semibold text-[var(--kong-plum)]">
                                            {variant.flavour || "Default variant"}
                                        </p>

                                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--kong-muted)]">
                                            {variant.sku}
                                        </p>
                                    </div>

                                    {variant.is_default && (
                                        <span className="rounded-full bg-[var(--kong-plum)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white">
                                            Default
                                        </span>
                                    )}
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                    <ReadonlyValue
                                        label="Flavour"
                                        value={variant.flavour}
                                    />

                                    <ReadonlyValue
                                        label="Size"
                                        value={variant.size_weight}
                                    />

                                    <ReadonlyValue
                                        label="Servings"
                                        value={
                                            variant.servings === null
                                                ? null
                                                : String(variant.servings)
                                        }
                                    />

                                    <ReadonlyValue
                                        label="Stock"
                                        value={
                                            variant.stock_qty === null
                                                ? "Not tracked"
                                                : String(variant.stock_qty)
                                        }
                                    />

                                    <ReadonlyValue
                                        label="MRP"
                                        value={formatPrice(variant.mrp)}
                                    />

                                    <ReadonlyValue
                                        label="Sale price"
                                        value={formatPrice(variant.sale_price)}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </FormSection>

            <FormSection
                eyebrow="Ingredients"
                title="Ingredients"
                description="Ingredient editing will be enabled in the relational-data milestone."
            >
                {product.ingredients.length === 0 ? (
                    <EmptyState text="No ingredients configured." />
                ) : (
                    <div className="divide-y divide-[var(--border-subtle)] rounded-[18px] border border-[var(--border-subtle)]">
                        {product.ingredients.map((ingredient) => (
                            <div
                                key={ingredient.id}
                                className="grid gap-2 px-5 py-4 sm:grid-cols-[1fr_auto]"
                            >
                                <span className="text-sm font-medium text-[var(--kong-ink)]">
                                    {ingredient.ingredient}
                                </span>

                                <span className="text-sm text-[var(--kong-muted)]">
                                    {ingredient.amount_claim || "—"}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </FormSection>

            <FormSection
                eyebrow="Nutrition"
                title="Nutrition"
                description="Nutrition editing will be enabled in the relational-data milestone."
            >
                {product.nutrition.length === 0 ? (
                    <EmptyState text="No nutrition information configured." />
                ) : (
                    <div className="divide-y divide-[var(--border-subtle)] rounded-[18px] border border-[var(--border-subtle)]">
                        {product.nutrition.map((nutrient) => (
                            <div
                                key={nutrient.id}
                                className="grid gap-2 px-5 py-4 sm:grid-cols-[1fr_auto]"
                            >
                                <span className="text-sm font-medium text-[var(--kong-ink)]">
                                    {nutrient.nutrient_name}
                                </span>

                                <span className="text-sm text-[var(--kong-muted)]">
                                    {nutrient.amount_claim}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </FormSection>

            <FormSection
                eyebrow="Media"
                title="Product images"
                description="Image replacement and ordering will be connected to Supabase Storage separately."
            >
                {product.images.length === 0 ? (
                    <EmptyState text="No product images configured." />
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                        {product.images.map((image) => (
                            <div
                                key={image.id}
                                className="overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--kong-porcelain)]"
                            >
                                <div className="aspect-square overflow-hidden bg-[var(--kong-stone-light)]">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={image.image_url}
                                        alt={image.alt_text || product.name}
                                        className="h-full w-full object-contain p-6"
                                    />
                                </div>

                                <div className="border-t border-[var(--border-subtle)] p-4">
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--kong-muted)]">
                                            {image.image_type || "gallery"}
                                        </span>

                                        <span className="text-xs text-[var(--kong-muted)]">
                                            Order {image.sort_order ?? 0}
                                        </span>
                                    </div>

                                    <p className="mt-2 truncate text-xs text-[var(--kong-ink-soft)]">
                                        {image.alt_text || "No alt text"}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </FormSection>
        </>
    );
}

function ToggleField({
    label,
    enabled,
    onChange,
}: {
    label: string;
    enabled: boolean;
    onChange: (value: boolean) => void;
}) {
    return (
        <button
            type="button"
            onClick={() => onChange(!enabled)}
            className="flex min-h-[58px] items-center justify-between rounded-[14px] border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] px-4 py-3 text-left transition hover:border-[var(--kong-copper)]"
        >
            <span className="text-sm font-medium text-[var(--kong-ink)]">
                {label}
            </span>

            <span
                className={[
                    "rounded-full px-3 py-1 font-mono text-[9px] uppercase tracking-[0.12em]",
                    enabled
                        ? "bg-[var(--kong-plum)] text-white"
                        : "bg-[var(--kong-stone)] text-[var(--kong-muted)]",
                ].join(" ")}
            >
                {enabled ? "Yes" : "No"}
            </span>
        </button>
    );
}

function ReadonlyValue({
    label,
    value,
}: {
    label: string;
    value: string | null;
}) {
    return (
        <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--kong-muted)]">
                {label}
            </p>

            <p className="mt-1 text-sm font-medium text-[var(--kong-ink)]">
                {value || "—"}
            </p>
        </div>
    );
}

function SummaryRow({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-white/60">{label}</span>
            <span className="font-mono text-xs text-white">{value}</span>
        </div>
    );
}

function EmptyState({ text }: { text: string }) {
    return (
        <div className="rounded-[18px] border border-dashed border-[var(--border-medium)] bg-[var(--kong-porcelain)] px-5 py-8 text-center text-sm text-[var(--kong-muted)]">
            {text}
        </div>
    );
}

function StatusPill({
    published,
    catalogStatus,
}: {
    published: boolean;
    catalogStatus: string | null;
}) {
    return (
        <span className="rounded-full border border-[var(--border-subtle)] bg-white px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--kong-plum)]">
            {getStatusLabel(published, catalogStatus)}
        </span>
    );
}

function getStatusLabel(
    published: boolean,
    catalogStatus: string | null
) {
    if (catalogStatus?.toLowerCase().includes("inactive")) {
        return "Archived";
    }

    return published ? "Published" : "Draft";
}

function formatPrice(value: number | null) {
    if (value === null) return "—";

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(value);
}
