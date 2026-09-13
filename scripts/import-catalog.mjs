import dotenv from "dotenv";

dotenv.config({
  path: ".env.local",
});
import fs from "node:fs";
import path from "node:path";
import xlsx from "xlsx";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
  throw new Error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local"
  );
}

const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_SECRET_KEY
);

const workbookPath = path.join(
  process.cwd(),
  "scripts",
  "catalog.xlsx"
);

if (!fs.existsSync(workbookPath)) {
  throw new Error(
    `Workbook not found: ${workbookPath}\n\nPut your catalog Excel file at scripts/catalog.xlsx`
  );
}

const workbook = xlsx.readFile(workbookPath);

function getSheet(name) {
  const sheet = workbook.Sheets[name];

  if (!sheet) {
    throw new Error(`Missing workbook sheet: "${name}"`);
  }

  return xlsx.utils.sheet_to_json(sheet, {
    defval: null,
  });
}

function clean(value) {
  if (value === null || value === undefined) {
    return null;
  }

  const text = String(value).trim();

  return text === "" ? null : text;
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function numberOrNull(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number) ? number : null;
}

function integerOrNull(value) {
  const number = numberOrNull(value);

  return number === null ? null : Math.round(number);
}

function isActive(status) {
  return String(status ?? "")
    .trim()
    .toUpperCase() === "ACTIVE";
}

console.log("Reading Kong Nutrition catalog workbook...");

const productRows = getSheet("Product Master");
const variantRows = getSheet("Variants");
const nutritionRows = getSheet("Ingredients & Nutrition");
const categoryRows = getSheet("Categories");

console.log(`Products found: ${productRows.length}`);
console.log(`Variants found: ${variantRows.length}`);
console.log(`Ingredient/nutrition records found: ${nutritionRows.length}`);
console.log(`Category records found: ${categoryRows.length}`);

/*
|--------------------------------------------------------------------------
| 1. IMPORT CATEGORIES
|--------------------------------------------------------------------------
*/

console.log("\nImporting categories...");

const categoryMap = new Map();

for (const row of categoryRows) {
  const name = clean(
    row["Category"] ??
    row["Category Name"] ??
    row["name"]
  );

  const parentCategory = clean(
    row["Parent Category"] ??
    row["parent_category"] ??
    row["Parent"]
  );

  const description = clean(
    row["Description"] ??
    row["description"]
  );

  if (!name) {
    continue;
  }

  const slug = slugify(name);

  const { data, error } = await supabase
    .from("categories")
    .upsert(
      {
        name,
        slug,
        parent_category: parentCategory,
        description,
        sort_order: categoryMap.size,
      },
      {
        onConflict: "slug",
      }
    )
    .select("id, name, slug")
    .single();

  if (error) {
    throw new Error(
      `Category "${name}" failed: ${error.message}`
    );
  }

  categoryMap.set(name.toLowerCase(), data.id);

  console.log(`  ✓ ${name}`);
}

/*
|--------------------------------------------------------------------------
| 2. IMPORT PRODUCTS
|--------------------------------------------------------------------------
*/

console.log("\nImporting products...");

const productMap = new Map();

for (const row of productRows) {
  const productCode = clean(
    row["Product ID"] ??
    row["Product Code"] ??
    row["product_code"]
  );

  const name = clean(
    row["Canonical Product Name"] ??
    row["Product Name"] ??
    row["name"]
  );

  if (!productCode || !name) {
    console.warn(
      "Skipping product because Product ID or Product Name is missing."
    );
    continue;
  }

  const categoryName = clean(
    row["Category"] ??
    row["category"]
  );

  const categoryId = categoryName
    ? categoryMap.get(categoryName.toLowerCase()) ?? null
    : null;

  const catalogStatus = clean(
    row["Catalog Status"] ??
    row["Status"] ??
    row["catalog_status"]
  ) ?? "ACTIVE";

  const product = {
    product_code: productCode,
    name,
    slug: slugify(`${productCode}-${name}`),

    brand_display_name: clean(
      row["Brand Display Name"] ??
      row["Brand"] ??
      row["brand_display_name"]
    ),

    category_id: categoryId,

    short_description: null,
    long_description: null,

    goal_tags: [],
    key_ingredients: null,
    benefits: [],
    how_to_use: null,
    warnings: null,

    mrp: numberOrNull(
      row["Website MRP ₹"] ??
      row["MRP"] ??
      row["mrp"]
    ),

    sale_price: numberOrNull(
      row["Website Sale ₹"] ??
      row["Sale Price"] ??
      row["sale_price"]
    ),

    is_bestseller: false,
    is_new_launch: false,
    is_limited_edition: false,

    catalog_status: catalogStatus,
    source_notes: clean(
      row["Notes"] ??
      row["Source Notes"] ??
      row["source_notes"]
    ),

    stock_status: "in_stock",
    is_published: isActive(catalogStatus),

    meta_title: name,
    meta_description: null,
  };

  const { data, error } = await supabase
    .from("products")
    .upsert(product, {
      onConflict: "product_code",
    })
    .select("id, product_code, name")
    .single();

  if (error) {
    throw new Error(
      `Product "${name}" (${productCode}) failed: ${error.message}`
    );
  }

  productMap.set(productCode, data.id);

  console.log(`  ✓ ${productCode} — ${name}`);
}

