import { createClient } from "@/lib/supabase/server";

export async function getProducts() {
  const supabase = await createClient();

  const { data, error } = await supabase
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
    .order("created_at", { ascending: true });

  if (error) {
    console.error(
      "Failed to fetch products:",
      JSON.stringify(error, null, 2)
    );
    return [];
  }

  console.log("Products loaded:", data?.length ?? 0);

  return data ?? [];
}