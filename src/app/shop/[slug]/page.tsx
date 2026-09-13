import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AddToCartButton } from "@/components/products/add-to-cart-button";
import { createClient } from "@/lib/supabase/server";

interface ProductPageProps {
    params: Promise<{
        slug: string;
    }>;
}

async function getProduct(slug: string) {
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
        .eq("slug", slug)
        .eq("is_published", true)
        .single();

    if (error) {
        console.error(
            "Failed to fetch product:",
            JSON.stringify(error, null, 2)
        );
        return null;
    }

    return data;
}

export default async function ProductPage({
    params,
}: ProductPageProps) {
    const { slug } = await params;
    const product = await getProduct(slug);

    if (!product) {
        notFound();
    }

    const category = Array.isArray(product.categories)
        ? product.categories[0]
        : product.categories;

    const price = product.sale_price ?? product.mrp;

    return (
        <main className="min-h-screen bg-black text-white">
            <div className="mx-auto max-w-7xl px-6 py-10 md:px-10 md:py-16">
                <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 transition-colors hover:text-white"
                >
                    <ArrowLeft size={16} />
                    Back to Shop
                </Link>

                <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
                    <div className="aspect-square overflow-hidden border border-white/10 bg-zinc-900">
                        <div className="flex h-full items-center justify-center bg-linear-to-br from-zinc-800 to-black">
                            <span className="text-7xl font-black tracking-tight text-white/10">
                                KONG
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-500">
                            {category?.name ?? "KONG NUTRITION"}
                        </p>

                        <h1 className="mt-4 text-4xl font-black uppercase tracking-tight md:text-6xl">
                            {product.name}
                        </h1>

                        {product.brand_display_name && (
                            <p className="mt-4 text-sm font-semibold text-zinc-400">
                                {product.brand_display_name}
                            </p>
                        )}

                        <div className="mt-8 flex items-center gap-4">
                            <span className="text-3xl font-black">
                                {price !== null
                                    ? `₹${price.toLocaleString("en-IN")}`
                                    : "Price available soon"}
                            </span>

                            {product.sale_price !== null &&
                                product.mrp !== null &&
                                product.sale_price < product.mrp && (
                                    <span className="text-lg text-zinc-500 line-through">
                                        ₹{product.mrp.toLocaleString("en-IN")}
                                    </span>
                                )}
                        </div>

                        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                            {price !== null && (
                                <AddToCartButton
                                    productId={product.id}
                                    name={product.name}
                                    slug={product.slug}
                                    price={price}
                                />
                            )}

                            <Button type="button" variant="outline">
                                <ShieldCheck className="mr-2" size={18} />
                                Authenticity
                            </Button>
                        </div>

                        <div className="mt-10 border-t border-white/10 pt-8">
                            <div className="grid gap-6 sm:grid-cols-2">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                                        Product Code
                                    </p>
                                    <p className="mt-2 font-semibold">
                                        {product.product_code}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                                        Availability
                                    </p>
                                    <p className="mt-2 font-semibold">
                                        {product.is_published
                                            ? "Available"
                                            : "Currently unavailable"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}