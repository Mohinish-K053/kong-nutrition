import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AddToCartButton } from "@/components/products/add-to-cart-button";
import { createClient } from "@/lib/supabase/server";

interface ProductPageProps {
    params: Promise<{ slug: string }>;
}

async function getProduct(slug: string) {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("products")
        .select(`
      id,
      product_code,
      name,
      slug,
      brand_display_name,
      goal_tags,
      short_description,
      long_description,
      key_ingredients,
      benefits,
      how_to_use,
      warnings,
      mrp,
      sale_price,
      is_bestseller,
      is_new_launch,
      is_limited_edition,
      catalog_status,
      stock_status,
      is_published,
      categories (
        name,
        slug
      ),
      product_variants (
        id,
        sku,
        flavour,
        size_weight,
        servings,
        mrp,
        sale_price,
        stock_qty,
        is_default
      ),
      product_nutrition (
        id,
        nutrient_name,
        amount_claim,
        sort_order
      ),
      product_ingredients (
        id,
        ingredient,
        amount_claim,
        sort_order
      ),
      product_images (
        id,
        image_url,
        alt_text,
        image_type,
        sort_order
      )
    `)
        .eq("slug", slug)
        .eq("is_published", true)
        .single();

    if (error) {
        console.error(
            "Failed to fetch product:",
            JSON.stringify(error, null, 2)
        );
        return null;
    }

    return data;
}

function formatPrice(price: number | null) {
    if (price === null) {
        return "Price available soon";
    }

    return `₹${price.toLocaleString("en-IN")}`;
}

