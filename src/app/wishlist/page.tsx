"use client";

import Link from "next/link";
import { ArrowRight, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { useWishlistStore } from "@/store/wishlist";

interface WishlistProduct {
    id: string;
    name: string;
    category: string;
    price: number | null;
    image?: string;
    href: string;
}

export default function WishlistPage() {
    const productIds = useWishlistStore((state) => state.productIds);
    const clearWishlist = useWishlistStore((state) => state.clear);

    const [products, setProducts] = useState<WishlistProduct[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        async function loadWishlistProducts() {
            if (productIds.length === 0) {
                setProducts([]);
                setIsLoading(false);
                return;
            }

            setIsLoading(true);

            const supabase = createClient();

            const { data, error } = await supabase
                .from("products")
                .select(`
          id,
          name,
          slug,
          sale_price,
          categories (
            name
          )
        `)
                .in("id", productIds)
                .eq("is_published", true);

            if (error) {
                console.error(
                    "Failed to load wishlist products:",
                    JSON.stringify(error, null, 2)
                );

                if (!cancelled) {
                    setProducts([]);
                    setIsLoading(false);
                }

                return;
            }

            const wishlistProducts: WishlistProduct[] = (data ?? []).map(
                (product) => {
                    const categories = product.categories as
                        | { name: string | null }[]
                        | { name: string | null }
                        | null;

                    const categoryName = Array.isArray(categories)
                        ? categories[0]?.name
                        : categories?.name;

                    return {
                        id: product.id,
                        name: product.name,
                        category: categoryName ?? "KONG NUTRITION",
                        price: product.sale_price,
                        href: `/shop/${product.slug}`,
                    };
                }
            );

            if (!cancelled) {
                setProducts(wishlistProducts);
                setIsLoading(false);
            }
        }

        loadWishlistProducts();

        return () => {
            cancelled = true;
        };
    }, [productIds]);

    if (isLoading) {
        return (
            <main className="min-h-screen bg-black px-4 py-16 text-white md:px-6 md:py-24">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-zinc-500">
                        Loading wishlist...
                    </p>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen min-w-0 bg-black px-4 py-16 text-white md:px-6 md:py-24">
            <div className="mx-auto max-w-7xl">
                <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-red-500">
                            Your saved products
                        </p>

                        <h1 className="min-w-0 wrap-break-words text-3xl font-black leading-tight tracking-tight sm:text-4xl md:text-6xl">
                            WISHLIST
                        </h1>

                        <p className="mt-3 text-zinc-400">
                            {products.length}{" "}
                            {products.length === 1 ? "product" : "products"} saved.
                        </p>
                    </div>

                    {products.length > 0 && (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={clearWishlist}
                        >
                            <Trash2 size={17} className="mr-2" />
                            Clear Wishlist
                        </Button>
                    )}
                </div>

                {products.length === 0 ? (
                    <section className="border border-white/10 bg-zinc-950 px-6 py-16 text-center md:px-10">
                        <Heart
                            size={52}
                            strokeWidth={1.5}
                            className="mx-auto mb-5 text-zinc-600"
                        />

                        <h2 className="text-2xl font-black md:text-3xl">
                            YOUR WISHLIST IS EMPTY
                        </h2>

                        <p className="mx-auto mt-3 max-w-md leading-7 text-zinc-400">
                            Save products you want to come back to later.
                        </p>

                        <Link
                            href="/shop"
                            className="mt-7 inline-flex items-center rounded-md bg-red-600 px-6 py-3 font-bold transition-colors hover:bg-red-500"
                        >
                            Explore Products
                            <ArrowRight size={18} className="ml-2" />
                        </Link>
                    </section>
                ) : (
                    <>
                        <div className="grid min-w-0 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {products.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    id={product.id}
                                    name={product.name}
                                    category={product.category}
                                    price={product.price}
                                    image={product.image}
                                    href={product.href}
                                />
                            ))}
                        </div>

                        <div className="mt-10 flex justify-center">
                            <Link
                                href="/shop"
                                className="inline-flex items-center text-sm font-bold text-zinc-400 transition-colors hover:text-white"
                            >
                                Continue Shopping
                                <ShoppingBag size={17} className="ml-2" />
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </main>
    );
}