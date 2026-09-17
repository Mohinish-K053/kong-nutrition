import Link from "next/link";
import { ArrowRight, Target } from "lucide-react";

import { createClient } from "@/lib/supabase/server";

export default async function GoalsPage() {
  const supabase = await createClient();

  const { data: products } = await supabase
    .from("products")
    .select("id, name, slug, goal_tags")
    .eq("is_published", true);

  const goals = [
    ...new Set(
      (products ?? []).flatMap(
        (product) => product.goal_tags ?? []
      )
    ),
  ];

  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold tracking-[0.3em] text-red-500">
          KONG NUTRITION
        </p>

        <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl uppercase md:text-7xl">
          Shop By Goal
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
          Explore products according to the goals already
          defined in the KONG catalog.
        </p>

        {goals.length > 0 ? (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {goals.map((goal) => (
              <Link
                key={goal}
                href={`/shop?q=${encodeURIComponent(goal)}`}
                className="group border border-white/10 bg-zinc-950 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-red-500 hover:bg-zinc-900"
              >
                <p className="text-xs font-bold tracking-[0.2em] text-red-500">
                  GOAL
                </p>

                <h2 className="mt-3 text-2xl font-black uppercase">
                  {goal}
                </h2>

                <div className="mt-6 flex items-center text-sm font-bold text-zinc-400 transition-colors group-hover:text-white">
                  Explore Products
                  <ArrowRight
                    size={17}
                    className="ml-2 transition-transform group-hover:translate-x-1"
                  />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <section className="mt-12 overflow-hidden border border-white/10 bg-zinc-950">
            <div className="grid md:grid-cols-[160px_1fr]">
              <div className="flex items-center justify-center border-b border-white/10 p-8 md:border-b-0 md:border-r">
                <Target
                  size={56}
                  strokeWidth={1.5}
                  className="text-red-500"
                />
              </div>

              <div className="p-8 md:p-10">
                <p className="text-xs font-bold tracking-[0.25em] text-red-500">
                  GOAL CATALOG
                </p>

                <h2 className="mt-3 text-2xl font-black uppercase md:text-3xl">
                  Goals Are Being Configured
                </h2>

                <p className="mt-4 max-w-2xl leading-7 text-zinc-400">
                  Goal-based product recommendations will appear
                  here once goal information is configured in the
                  KONG catalog.
                </p>

                <Link
                  href="/shop"
                  className="mt-7 inline-flex items-center rounded-md bg-red-600 px-6 py-3 font-bold transition-colors hover:bg-red-500"
                >
                  Explore All Products
                  <ArrowRight size={18} className="ml-2" />
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}