import Link from "next/link";
import { ArrowRight, Dumbbell, HeartPulse } from "lucide-react";

import { createClient } from "@/lib/supabase/server";

const categoryIcons = {
  "sports-nutrition": Dumbbell,
  "lifestyle-wellness": HeartPulse,
} as const;

export async function Categories() {
  const supabase = await createClient();

  const { data: categories, error } = await supabase
    .from("categories")
    .select(`
      id,
      name,
      slug,
      description,
      sort_order
    `)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error(
      "Failed to fetch categories:",
      JSON.stringify(error, null, 2)
    );
  }

  return (
    <section className="border-t border-white/10 bg-zinc-950 px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold tracking-[0.3em] text-red-500">
              SHOP BY CATEGORY
            </p>

            <h2 className="mt-4 text-3xl font-black uppercase leading-tight tracking-tight sm:text-4xl md:text-6xl">
              Find Your Fuel
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-zinc-400 transition-colors hover:text-white"
          >
            View All Products
            <ArrowRight size={16} />
          </Link>
        </div>

        {categories && categories.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {categories.map((category) => {
              const Icon =
                categoryIcons[
                  category.slug as keyof typeof categoryIcons
                ] ?? Dumbbell;

              return (
                <Link
                  key={category.id}
                  href={`/shop?category=${category.slug}`}
                  className="group relative overflow-hidden border border-white/10 bg-black p-8 transition-colors hover:border-red-500 md:p-10"
                >
                  <div className="flex min-h-64 flex-col justify-between">
                    <div className="flex items-start justify-between">
                      <div className="flex h-14 w-14 items-center justify-center border border-white/10 bg-zinc-950 transition-colors group-hover:border-red-500 group-hover:bg-red-600">
                        <Icon size={25} />
                      </div>

                      <ArrowRight
                        size={22}
                        className="text-zinc-600 transition-all group-hover:translate-x-1 group-hover:text-red-500"
                      />
                    </div>

                    <div>
                      <p className="text-xs font-bold tracking-[0.2em] text-red-500">
                        CATEGORY
                      </p>

                      <h3 className="mt-3 text-3xl font-black uppercase tracking-tight md:text-4xl">
                        {category.name}
                      </h3>

                      {category.description && (
                        <p className="mt-4 max-w-xl leading-7 text-zinc-400">
                          {category.description}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="mt-12 border border-white/10 p-10 text-center text-zinc-400">
            Categories are currently unavailable.
          </div>
        )}
      </div>
    </section>
  );
}