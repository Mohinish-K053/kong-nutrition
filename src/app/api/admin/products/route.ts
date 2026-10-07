import { NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

type ProductPayload = {
  id?: string;
  product_code: string;
  name: string;
  slug: string;
  brand_display_name: string | null;
  category_id: string | null;
  goal_tags: string[];
  short_description: string | null;
  long_description: string | null;
  key_ingredients: string | null;
  benefits: string[];
  how_to_use: string | null;
  warnings: string | null;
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
};

function isValidPayload(value: unknown): value is ProductPayload {
  if (!value || typeof value !== "object") return false;

  const payload = value as Partial<ProductPayload>;

  return (
    typeof payload.product_code === "string" &&
    typeof payload.name === "string" &&
    typeof payload.slug === "string" &&
    typeof payload.mrp === "number" &&
    Array.isArray(payload.goal_tags) &&
    Array.isArray(payload.benefits) &&
    typeof payload.is_bestseller === "boolean" &&
    typeof payload.is_new_launch === "boolean" &&
    typeof payload.is_limited_edition === "boolean" &&
    typeof payload.is_published === "boolean"
  );
}

async function requireSuperAdmin() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      error: NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      ),
    };
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (error || profile?.role !== "super_admin") {
    return {
      error: NextResponse.json(
        { error: "Super Admin access required." },
        { status: 403 }
      ),
    };
  }

  return { user };
}

function validatePayload(payload: ProductPayload) {
  if (!payload.name.trim()) return "Product name is required.";
  if (!payload.product_code.trim()) return "Product code is required.";
  if (!payload.slug.trim()) return "Product slug is required.";

  if (!Number.isFinite(payload.mrp) || payload.mrp < 0) {
    return "MRP must be a valid non-negative number.";
  }

  if (
    payload.sale_price !== null &&
    (!Number.isFinite(payload.sale_price) || payload.sale_price < 0)
  ) {
    return "Sale price must be a valid non-negative number.";
  }

  if (
    payload.sale_price !== null &&
    payload.sale_price > payload.mrp
  ) {
    return "Sale price cannot be greater than MRP.";
  }

  return null;
}

function cleanPayload(payload: ProductPayload) {
  return {
    product_code: payload.product_code.trim(),
    name: payload.name.trim(),
    slug: payload.slug.trim(),
    brand_display_name: payload.brand_display_name?.trim() || null,
    category_id: payload.category_id || null,
    goal_tags: payload.goal_tags.map((tag) => tag.trim()).filter(Boolean),
    short_description: payload.short_description?.trim() || null,
    long_description: payload.long_description?.trim() || null,
    key_ingredients: payload.key_ingredients?.trim() || null,
    benefits: payload.benefits
      .map((benefit) => benefit.trim())
      .filter(Boolean),
    how_to_use: payload.how_to_use?.trim() || null,
    warnings: payload.warnings?.trim() || null,
    mrp: payload.mrp,
    sale_price: payload.sale_price,
    is_bestseller: payload.is_bestseller,
    is_new_launch: payload.is_new_launch,
    is_limited_edition: payload.is_limited_edition,
    catalog_status: payload.catalog_status?.trim() || "PENDING",
    stock_status: payload.stock_status?.trim() || "in_stock",
    is_published: payload.is_published,
    meta_title: payload.meta_title?.trim() || null,
    meta_description: payload.meta_description?.trim() || null,
    source_notes: payload.source_notes?.trim() || null,
  };
}

export async function POST(request: Request) {
  try {
    const auth = await requireSuperAdmin();

    if ("error" in auth) {
      return auth.error;
    }

    const body: unknown = await request.json();

    if (!isValidPayload(body)) {
      return NextResponse.json(
        { error: "Invalid product payload." },
        { status: 400 }
      );
    }

    const validationError = validatePayload(body);

    if (validationError) {
      return NextResponse.json(
        { error: validationError },
        { status: 400 }
      );
    }

    const admin = createAdminClient();
    const payload = cleanPayload(body);

    const { data: existingCode } = await admin
      .from("products")
      .select("id")
      .eq("product_code", payload.product_code)
      .maybeSingle();

    if (existingCode) {
      return NextResponse.json(
        { error: "A product with this product code already exists." },
        { status: 409 }
      );
    }

    const { data: existingSlug } = await admin
      .from("products")
      .select("id")
      .eq("slug", payload.slug)
      .maybeSingle();

    if (existingSlug) {
      return NextResponse.json(
        { error: "A product with this slug already exists." },
        { status: 409 }
      );
    }

    const { data, error } = await admin
      .from("products")
      .insert(payload)
      .select("id, slug, updated_at")
      .single();

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        product: data,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin product creation failed:", error);

    return NextResponse.json(
      { error: "Unable to create product." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const auth = await requireSuperAdmin();

    if ("error" in auth) {
      return auth.error;
    }

    const body: unknown = await request.json();

    if (
      !body ||
      typeof body !== "object" ||
      typeof (body as { id?: unknown }).id !== "string"
    ) {
      return NextResponse.json(
        { error: "Product id is required." },
        { status: 400 }
      );
    }

    const payload = body as ProductPayload;

    if (!isValidPayload(payload)) {
      return NextResponse.json(
        { error: "Invalid product payload." },
        { status: 400 }
      );
    }

    const validationError = validatePayload(payload);

    if (validationError) {
      return NextResponse.json(
        { error: validationError },
        { status: 400 }
      );
    }

    const admin = createAdminClient();

    const { data: existingProduct, error: existingError } =
      await admin
        .from("products")
        .select("id")
        .eq("id", payload.id)
        .maybeSingle();

    if (existingError) {
      return NextResponse.json(
        { error: existingError.message },
        { status: 500 }
      );
    }

    if (!existingProduct) {
      return NextResponse.json(
        { error: "Product not found." },
        { status: 404 }
      );
    }

    const clean = cleanPayload(payload);

    const { data: duplicateCode } = await admin
      .from("products")
      .select("id")
      .eq("product_code", clean.product_code)
      .neq("id", payload.id)
      .maybeSingle();

    if (duplicateCode) {
      return NextResponse.json(
        { error: "Another product already uses this product code." },
        { status: 409 }
      );
    }

    const { data: duplicateSlug } = await admin
      .from("products")
      .select("id")
      .eq("slug", clean.slug)
      .neq("id", payload.id)
      .maybeSingle();

    if (duplicateSlug) {
      return NextResponse.json(
        { error: "Another product already uses this slug." },
        { status: 409 }
      );
    }

    const { data, error } = await admin
      .from("products")
      .update({
        ...clean,
        updated_at: new Date().toISOString(),
      })
      .eq("id", payload.id)
      .select("id, updated_at")
      .single();

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      product: data,
    });
  } catch (error) {
    console.error("Admin product update failed:", error);

    return NextResponse.json(
      { error: "Unable to update product." },
      { status: 500 }
    );
  }
}