export default async function ProductPage({
    params,
}: ProductPageProps) {
    const { slug } = await params;
    const product = await getProduct(slug);

    if (!product) {
        notFound();
    }

    const category = Array.isArray(product.categories)
        ? product.categories[0]
        : product.categories;

    const variants = [...(product.product_variants ?? [])].sort(
        (a, b) => Number(b.is_default) - Number(a.is_default)
    );

    const images = [...(product.product_images ?? [])].sort(
        (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
    );

    const nutrition = [...(product.product_nutrition ?? [])].sort(
        (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
    );
    const ingredients = [...(product.product_ingredients ?? [])].sort(
        (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
    );

    const goalTags = (product.goal_tags ?? []) as string[];
    const benefits = (product.benefits ?? []) as string[];

    const price = product.sale_price ?? product.mrp;

    return (
        <main className="min-h-screen bg-black text-white">
            <div className="mx-auto max-w-7xl px-6 py-10 md:px-10 md:py-16">
                <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 transition-colors hover:text-white"
                >
                    <ArrowLeft size={16} />
                    Back to Shop
                </Link>

                <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
                    {/* Product media */}
                    <div>
                        <div className="relative aspect-square overflow-hidden border border-white/10 bg-zinc-900">
                            {images[0]?.image_url ? (
                                <img
                                    src={images[0].image_url}
                                    alt={images[0].alt_text ?? product.name}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center bg-linear-to-br from-zinc-800 to-black">
                                    <span className="text-7xl font-black tracking-tight text-white/10">
                                        KONG
                                    </span>
                                </div>
                            )}

                            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                                {product.is_bestseller && (
                                    <span className="bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                                        Bestseller
                                    </span>
                                )}

                                {product.is_new_launch && (
                                    <span className="bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
                                        New
                                    </span>
                                )}

                                {product.is_limited_edition && (
                                    <span className="border border-white/30 bg-black/70 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                                        Limited
                                    </span>
                                )}
                            </div>
                        </div>

                        {images.length > 1 && (
                            <div className="mt-4 grid grid-cols-4 gap-3">
                                {images.slice(0, 4).map((image) => (
                                    <div
                                        key={image.id}
                                        className="aspect-square overflow-hidden border border-white/10 bg-zinc-900"
                                    >
                                        <img
                                            src={image.image_url}
                                            alt={image.alt_text ?? product.name}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product information */}
                    <div className="flex flex-col">
                        <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-500">
                            {category?.name ?? "KONG NUTRITION"}
                        </p>

                        <h1 className="mt-4 text-4xl font-black uppercase tracking-tight md:text-6xl">
                            {product.name}
                        </h1>

                        {product.brand_display_name && (
                            <p className="mt-4 text-sm font-semibold text-zinc-400">
                                {product.brand_display_name}
                            </p>
                        )}

                        {product.short_description && (
                            <p className="mt-6 text-lg leading-8 text-zinc-300">
                                {product.short_description}
                            </p>
                        )}

                        <div className="mt-8 flex items-center gap-4">
                            <span className="text-3xl font-black">
                                {formatPrice(price)}
                            </span>

                            {product.sale_price !== null &&
                                product.mrp !== null &&
                                product.sale_price < product.mrp && (
                                    <span className="text-lg text-zinc-500 line-through">
                                        {formatPrice(product.mrp)}
                                    </span>
                                )}
                        </div>

                        {/* Variants */}
                        {variants.length > 0 && (
                            <div className="mt-8">
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                                    Available Options
                                </p>

                                <div className="mt-3 space-y-3">
                                    {variants.map((variant) => {
                                        const variantPrice =
                                            variant.sale_price ?? variant.mrp;

                                        return (
                                            <div
                                                key={variant.id}
                                                className="flex items-center justify-between border border-white/10 bg-zinc-950 p-4"
                                            >
                                                <div>
                                                    <p className="font-bold">
                                                        {variant.flavour || "Standard"}
                                                    </p>

                                                    <div className="mt-1 flex flex-wrap gap-3 text-sm text-zinc-400">
                                                        {variant.size_weight && (
                                                            <span>{variant.size_weight}</span>
                                                        )}

                                                        {variant.servings && (
                                                            <span>{variant.servings} servings</span>
                                                        )}

                                                        <span>SKU: {variant.sku}</span>
                                                    </div>
                                                </div>

                                                <div className="text-right">
                                                    <p className="font-bold">
                                                        {formatPrice(variantPrice)}
                                                    </p>

                                                    <p className="mt-1 text-xs font-semibold text-zinc-500">
                                                        Available
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                            {price !== null && (
                                <AddToCartButton
                                    productId={product.id}
                                    name={product.name}
                                    slug={product.slug}
                                    price={price}
                                />
                            )}

                            <Button type="button" variant="outline">
                                <ShieldCheck className="mr-2" size={18} />
                                Authenticity
                            </Button>
                        </div>

                        {/* Product metadata */}
                        <div className="mt-10 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                                    Product Code
                                </p>
                                <p className="mt-2 font-semibold">
                                    {product.product_code}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                                    Availability
                                </p>
                                <p className="mt-2 font-semibold">
                                    {product.stock_status ?? "Available"}
                                </p>
                            </div>
                        </div>

                        {/* Goals */}
                        {goalTags.length > 0 && (
                            <div className="mt-8">
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                                    Goals
                                </p>

                                <div className="mt-3 flex flex-wrap gap-2">
                                    {goalTags.map((goal) => (
                                        <span
                                            key={goal}
                                            className="border border-white/10 px-3 py-2 text-sm font-semibold"
                                        >
                                            {goal}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Product details */}
                <section className="mt-20 border-t border-white/10 pt-16">
                    <div className="grid gap-16 lg:grid-cols-2">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-500">
                                Product Details
                            </p>

                            {product.long_description && (
                                <p className="mt-5 whitespace-pre-line text-lg leading-8 text-zinc-300">
                                    {product.long_description}
                                </p>
                            )}

                            {product.key_ingredients && (
                                <div className="mt-10">
                                    <h2 className="text-2xl font-black uppercase">
                                        Key Ingredients
                                    </h2>

                                    <p className="mt-4 whitespace-pre-line leading-7 text-zinc-400">
                                        {product.key_ingredients}
                                    </p>
                                </div>
                            )}

                            {benefits.length > 0 && (
                                <div className="mt-10">
                                    <h2 className="text-2xl font-black uppercase">
                                        Benefits
                                    </h2>

                                    <ul className="mt-4 space-y-3">
                                        {benefits.map((benefit) => (
                                            <li
                                                key={benefit}
                                                className="flex gap-3 text-zinc-300"
                                            >
                                                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-red-500" />
                                                <span>{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        <div>
                            {nutrition.length > 0 && (
                                <div>
                                    <h2 className="text-2xl font-black uppercase">
                                        Nutrition
                                    </h2>

                                    <div className="mt-5 overflow-hidden border border-white/10">
                                        {nutrition.map((item) => (
                                            <div
                                                key={item.id}
                                                className="flex justify-between gap-6 border-b border-white/10 px-5 py-4 last:border-b-0"
                                            >
                                                <span className="font-semibold text-zinc-300">
                                                    {item.nutrient_name}
                                                </span>

                                                <span className="text-right text-zinc-400">
                                                    {item.amount_claim}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {ingredients.length > 0 && (
                                <div className="mt-12">
                                    <h2 className="text-2xl font-black uppercase">
                                        Ingredients
                                    </h2>

                                    <div className="mt-5 space-y-3">
                                        {ingredients.map((item) => (
                                            <div
                                                key={item.id}
                                                className="flex justify-between gap-6 border-b border-white/10 pb-3"
                                            >
                                                <span className="text-zinc-300">
                                                    {item.ingredient}
                                                </span>

                                                {item.amount_claim && (
                                                    <span className="text-right text-zinc-500">
                                                        {item.amount_claim}
                                                    </span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Usage & warnings */}
                {(product.how_to_use || product.warnings) && (
                    <section className="mt-20 grid gap-6 border-t border-white/10 pt-16 md:grid-cols-2">
                        {product.how_to_use && (
                            <div className="border border-white/10 bg-zinc-950 p-8">
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                                    How To Use
                                </p>

                                <p className="mt-4 whitespace-pre-line leading-7 text-zinc-300">
                                    {product.how_to_use}
                                </p>
                            </div>
                        )}

                        {product.warnings && (
                            <div className="border border-white/10 bg-zinc-950 p-8">
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                                    Warnings
                                </p>

                                <p className="mt-4 whitespace-pre-line leading-7 text-zinc-300">
                                    {product.warnings}
                                </p>
                            </div>
                        )}
                    </section>
                )}
            </div>
        </main>
    );
}