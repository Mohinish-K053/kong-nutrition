import { createAdminClient } from "@/lib/supabase/admin";

export type AdminProduct = {
  id: string;
  product_code: string;
  name: string;
  slug: string;
  brand_display_name: string | null;
  category_id: string | null;
  category_name: string | null;
  short_description: string | null;
  long_description: string | null;
  key_ingredients: string | null;
  benefits: string[] | null;
  how_to_use: string | null;
  warnings: string | null;
  goal_tags: string[] | null;
  mrp: number;
  sale_price: number | null;
  is_bestseller: boolean;
  is_new_launch: boolean;
  is_limited_edition: boolean;
  catalog_status: string | null;
  stock_status: string | null;
  is_published: boolean;
  meta_title: string | null;
  meta_description: string | null;
  source_notes: string | null;
  created_at: string;
  updated_at: string | null;
};

export type AdminProductVariant = {
  id: string;
  product_id: string | null;
  sku: string;
  flavour: string | null;
  size_weight: string | null;
  servings: number | null;
  mrp: number;
  sale_price: number | null;
  stock_qty: number | null;
  is_default: boolean;
  created_at: string | null;
};

export type AdminProductImage = {
  id: string;
  product_id: string | null;
  variant_id: string | null;
  image_url: string;
  alt_text: string | null;
  image_type: string | null;
  sort_order: number | null;
};

export type AdminProductIngredient = {
  id: string;
  product_id: string;
  ingredient: string;
  amount_claim: string | null;
  sort_order: number;
  created_at: string;
};

export type AdminProductNutrition = {
  id: string;
  product_id: string | null;
  nutrient_name: string;
  amount_claim: string;
  sort_order: number | null;
};

export type AdminCategory = {
  id: string;
  name: string;
  slug: string;
  parent_category: string | null;
  description: string | null;
  image_url: string | null;
  sort_order: number | null;
};

export type AdminProductDetail = AdminProduct & {
  variants: AdminProductVariant[];
  images: AdminProductImage[];
  ingredients: AdminProductIngredient[];
  nutrition: AdminProductNutrition[];
};

export async function getAdminProducts(): Promise<AdminProduct[]> {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("products")
    .select(`
      id,
      product_code,
      name,
      slug,
      brand_display_name,
      category_id,
      short_description,
      long_description,
      key_ingredients,
      benefits,
      goal_tags,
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
      meta_title,
      meta_description,
      source_notes,
      created_at,
      updated_at,
      categories (
        name
      )
    `)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Failed to load products: ${error.message}`);
  }

  return (data ?? []).map((product) => {
    const category = Array.isArray(product.categories)
      ? product.categories[0]
      : product.categories;

    return {
      id: product.id,
      product_code: product.product_code,
      name: product.name,
      slug: product.slug,
      brand_display_name: product.brand_display_name,
      category_id: product.category_id,
      category_name: category?.name ?? null,
      short_description: product.short_description,
      long_description: product.long_description,
      key_ingredients: product.key_ingredients,
      benefits: product.benefits,
      how_to_use: product.how_to_use,
      warnings: product.warnings,
      goal_tags: product.goal_tags,
      mrp: product.mrp,
      sale_price: product.sale_price,
      is_bestseller: product.is_bestseller,
      is_new_launch: product.is_new_launch,
      is_limited_edition: product.is_limited_edition,
      catalog_status: product.catalog_status,
      stock_status: product.stock_status,
      is_published: product.is_published,
      meta_title: product.meta_title,
      meta_description: product.meta_description,
      source_notes: product.source_notes,
      created_at: product.created_at,
      updated_at: product.updated_at,
    };
  });
}

export async function getAdminProduct(
  productId: string
): Promise<AdminProductDetail | null> {
  const supabase = createAdminClient();

  const { data: product, error: productError } = await supabase
    .from("products")
    .select(`
      id,
      product_code,
      name,
      slug,
      brand_display_name,
      category_id,
      short_description,
      long_description,
      key_ingredients,
      benefits,
      goal_tags,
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
      meta_title,
      meta_description,
      source_notes,
      created_at,
      updated_at
    `)
    .eq("id", productId)
    .maybeSingle();

  if (productError) {
    throw new Error(`Failed to load product: ${productError.message}`);
  }

  if (!product) {
    return null;
  }

  const [
    variantsResult,
    imagesResult,
    ingredientsResult,
    nutritionResult,
  ] = await Promise.all([
    supabase
      .from("product_variants")
      .select(`
        id,
        product_id,
        sku,
        flavour,
        size_weight,
        servings,
        mrp,
        sale_price,
        stock_qty,
        is_default,
        created_at
      `)
      .eq("product_id", productId)
      .order("is_default", { ascending: false })
      .order("created_at", { ascending: true }),

    supabase
      .from("product_images")
      .select(`
        id,
        product_id,
        variant_id,
        image_url,
        alt_text,
        image_type,
        sort_order
      `)
      .eq("product_id", productId)
      .order("sort_order", { ascending: true }),

    supabase
      .from("product_ingredients")
      .select(`
        id,
        product_id,
        ingredient,
        amount_claim,
        sort_order,
        created_at
      `)
      .eq("product_id", productId)
      .order("sort_order", { ascending: true }),

    supabase
      .from("product_nutrition")
      .select(`
        id,
        product_id,
        nutrient_name,
        amount_claim,
        sort_order
      `)
      .eq("product_id", productId)
      .order("sort_order", { ascending: true }),
  ]);

  if (variantsResult.error) {
    throw new Error(
      `Failed to load product variants: ${variantsResult.error.message}`
    );
  }

  if (imagesResult.error) {
    throw new Error(
      `Failed to load product images: ${imagesResult.error.message}`
    );
  }

  if (ingredientsResult.error) {
    throw new Error(
      `Failed to load product ingredients: ${ingredientsResult.error.message}`
    );
  }

  if (nutritionResult.error) {
    throw new Error(
      `Failed to load product nutrition: ${nutritionResult.error.message}`
    );
  }

  const { data: category, error: categoryError } = await supabase
    .from("categories")
    .select(`
      id,
      name,
      slug,
      parent_category,
      description,
      image_url,
      sort_order
    `)
    .eq("id", product.category_id ?? "")
    .maybeSingle();

  if (categoryError) {
    throw new Error(
      `Failed to load product category: ${categoryError.message}`
    );
  }

  return {
    ...product,
    category_name: category?.name ?? null,
    variants: variantsResult.data ?? [],
    images: imagesResult.data ?? [],
    ingredients: ingredientsResult.data ?? [],
    nutrition: nutritionResult.data ?? [],
  };
}

export async function getAdminCategories(): Promise<AdminCategory[]> {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("categories")
    .select(`
      id,
      name,
      slug,
      parent_category,
      description,
      image_url,
      sort_order
    `)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    throw new Error(`Failed to load categories: ${error.message}`);
  }

  return data ?? [];
}