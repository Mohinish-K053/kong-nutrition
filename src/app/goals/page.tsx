import Link from "next/link";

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

        <h1 className="mt-4 text-5xl font-black uppercase md:text-7xl">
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
                className="border border-white/10 bg-zinc-950 p-8 transition-colors hover:border-red-500"
              >
                <p className="text-xs font-bold tracking-[0.2em] text-red-500">
                  GOAL
                </p>

                <h2 className="mt-3 text-2xl font-black uppercase">
                  {goal}
                </h2>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-12 border border-white/10 p-10 text-zinc-400">
            Goal information will appear here as catalog
            goal data becomes available.
          </div>
        )}
      </div>
    </main>
  );
}