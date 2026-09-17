import Link from "next/link";
import { ProductCard } from "@/components/products/product-card";

const featuredProducts = [
  {
    name: "WHEY PROTEIN",
    category: "PROTEIN",
    price: 2499,
    href: "/product/whey-protein",
    badge: "BEST SELLER",
  },
  {
    name: "PRE-WORKOUT",
    category: "PRE-WORKOUT",
    price: 1899,
    href: "/product/pre-workout",
    badge: "POPULAR",
  },
  {
    name: "MASS GAINER",
    category: "MASS & WEIGHT",
    price: 3299,
    href: "/product/mass-gainer",
  },
  {
    name: "DAILY MULTIVITAMIN",
    category: "VITAMINS & WELLNESS",
    price: null,
    href: "/product/daily-multivitamin",
  },
];

export function FeaturedProducts() {
  return (
    <section className="border-t border-white/10 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-bold tracking-[0.3em] text-red-500">
              FEATURED PRODUCTS
            </p>

            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl md:text-5xl">
              BUILT TO PERFORM.
            </h2>
          </div>

          <Link
            href="/shop"
            className="hidden text-sm font-bold text-zinc-400 transition-colors hover:text-red-500 sm:block"
          >
            SHOP ALL →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.href}
              name={product.name}
              category={product.category}
              price={product.price}
              href={product.href}
              badge={product.badge}
            />
          ))}
        </div>

        <Link
          href="/shop"
          className="mt-10 block text-sm font-bold text-zinc-400 transition-colors hover:text-red-500 sm:hidden"
        >
          SHOP ALL →
        </Link>
      </div>
    </section>
  );
}