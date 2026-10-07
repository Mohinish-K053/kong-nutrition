import { createClient } from "@/lib/supabase/server";

interface GetProductsOptions {
    category?: string;
    query?: string;
    sort?: string;
    minPrice?: number;
    maxPrice?: number;
}

function selectPrimaryImage(
    images: {
        id: string;
        image_url: string | null;
        alt_text: string | null;
        image_type: string | null;
        sort_order: number | null;
    }[]
) {
    const validImages = images
        .filter(
            (image) =>
                typeof image.image_url === "string" &&
                image.image_url.trim().length > 0
        )
        .sort((a, b) => {
            const aType =
                a.image_type?.toLowerCase() === "primary"
                    ? 0
                    : 1;

            const bType =
                b.image_type?.toLowerCase() === "primary"
                    ? 0
                    : 1;

            if (aType !== bType) {
                return aType - bType;
            }

            return (
                (a.sort_order ?? 0) -
                (b.sort_order ?? 0)
            );
        });

    return validImages[0]?.image_url?.trim() ?? null;
}

/**
 * Catalogue rule:
 *
 * - Normal Whey products are removed.
 * - Hybrid Whey products remain available.
 */
function isAllowedCatalogueProduct(product: {
    name?: string | null;
}) {
    const name = String(product.name ?? "")
        .trim()
        .toLowerCase();

    if (!name) {
        return true;
    }

    const isWheyProduct = name.includes("whey");
    const isHybridWhey = name.includes("hybrid whey");

    if (isWheyProduct && !isHybridWhey) {
        return false;
    }

    return true;
}

