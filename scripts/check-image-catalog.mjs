import fs from "node:fs";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config({ path: ".env.local" });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;

if (!url || !key) {
  throw new Error(
    "Missing Supabase environment variables. Check .env.local."
  );
}

const supabase = createClient(url, key);

const { data: products, error: productError } = await supabase
  .from("products")
  .select("id, name, slug, product_code")
  .eq("is_published", true)
  .order("name", { ascending: true });

if (productError) {
  throw productError;
}

const { data: variants, error: variantError } = await supabase
  .from("product_variants")
  .select(
    "id, product_id, sku, flavour, size_weight, servings, is_default"
  )
  .order("sku", { ascending: true });

if (variantError) {
  throw variantError;
}

console.log("\n=== PUBLISHED PRODUCTS ===\n");

for (const product of products ?? []) {
  console.log(
    `${product.id} | ${product.name} | ${product.product_code ?? "no-code"} | ${product.slug}`
  );

  const productVariants = (variants ?? []).filter(
    (variant) => variant.product_id === product.id
  );

  for (const variant of productVariants) {
    console.log(
      `  └─ ${variant.id} | ${variant.sku} | ${variant.flavour ?? "-"} | ${variant.size_weight ?? "-"} | ${variant.servings ?? "-"} servings | default=${variant.is_default ?? false}`
    );
  }
}

console.log(`\nProducts: ${products?.length ?? 0}`);
console.log(`Variants: ${variants?.length ?? 0}`);
