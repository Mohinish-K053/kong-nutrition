import { ProductJsonLd } from "@/components/products/product-json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { RelatedProducts } from "@/components/products/related-products";
import { ProductDetailInteractive } from "@/components/products/product-detail-interactive";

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
            category_id,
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

const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://kong-nutrition.vercel.app";

export async function generateMetadata({
    params,
}: ProductPageProps): Promise<Metadata> {
    const { slug } = await params;

    const product = await getProduct(slug);

    if (!product) {
        return {
            title: "Product Not Found",
            robots: {
                index: false,
                follow: false,
            },
        };
    }

    const description =
        product.short_description ??
        `Shop ${product.name} from Kong Nutrition.`;

    const images = [...(product.product_images ?? [])].sort(
        (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
    );

    const primaryImage = images[0]?.image_url;

    return {
        title: product.name,
        description,

        alternates: {
            canonical: `/shop/${product.slug}`,
        },

        openGraph: {
            type: "website",
            title: `${product.name} | Kong Nutrition`,
            description,
            url: `${siteUrl}/shop/${product.slug}`,
            siteName: "Kong Nutrition",
            locale: "en_IN",

            ...(primaryImage
                ? {
                      images: [
                          {
                              url: primaryImage,
                              alt: product.name,
                          },
                      ],
                  }
                : {}),
        },

        twitter: {
            card: primaryImage
                ? "summary_large_image"
                : "summary",

            title: `${product.name} | Kong Nutrition`,
            description,

            ...(primaryImage
                ? {
                      images: [primaryImage],
                  }
                : {}),
        },
    };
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
        (a, b) =>
            Number(b.is_default) -
            Number(a.is_default)
    );

    const images = [...(product.product_images ?? [])].sort(
        (a, b) =>
            (a.sort_order ?? 0) -
            (b.sort_order ?? 0)
    );

    const nutrition = [...(product.product_nutrition ?? [])].sort(
        (a, b) =>
            (a.sort_order ?? 0) -
            (b.sort_order ?? 0)
    );

    const ingredients = [
        ...(product.product_ingredients ?? []),
    ].sort(
        (a, b) =>
            (a.sort_order ?? 0) -
            (b.sort_order ?? 0)
    );

    const goalTags = (product.goal_tags ?? []) as string[];

    const benefits = (product.benefits ?? []) as string[];

    const price =
        product.sale_price ??
        product.mrp ??
        null;

    return (
        <main className="min-h-screen bg-[var(--kong-porcelain)] text-[var(--kong-ink)]">
            {/* =====================================================
                PRODUCT JSON-LD
            ===================================================== */}
            <ProductJsonLd
                name={product.name}
                description={product.short_description}
                slug={product.slug}
                productCode={product.product_code}
                brand={product.brand_display_name}
                imageUrls={images.map(
                    (image) => image.image_url
                )}
                price={price}
                variants={variants.map((variant) => ({
                    sku: variant.sku,
                    mrp: variant.mrp,
                    sale_price: variant.sale_price,
                }))}
            />

            {/* =====================================================
                PRODUCT PAGE SHELL
            ===================================================== */}
            <div className="mx-auto max-w-[1440px] px-5 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10">
                {/* =================================================
                    BREADCRUMB
                ================================================= */}
                <div className="flex items-center justify-between gap-4">
                    <Link
                        href="/shop"
                        className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-white/60 px-4 py-2.5 text-sm font-semibold text-[var(--kong-plum)] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--kong-copper)] hover:bg-white"
                    >
                        <ArrowLeft
                            size={15}
                            className="transition-transform duration-300 group-hover:-translate-x-0.5"
                        />

                        Back to Shop
                    </Link>

                    <span className="kong-eyebrow hidden text-[var(--kong-muted)] sm:block">
                        Kong / Product
                    </span>
                </div>

                {/* =================================================
                    INTERACTIVE PRODUCT HERO
                ================================================= */}
                <div className="mt-8 lg:mt-10">
                    <ProductDetailInteractive
                        productId={product.id}
                        productName={product.name}
                        slug={product.slug}
                        brandDisplayName={
                            product.brand_display_name
                        }
                        categoryName={
                            category?.name ?? null
                        }
                        basePrice={price ?? 0}
                        productSalePrice={
                            product.sale_price
                        }
                        productMrp={product.mrp}
                        variants={variants}
                        images={images}
                        isBestseller={
                            product.is_bestseller
                        }
                        isNewLaunch={
                            product.is_new_launch
                        }
                        isLimitedEdition={
                            product.is_limited_edition
                        }
                        productCode={
                            product.product_code
                        }
                        goalTags={goalTags}
                    />
                </div>

                {/* =================================================
                    PRODUCT STORY
                ================================================= */}
                <section className="mt-20 border-t border-[var(--border-subtle)] pt-12 sm:mt-28 sm:pt-16">
                    <div className="grid min-w-0 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                        <div>
                            <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                The Kong Standard
                            </p>

                            <h2 className="kong-display mt-4 max-w-xl text-4xl leading-tight text-[var(--kong-plum)] sm:text-5xl">
                                Built for what comes next.
                            </h2>

                            <p className="mt-5 max-w-lg text-base leading-7 text-[var(--kong-ink-soft)]">
                                Clear product information,
                                purposeful formulation details,
                                and a straightforward buying
                                experience — all in one place.
                            </p>
                        </div>

                        <div className="min-w-0">
                            {product.long_description && (
                                <p className="whitespace-pre-line text-lg leading-8 text-[var(--kong-ink-soft)]">
                                    {product.long_description}
                                </p>
                            )}

                            {product.key_ingredients && (
                                <div className="mt-10 border-t border-[var(--border-subtle)] pt-8">
                                    <p className="kong-eyebrow text-[var(--kong-muted)]">
                                        Key ingredients
                                    </p>

                                    <p className="mt-4 whitespace-pre-line text-base leading-7 text-[var(--kong-ink-soft)]">
                                        {
                                            product.key_ingredients
                                        }
                                    </p>
                                </div>
                            )}

                            {benefits.length > 0 && (
                                <div className="mt-10 border-t border-[var(--border-subtle)] pt-8">
                                    <p className="kong-eyebrow text-[var(--kong-muted)]">
                                        Benefits
                                    </p>

                                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                                        {benefits.map(
                                            (benefit) => (
                                                <li
                                                    key={
                                                        benefit
                                                    }
                                                    className="flex gap-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-white/50 p-4 text-sm leading-6 text-[var(--kong-ink-soft)]"
                                                >
                                                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--kong-plum)] text-[var(--kong-porcelain)]">
                                                        <Check
                                                            size={
                                                                12
                                                            }
                                                        />
                                                    </span>

                                                    <span>
                                                        {
                                                            benefit
                                                        }
                                                    </span>
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* =================================================
                    NUTRITION + INGREDIENTS
                ================================================= */}
                {(nutrition.length > 0 ||
                    ingredients.length > 0) && (
                    <section className="mt-20 border-t border-[var(--border-subtle)] pt-12 sm:mt-28 sm:pt-16">
                        <div className="mb-10">
                            <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                Product dossier
                            </p>

                            <h2 className="kong-display mt-3 text-3xl text-[var(--kong-plum)] sm:text-4xl">
                                What is inside
                            </h2>
                        </div>

                        <div className="grid min-w-0 gap-8 lg:grid-cols-2">
                            {/* Nutrition */}
                            {nutrition.length > 0 && (
                                <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-white/55">
                                    <div className="border-b border-[var(--border-subtle)] px-6 py-5">
                                        <p className="kong-eyebrow text-[var(--kong-muted)]">
                                            Nutrition
                                        </p>

                                        <h3 className="mt-2 text-xl text-[var(--kong-plum)]">
                                            Nutritional profile
                                        </h3>
                                    </div>

                                    <div>
                                        {nutrition.map(
                                            (item) => (
                                                <div
                                                    key={
                                                        item.id
                                                    }
                                                    className="grid grid-cols-[1fr_auto] gap-6 border-b border-[var(--border-subtle)] px-6 py-4 last:border-b-0"
                                                >
                                                    <span className="text-sm font-semibold text-[var(--kong-ink-soft)]">
                                                        {
                                                            item.nutrient_name
                                                        }
                                                    </span>

                                                    <span className="text-right text-sm font-medium text-[var(--kong-plum)]">
                                                        {
                                                            item.amount_claim
                                                        }
                                                    </span>
                                                </div>
                                            )
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Ingredients */}
                            {ingredients.length > 0 && (
                                <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-white/55">
                                    <div className="border-b border-[var(--border-subtle)] px-6 py-5">
                                        <p className="kong-eyebrow text-[var(--kong-muted)]">
                                            Ingredients
                                        </p>

                                        <h3 className="mt-2 text-xl text-[var(--kong-plum)]">
                                            Formula details
                                        </h3>
                                    </div>

                                    <div className="divide-y divide-[var(--border-subtle)]">
                                        {ingredients.map(
                                            (item) => (
                                                <div
                                                    key={
                                                        item.id
                                                    }
                                                    className="flex items-start justify-between gap-6 px-6 py-4"
                                                >
                                                    <span className="text-sm leading-6 text-[var(--kong-ink-soft)]">
                                                        {
                                                            item.ingredient
                                                        }
                                                    </span>

                                                    {item.amount_claim && (
                                                        <span className="shrink-0 text-right text-sm font-medium text-[var(--kong-plum)]">
                                                            {
                                                                item.amount_claim
                                                            }
                                                        </span>
                                                    )}
                                                </div>
                                            )
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {/* =================================================
                    USAGE + WARNINGS
                ================================================= */}
                {(product.how_to_use ||
                    product.warnings) && (
                    <section className="mt-20 border-t border-[var(--border-subtle)] pt-12 sm:mt-28 sm:pt-16">
                        <div className="grid min-w-0 gap-5 md:grid-cols-2">
                            {product.how_to_use && (
                                <div className="rounded-[var(--radius-lg)] bg-[var(--kong-plum)] p-7 text-[var(--kong-porcelain)] sm:p-9">
                                    <p className="kong-eyebrow text-[var(--kong-copper-light)]">
                                        How to use
                                    </p>

                                    <p className="mt-5 whitespace-pre-line text-base leading-7 text-[var(--kong-porcelain)]/80">
                                        {
                                            product.how_to_use
                                        }
                                    </p>
                                </div>
                            )}

                            {product.warnings && (
                                <div className="rounded-[var(--radius-lg)] border border-[var(--border-medium)] bg-[var(--kong-stone-light)] p-7 sm:p-9">
                                    <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                        Important information
                                    </p>

                                    <p className="mt-5 whitespace-pre-line text-base leading-7 text-[var(--kong-ink-soft)]">
                                        {product.warnings}
                                    </p>
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {/* =================================================
                    RELATED PRODUCTS
                ================================================= */}
                <section className="mt-20 border-t border-[var(--border-subtle)] pt-12 sm:mt-28 sm:pt-16">
                    <RelatedProducts
                        productId={product.id}
                        categoryId={product.category_id}
                    />
                </section>
            </div>
        </main>
    );
}