export async function getProducts(
    options: GetProductsOptions = {}
) {
    const supabase = await createClient();

    let query = supabase
        .from("products")
        .select(`
            id,
            product_code,
            name,
            slug,
            brand_display_name,
            mrp,
            sale_price,
            is_bestseller,
            is_new_launch,
            catalog_status,
            is_published,
            category_id,
            goal_tags,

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

            product_images (
                id,
                image_url,
                alt_text,
                image_type,
                sort_order
            )
        `)
        .eq("is_published", true);

    /*
     * CATEGORY FILTER
     */
    if (options.category) {
        const {
            data: category,
            error: categoryError,
        } = await supabase
            .from("categories")
            .select("id, name, slug")
            .eq("slug", options.category)
            .single();

        if (categoryError || !category) {
            console.error(
                "Failed to find category:",
                JSON.stringify(categoryError, null, 2)
            );

            return [];
        }

        query = query.eq(
            "category_id",
            category.id
        );
    }

    /*
     * SEARCH
     */
    if (options.query) {
        const searchTerm =
            options.query.trim().toLowerCase();

        if (searchTerm) {
            const {
                data: searchableProducts,
                error: searchError,
            } = await supabase
                .from("products")
                .select(`
                    id,
                    name,
                    brand_display_name,
                    product_code,
                    goal_tags
                `)
                .eq("is_published", true);

            if (searchError) {
                console.error(
                    "Failed to search products:",
                    JSON.stringify(searchError, null, 2)
                );

                return [];
            }

            const matchingIds = (
                searchableProducts ?? []
            )
                .filter(isAllowedCatalogueProduct)
                .filter((product) => {
                    const name = String(
                        product.name ?? ""
                    ).toLowerCase();

                    const brand = String(
                        product.brand_display_name ?? ""
                    ).toLowerCase();

                    const productCode = String(
                        product.product_code ?? ""
                    ).toLowerCase();

                    const goalTags = Array.isArray(
                        product.goal_tags
                    )
                        ? product.goal_tags
                              .map((tag) =>
                                  String(tag).toLowerCase()
                              )
                              .join(" ")
                        : String(
                              product.goal_tags ?? ""
                          ).toLowerCase();

                    return (
                        name.includes(searchTerm) ||
                        brand.includes(searchTerm) ||
                        productCode.includes(searchTerm) ||
                        goalTags.includes(searchTerm)
                    );
                })
                .map((product) => product.id);

            if (matchingIds.length === 0) {
                return [];
            }

            query = query.in(
                "id",
                matchingIds
            );
        }
    }

    /*
     * PRICE FILTERS
     */
    if (
        options.minPrice !== undefined &&
        Number.isFinite(options.minPrice)
    ) {
        query = query.gte(
            "sale_price",
            options.minPrice
        );
    }

    if (
        options.maxPrice !== undefined &&
        Number.isFinite(options.maxPrice)
    ) {
        query = query.lte(
            "sale_price",
            options.maxPrice
        );
    }

    /*
     * SORTING
     */
    switch (options.sort) {
        case "price-asc":
            query = query.order("sale_price", {
                ascending: true,
                nullsFirst: false,
            });
            break;

        case "price-desc":
            query = query.order("sale_price", {
                ascending: false,
                nullsFirst: false,
            });
            break;

        case "name":
            query = query.order("name", {
                ascending: true,
            });
            break;

        default:
            query = query.order("created_at", {
                ascending: true,
            });
    }

    /*
     * FETCH PRODUCTS
     */
    const { data, error } = await query;

    if (error) {
        console.error(
            "Failed to fetch products:",
            JSON.stringify(error, null, 2)
        );

        return [];
    }

    /*
     * NORMALIZE PRODUCT DATA
     *
     * Primary images are preferred.
     *
     * Inventory rules:
     *
     * - stock_qty > 0 = available
     * - stock_qty = 0 = out of stock
     * - stock_qty = null = inventory unconfirmed
     * - no variants = inventory unconfirmed
     *
     * Missing inventory is NEVER treated as available.
     */
    return (data ?? [])
        .filter(isAllowedCatalogueProduct)
        .map((product) => {
            const productImages =
                product.product_images ?? [];

            const image =
                selectPrimaryImage(productImages);

            const variants = [
                ...(product.product_variants ?? []),
            ].sort((a, b) => {
                if (
                    Boolean(a.is_default) !==
                    Boolean(b.is_default)
                ) {
                    return a.is_default ? -1 : 1;
                }

                return String(
                    a.size_weight ?? ""
                ).localeCompare(
                    String(
                        b.size_weight ?? ""
                    )
                );
            });

            /*
             * Only positive stock is available.
             *
             * NULL is deliberately NOT treated as available.
             */
            const availableVariants =
                variants.filter(
                    (variant) =>
                        typeof variant.stock_qty ===
                            "number" &&
                        variant.stock_qty > 0
                );

            /*
             * Inventory is considered configured only when
             * at least one variant exists and has an explicit
             * numeric stock quantity.
             */
            const hasConfiguredInventory =
                variants.length > 0 &&
                variants.some(
                    (variant) =>
                        typeof variant.stock_qty ===
                        "number"
                );

            const hasAvailableVariant =
                availableVariants.length > 0;

            const hasVariants =
                variants.length > 0;

            const defaultVariant =
                variants.find(
                    (variant) =>
                        variant.is_default
                ) ??
                variants[0] ??
                null;

            const lowestVariantPrice = variants
                .map(
                    (variant) =>
                        variant.sale_price ??
                        variant.mrp
                )
                .filter(
                    (price): price is number =>
                        typeof price === "number" &&
                        Number.isFinite(price)
                )
                .sort(
                    (a, b) => a - b
                )[0];

            const lowestVariantMrp = variants
                .map(
                    (variant) => variant.mrp
                )
                .filter(
                    (price): price is number =>
                        typeof price === "number" &&
                        Number.isFinite(price)
                )
                .sort(
                    (a, b) => a - b
                )[0];

            const price =
                lowestVariantPrice ??
                product.sale_price ??
                product.mrp ??
                null;

            const mrp =
                lowestVariantMrp ??
                product.mrp ??
                null;

            const discountPercentage =
                mrp !== null &&
                price !== null &&
                mrp > price
                    ? Math.round(
                          ((mrp - price) /
                              mrp) *
                              100
                      )
                    : 0;

            return {
                ...product,

                image,

                variants,

                defaultVariant,

                availableVariants,

                hasVariants,

                hasConfiguredInventory,

                hasAvailableVariant,

                price,

                mrp,

                discountPercentage,
            };
        });
}