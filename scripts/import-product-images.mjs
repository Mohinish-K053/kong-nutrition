import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config({ path: ".env.local", quiet: true });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase environment variables.");
}

const supabase = createClient(supabaseUrl, supabaseKey);

const BUCKET = "product-images";
const SOURCE_DIR = path.resolve(
  "zipped",
  "kong-product-assets",
  "images",
  "Kong nutritions"
);

const imageExtensions = new Set([".png", ".jpg", ".jpeg", ".webp"]);

const files = fs
  .readdirSync(SOURCE_DIR)
  .filter((file) => imageExtensions.has(path.extname(file).toLowerCase()))
  .sort();

const productsByCode = new Map();
const variantsBySku = new Map();

const { data: products, error: productError } = await supabase
  .from("products")
  .select("id, name, product_code")
  .eq("is_published", true);

if (productError) throw productError;

for (const product of products ?? []) {
  productsByCode.set(product.product_code, product);
}

const { data: variants, error: variantError } = await supabase
  .from("product_variants")
  .select("id, product_id, sku, flavour, size_weight");

if (variantError) throw variantError;

for (const variant of variants ?? []) {
  variantsBySku.set(variant.sku, variant);
}

function normalize(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function slugify(value) {
  return normalize(value).replace(/\s+/g, "-");
}

function getHash(buffer) {
  return crypto.createHash("sha256").update(buffer).digest("hex");
}

function makeRecord({
  productCode,
  sku,
  type = "primary",
  sortOrder = 0,
  altText,
}) {
  const product = productsByCode.get(productCode);

  if (!product) {
    return {
      status: "unmatched",
      reason: `Product code not found: ${productCode}`,
    };
  }

  const variant = sku ? variantsBySku.get(sku) : null;

  if (sku && !variant) {
    return {
      status: "unmatched",
      reason: `Variant SKU not found: ${sku}`,
    };
  }

  if (variant && variant.product_id !== product.id) {
    return {
      status: "unmatched",
      reason: `Variant ${sku} does not belong to product ${productCode}`,
    };
  }

  return {
    status: "matched",
    product,
    variant: variant ?? null,
    type,
    sortOrder,
    altText: altText ?? product.name,
  };
}

/*
 * Explicit mappings based on the live catalog.
 * Anything not listed here is deliberately reported as unmatched.
 */
const mappings = {
  "kingkong creatine 250G-Front-View.png": makeRecord({
    productCode: "KN-PM-011",
    sku: "KN-CREATINE-UNF-250G",
  }),

  "kingkong glutamin 250G-Front-View.png": makeRecord({
    productCode: "KN-PM-020",
    sku: "KN-GLUTAMINE-UNF-250G",
  }),

  "kingkong lemon Amino 300G-Front-View.png": makeRecord({
    productCode: "KN-PM-014",
    sku: "KN-AMINO-LE-300G",
  }),

  "kingkong orange Amino 300G-Front-View.png": makeRecord({
    productCode: "KN-PM-014",
    sku: "KN-AMINO-OR-300G",
  }),


  "kingkong watermelon Amino 300G-Front-View.png": makeRecord({
    productCode: "KN-PM-014",
    sku: "KN-AMINO-WM-300G",
  }),

  "Kong gains Rich-Chocolate-3KG-Front-View.png": makeRecord({
    productCode: "KN-PM-015",
    sku: "KN-GAINZ-RC-3KG",
  }),

  "Kong mass rich chocolate 2.7KG-Front-View.png": makeRecord({
    productCode: "KN-PM-013",
    sku: "KN-MASS-RC-6LB",
  }),

  "kong MASS Rich-Chocolate 5.4KG-Front-View.png": makeRecord({
    productCode: "KN-PM-013",
    sku: "KN-MASS-RC-12LB",
  }),

  "kong mass strawberry and banana 2.7KG-Front-View.png": makeRecord({
    productCode: "KN-PM-013",
    sku: "KN-MASS-ST-6LB",
  }),

  "Kong muscle gainer rich chocolate 2.2KG-Front-View.png": makeRecord({
    productCode: "KN-PM-018",
    sku: "KN-MG-RC-5LB",
  }),

  "Kong muscle gainer strawberry and banana 2.2KG-Front-View.png": makeRecord({
    productCode: "KN-PM-018",
    sku: "KN-MG-ST-5LB",
  }),

  "Kong shreds cafe mocha 1.8KG-Front-View .png": makeRecord({
    productCode: "KN-PM-016",
    sku: "KN-SHREDZ-CM-4LB",
  }),

  "Kong shreds mango 1.8KG-Front-View.png": makeRecord({
    productCode: "KN-PM-016",
    sku: "KN-SHREDZ-MA-4LB",
  }),

  "Kong shreds rich chocolate 1.8KG-Front-View.png": makeRecord({
    productCode: "KN-PM-016",
    sku: "KN-SHREDZ-RC-4LB",
  }),

  "Kong Shredz  Cafe Mocha 900G-Front-View.png": makeRecord({
    productCode: "KN-PM-016",
    sku: "KN-SHREDZ-CM-2LB",
  }),

  "Kong Shredz  Rich Chocolate 900G-Front-View.png": makeRecord({
    productCode: "KN-PM-016",
    sku: "KN-SHREDZ-RC-2LB",
  }),

  "Kong Shredz Malai Kulfi 900G-Front-View .png": makeRecord({
    productCode: "KN-PM-016",
    sku: "KN-SHREDZ-MK-2LB",
  }),

  "Kong Whey  Malai Kulfi 1KG-Front-View.png": makeRecord({
    productCode: "KN-PM-017",
    sku: "KN-WHEY-MK-1KG",
  }),

  "Kong Whey Cafe Mocha 1KG-Front-View.png": makeRecord({
    productCode: "KN-PM-017",
    sku: "KN-WHEY-CM-1KG",
  }),

  "Kong whey cafe mocha 2KG-Front-View.png": makeRecord({
    productCode: "KN-PM-017",
    sku: "KN-WHEY-CM-2KG",
  }),

  "Kong whey malai kulfi 2KG-Front-View.png": makeRecord({
    productCode: "KN-PM-017",
    sku: "KN-WHEY-MK-2KG",
  }),

  "Kong Whey Mango 1KG Front-View.png": makeRecord({
    productCode: "KN-PM-017",
    sku: "KN-WHEY-MA-1KG",
  }),

  "Kong whey mango 2KG-Front-View.png": makeRecord({
    productCode: "KN-PM-017",
    sku: "KN-WHEY-MA-2KG",
  }),

  "Kong Whey Rich Chocolate 1KG Front.png": makeRecord({
    productCode: "KN-PM-017",
    sku: "KN-WHEY-RC-1KG",
  }),

  "Kong Whey Rich Chocolate 1KG back.png": makeRecord({
    productCode: "KN-PM-017",
    sku: "KN-WHEY-RC-1KG",
    type: "gallery",
    sortOrder: 1,
    altText: "Kong Whey Rich Chocolate 1KG back view",
  }),

  "Kong Whey Rich Chocolate 1KG-Infoside.png": makeRecord({
    productCode: "KN-PM-017",
    sku: "KN-WHEY-RC-1KG",
    type: "info",
    sortOrder: 2,
    altText: "Kong Whey Rich Chocolate 1KG information panel",
  }),

  "Kong whey rich chocolate 2KG-FrontView.png": makeRecord({
    productCode: "KN-PM-017",
    sku: "KN-WHEY-RC-2KG",
  }),

  "Kong-AMP-Mango-Front.jpg": makeRecord({
    productCode: "KN-PM-012",
    sku: "KN-AMP-MA-300G",
  }),

  "Kong-Hybrid-Whey-2.25KG-All-View.jpg": makeRecord({
    productCode: "KN-PM-006",
  }),

  "Kong-Hybrid-Whey-Belgian-Chocolate-1KG-Front-View.jpg": makeRecord({
    productCode: "KN-PM-006",
  }),

  "Kong-Hybrid-Whey-Belgian-Chocolate-2.25KG-Front-View.jpg": makeRecord({
    productCode: "KN-PM-006",
  }),

  "Platinum-Mass-Gainer-Chocolate-2KG-FrontView.png": makeRecord({
    productCode: "KN-PM-007",
  }),

  "Platinum-Mass-Gainer-chocolate-2KG-InfoSide.jpg": makeRecord({
    productCode: "KN-PM-007",
    type: "info",
    sortOrder: 1,
    altText: "Platinum Mass Gainer Chocolate information panel",
  }),

  "Plat-Omega3-FishOil1000mg-FrontView.jpg": makeRecord({
    productCode: "KN-PM-002",
    sku: "KN-OMEGA3-60",
  }),

  "Plat-Omega3-Fishoil-100mg-Infoside.jpg": makeRecord({
    productCode: "KN-PM-002",
    sku: "KN-OMEGA3-60",
    type: "info",
    sortOrder: 1,
    altText: "Platinum Omega Fish Oil information panel",
  }),
};

const unmatchedExpected = new Set([
  "kingkong RE-JET 300G-Front-view.png",
  "kingkong RE-JET 300G-Front-View(1).png",
  "Kong malai kulfi 1.8KG-Front-View.png",
  "protein bucket 1-Current View copy.png",
  "protein bucket 2-Current View copy.png",
  "protein bucket 3-Current View copy.png",
  "kingkong peach Amino 300G-Front-View.png",
]);

const seenHashes = new Map();

console.log(`\nFound ${files.length} image files.\n`);

let uploaded = 0;
let skipped = 0;
let unmatched = 0;

for (const file of files) {
  const fullPath = path.join(SOURCE_DIR, file);
  const buffer = fs.readFileSync(fullPath);
  const hash = getHash(buffer);

  if (seenHashes.has(hash)) {
    console.log(`SKIP DUPLICATE: ${file}`);
    console.log(`  Same content as: ${seenHashes.get(hash)}`);
    skipped++;
    continue;
  }

  seenHashes.set(hash, file);

  const mapping = mappings[file];

  if (!mapping) {
    console.log(`UNMATCHED: ${file}`);
    console.log(
      `  ${unmatchedExpected.has(file) ? "Known unresolved asset." : "No mapping defined."}`
    );
    unmatched++;
    continue;
  }

  if (mapping.status !== "matched") {
    console.log(`UNMATCHED: ${file}`);
    console.log(`  ${mapping.reason}`);
    unmatched++;
    continue;
  }

  const product = mapping.product;
  const variant = mapping.variant;

  const safeProduct = slugify(product.name);
  const safeVariant = variant
    ? slugify(variant.sku)
    : "product";

  const ext = path.extname(file).toLowerCase();
  const storagePath = `${safeProduct}/${safeVariant}/${hash.slice(0, 12)}${ext}`;

  const contentType =
    ext === ".png"
      ? "image/png"
      : ext === ".webp"
        ? "image/webp"
        : "image/jpeg";

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(storagePath, buffer, {
      contentType,
      upsert: true,
      cacheControl: "31536000",
    });

  if (uploadError) {
    throw new Error(`Upload failed for ${file}: ${uploadError.message}`);
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(BUCKET).getPublicUrl(storagePath);

  const { data: existing, error: existingError } = await supabase
    .from("product_images")
    .select("id")
    .eq("image_url", publicUrl)
    .maybeSingle();

  if (existingError) {
    throw new Error(
      `Could not check existing image for ${file}: ${existingError.message}`
    );
  }

  if (!existing) {
    const { error: insertError } = await supabase
      .from("product_images")
      .insert({
        product_id: product.id,
        variant_id: variant?.id ?? null,
        image_url: publicUrl,
        alt_text: mapping.altText,
        image_type: mapping.type,
        sort_order: mapping.sortOrder,
      });

    if (insertError) {
      throw new Error(
        `Database insert failed for ${file}: ${insertError.message}`
      );
    }
  }

  console.log(
    `IMPORTED: ${file} -> ${product.name}${variant ? ` -> ${variant.sku}` : ""}`
  );

  uploaded++;
}

console.log("\n=== IMPORT SUMMARY ===");
console.log(`Processed: ${files.length}`);
console.log(`Imported:  ${uploaded}`);
console.log(`Skipped:   ${skipped}`);
console.log(`Unmatched: ${unmatched}`);
console.log("\nNo product, variant, price, stock, or inventory records were modified.");
