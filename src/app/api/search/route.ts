import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() ?? "";

  if (q.length < 2) {
    return NextResponse.json({ products: [] });
  }

  const supabase = await createClient();

  const searchTerm = q.replace(/[%_,]/g, " ");

  const { data, error } = await supabase
    .from("products")
    .select("id, name, slug, brand_display_name, sale_price, mrp")
    .eq("is_published", true)
    .or(
      `name.ilike.%${searchTerm}%,brand_display_name.ilike.%${searchTerm}%,product_code.ilike.%${searchTerm}%`
    )
    .order("name", { ascending: true })
    .limit(6);

  if (error) {
    console.error(
      "Search error:",
      JSON.stringify(error, null, 2)
    );

    return NextResponse.json(
      { products: [] },
      { status: 500 }
    );
  }

  return NextResponse.json({
    products: data ?? [],
  });
}