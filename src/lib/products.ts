import { createClient } from "@/lib/supabase/server";

interface GetProductsOptions {
  category?: string;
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
    .eq("is_published", true)
    .order("created_at", { ascending: true });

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

  const { data, error } = await query;

  if (error) {
    console.error(
      "Failed to fetch products:",
      JSON.stringify(error, null, 2)
    );

    return [];
  }

  console.log(
    "Products loaded:",
    data?.length ?? 0,
    options.category
      ? `for category ${options.category}`
      : "for all categories"
  );

  return data ?? [];
}