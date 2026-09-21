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
          ),
          product_images (
            image_url,
            image_type,
            sort_order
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

          const images = Array.isArray(product.product_images)
            ? product.product_images
            : [];

          const sortedImages = [...images].sort((a, b) => {
            const typeA = String(a.image_type ?? "").toLowerCase();
            const typeB = String(b.image_type ?? "").toLowerCase();

            const typeRank = (type: string) => {
              if (type === "front") return 0;
              if (type === "main") return 1;
              if (type === "gallery") return 2;
              return 3;
            };

            return (
              typeRank(typeA) - typeRank(typeB) ||
              (a.sort_order ?? 0) - (b.sort_order ?? 0)
            );
          });

          return {
            id: product.id,
            name: product.name,
            category: categoryName ?? "KONG NUTRITION",
            price: product.sale_price,
            image: sortedImages[0]?.image_url ?? undefined,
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
      <main className="min-h-screen bg-[var(--kong-porcelain)] px-4 py-12 text-[var(--kong-ink)] sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--kong-copper)]" />

            <p className="font-[var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--kong-copper-dark)]">
              Saved Products
            </p>
          </div>

          <div className="mt-6 h-10 w-56 animate-pulse rounded-lg bg-[var(--kong-stone)] sm:h-14 sm:w-72" />

          <div className="mt-4 h-5 w-40 animate-pulse rounded bg-[var(--kong-stone-light)]" />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-white/50"
              >
                <div className="aspect-square animate-pulse bg-[var(--kong-stone-light)]" />

                <div className="space-y-3 p-5">
                  <div className="h-3 w-20 animate-pulse rounded bg-[var(--kong-stone)]" />
                  <div className="h-5 w-36 animate-pulse rounded bg-[var(--kong-stone)]" />
                  <div className="h-4 w-24 animate-pulse rounded bg-[var(--kong-stone-light)]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen min-w-0 bg-[var(--kong-porcelain)] px-4 py-8 text-[var(--kong-ink)] sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <section className="border-b border-[var(--border-subtle)] pb-8 sm:pb-10">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[var(--kong-copper)]" />

                <p className="font-[var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--kong-copper-dark)]">
                  Your Saved Products
                </p>
              </div>

              <h1 className="mt-4 font-[var(--font-display)] text-4xl font-bold tracking-[-0.05em] text-[var(--kong-plum)] sm:text-5xl lg:text-6xl">
                Wishlist
              </h1>

              <p className="mt-4 text-sm leading-7 text-[var(--kong-muted)] sm:text-base">
                Keep the Kong products you&apos;re considering close at hand.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-white/55 px-4 py-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--kong-stone-light)] text-[var(--kong-plum)]">
                  <Heart size={18} strokeWidth={1.7} />
                </div>

                <div>
                  <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.16em] text-[var(--kong-muted)]">
                    Saved
                  </p>

                  <p className="mt-0.5 font-[var(--font-display)] text-lg font-bold text-[var(--kong-plum)]">
                    {products.length}
                  </p>
                </div>
              </div>

              {products.length > 0 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={clearWishlist}
                  className="rounded-xl border-[var(--border-medium)] bg-white/55 text-[var(--kong-plum)] hover:border-[var(--kong-plum)] hover:bg-white"
                >
                  <Trash2 size={16} className="mr-2" />
                  Clear Wishlist
                </Button>
              )}
            </div>
          </div>
        </section>

        {products.length === 0 ? (
          /* Empty state */
          <section className="mt-8 overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-white/55 px-6 py-16 text-center shadow-[var(--shadow-soft)] sm:px-10 sm:py-20">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--kong-stone-light)]">
              <Heart
                size={30}
                strokeWidth={1.5}
                className="text-[var(--kong-plum)]"
              />
            </div>

            <p className="mt-8 font-[var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--kong-copper-dark)]">
              Nothing saved yet
            </p>

            <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-[-0.035em] text-[var(--kong-plum)] sm:text-4xl">
              Your Wishlist Is Empty
            </h2>

            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[var(--kong-muted)]">
              Save products you&apos;re interested in and come back whenever
              you&apos;re ready.
            </p>

            <Link
              href="/shop"
              className="group mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-[var(--kong-plum)] px-6 py-3.5 text-sm font-bold !text-white shadow-[0_12px_30px_rgba(53,30,41,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--kong-plum-soft)]"
            >
              Explore Products
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </section>
        ) : (
          <>
            {/* Product grid */}
            <section className="mt-8 sm:mt-10">
              <div className="grid min-w-0 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
            </section>

            {/* Continue shopping */}
            <div className="mt-10 flex justify-center">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-white/50 px-5 py-3 text-sm font-bold text-[var(--kong-plum)] transition-all duration-300 hover:border-[var(--kong-plum)] hover:bg-white"
              >
                Continue Shopping
                <ShoppingBag
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}