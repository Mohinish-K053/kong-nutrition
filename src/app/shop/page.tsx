import { ProductCard } from "@/components/products/product-card";
import { getProducts } from "@/lib/products";
import { ShopSort } from "@/components/products/shop-sort";
import { createClient } from "@/lib/supabase/server";
import { ShopFilters } from "@/components/products/shop-filters";

interface ShopPageProps {
  searchParams: Promise<{
    category?: string;
    q?: string;
    sort?: string;
    minPrice?: string;
    maxPrice?: string;
  }>;
}

export default async function ShopPage({
  searchParams,
}: ShopPageProps) {
  const {
    category,
    q,
    sort,
    minPrice,
    maxPrice,
  } = await searchParams;

  const products = await getProducts({
    category,
    query: q,
    sort,
    minPrice: minPrice
      ? Number(minPrice)
      : undefined,
    maxPrice: maxPrice
      ? Number(maxPrice)
      : undefined,
  });

  const supabase = await createClient();

  const { data: categories } = await supabase
    .from("categories")
    .select("id, name, slug")
    .order("sort_order", {
      ascending: true,
    });

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="border-b border-white/10 px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold tracking-[0.3em] text-red-500">
            KONG NUTRITION
          </p>

          <h1 className="mt-4 max-w-3xl text-4xl font-black uppercase leading-tight tracking-tight sm:text-5xl md:text-7xl">
            Shop Performance Nutrition
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            Explore our complete range of sports nutrition and wellness
            products, built to support your performance and results.
          </p>
        </div>
      </section>

      <section className="px-6 py-12 md:px-10 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center">
            <div>
              <p className="text-sm font-semibold text-zinc-400">
                {products.length}{" "}
                {category
                  ? `products in ${category.replaceAll("-", " ")}`
                  : "products"}
              </p>

              {q && (
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-red-500">
                  Search: {q}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ShopSort />
              <ShopFilters categories={categories ?? []} />
            </div>
          </div>

          {products.length === 0 ? (
            <div className="border border-white/10 bg-zinc-950 p-12 text-center">
              <h2 className="text-2xl font-black">
                No products available
              </h2>

              <p className="mt-3 text-zinc-400">
                Products could not be loaded from the catalog.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  category="KONG NUTRITION"
                  price={product.sale_price ?? product.mrp ?? null}
                  image={product.image ?? undefined}
                  href={`/shop/${product.slug}`}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