/*
|--------------------------------------------------------------------------
| 3. IMPORT VARIANTS
|--------------------------------------------------------------------------
*/

console.log("\nImporting variants...");

for (const row of variantRows) {
  const productCode = clean(
    row["Product ID"] ??
    row["Product Code"] ??
    row["product_code"]
  );

  const productId = productMap.get(productCode);

  if (!productId) {
    console.warn(
      `Skipping variant because product "${productCode}" was not found.`
    );
    continue;
  }

  const sku = clean(
    row["Suggested Variant SKU"] ??
    row["SKU"] ??
    row["sku"]
  );

  if (!sku) {
    console.warn(
      `Skipping variant for "${productCode}" because SKU is missing.`
    );
    continue;
  }

  const variant = {
    product_id: productId,

    sku,

    flavour: clean(
      row["Flavour"] ??
      row["Flavor"] ??
      row["flavour"]
    ),

    size_weight: clean(
      row["Size / Weight"] ??
      row["Size / Weight "] ??
      row["Size"] ??
      row["Weight"] ??
      row["size_weight"]
    ),

    servings: integerOrNull(
      row["Servings"] ??
      row["servings"]
    ),

    mrp: numberOrNull(
      row["PDF MRP ₹"] ??
      row["MRP"] ??
      row["mrp"]
    ),

    sale_price: null,

    stock_qty: 0,

    is_default: false,
  };

  const { error } = await supabase
    .from("product_variants")
    .upsert(variant, {
      onConflict: "sku",
    });

  if (error) {
    throw new Error(
      `Variant "${sku}" failed: ${error.message}`
    );
  }

  console.log(`  ✓ ${sku}`);
}

/*
|--------------------------------------------------------------------------
| 4. IMPORT INGREDIENTS / NUTRITION
|--------------------------------------------------------------------------
*/

console.log("\nImporting ingredients and nutrition...");

const nutritionNames = new Set([
  "calories",
  "protein",
  "carbohydrates",
  "carbs",
  "total fat",
  "fat",
  "saturated fat",
  "trans fat",
  "sugar",
  "dietary fiber",
  "fiber",
  "sodium",
  "cholesterol",
]);

let nutritionSortOrder = 0;
let ingredientSortOrder = 0;

for (const row of nutritionRows) {
  const productCode = clean(
    row["Product ID"] ??
    row["Product Code"] ??
    row["product_code"]
  );

  const productId = productMap.get(productCode);

  if (!productId) {
    console.warn(
      `Skipping record because product "${productCode}" was not found.`
    );
    continue;
  }

  const ingredient = clean(
    row["Ingredient / Nutrient"] ??
    row["Ingredient"] ??
    row["Nutrient"]
  );

  const amountOrClaim = clean(
    row["Amount / Claim"] ??
    row["Amount"] ??
    row["Claim"]
  );

  if (!ingredient) {
    continue;
  }

  const normalizedIngredient = ingredient.toLowerCase();

  if (nutritionNames.has(normalizedIngredient)) {
    const { error } = await supabase
      .from("product_nutrition")
      .insert({
        product_id: productId,
        nutrient_name: ingredient,
        amount_claim: amountOrClaim,
        sort_order: nutritionSortOrder++,
      });

    if (error) {
      throw new Error(
        `Nutrition "${ingredient}" for "${productCode}" failed: ${error.message}`
      );
    }
  } else {
    const { error } = await supabase
      .from("product_ingredients")
      .insert({
        product_id: productId,
        ingredient,
        amount_claim: amountOrClaim,
        sort_order: ingredientSortOrder++,
      });

    if (error) {
      throw new Error(
        `Ingredient "${ingredient}" for "${productCode}" failed: ${error.message}`
      );
    }
  }
}

console.log("\nCatalog import completed successfully.");