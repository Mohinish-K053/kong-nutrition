import { createClient } from "@/lib/supabase/server";

interface GetProductsOptions {
  category?: string;
  query?: string;
  sort?: string;
  minPrice?: number;
  maxPrice?: number;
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
      catalog_status,
      is_published,
      category_id,
      categories (
        name,
        slug
      )
    `)
    .eq("is_published", true);

  if (options.category) {
    const { data: category, error: categoryError } =
      await supabase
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

    query = query.eq("category_id", category.id);
  }

  if (options.query) {
    const searchTerm = options.query
      .trim()
      .replace(/[%_,]/g, " ");

    if (searchTerm) {
      query = query.or(
        `name.ilike.%${searchTerm}%,brand_display_name.ilike.%${searchTerm}%,product_code.ilike.%${searchTerm}%`
      );
    }
  }

  if (
    options.minPrice !== undefined &&
    Number.isFinite(options.minPrice)
  ) {
    query = query.gte("sale_price", options.minPrice);
  }

  if (
    options.maxPrice !== undefined &&
    Number.isFinite(options.maxPrice)
  ) {
    query = query.lte("sale_price", options.maxPrice);
  }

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

  const { data, error } = await query;

  if (error) {
    console.error(
      "Failed to fetch products:",
      JSON.stringify(error, null, 2)
    );

    return [];
  }

  return data ?? [];
}