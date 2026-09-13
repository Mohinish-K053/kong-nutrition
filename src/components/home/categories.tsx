import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    name: "PROTEIN",
    description: "Build, recover, and perform.",
    href: "/shop?category=protein",
    number: "01",
  },
  {
    name: "PRE-WORKOUT",
    description: "Energy and focus for intense training.",
    href: "/shop?category=pre-workout",
    number: "02",
  },
  {
    name: "MASS & WEIGHT",
    description: "Support your calorie and muscle-building goals.",
    href: "/shop?category=mass-weight",
    number: "03",
  },
  {
    name: "VITAMINS & WELLNESS",
    description: "Everyday support beyond the gym.",
    href: "/shop?category=vitamins-wellness",
    number: "04",
  },
];

export function Categories() {
  return (
    <section className="border-t border-white/10 bg-zinc-950 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-bold tracking-[0.3em] text-red-500">
              SHOP BY CATEGORY
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
              FIND YOUR FUEL.
            </h2>
          </div>

          <Link
            href="/shop"
            className="hidden text-sm font-bold text-zinc-400 transition-colors hover:text-red-500 sm:block"
          >
            VIEW ALL PRODUCTS →
          </Link>
        </div>

        <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group min-h-72 bg-zinc-950 p-6 transition-colors hover:bg-zinc-900"
            >
              <div className="flex items-start justify-between">
                <span className="text-sm font-bold text-zinc-600">
                  {category.number}
                </span>

                <ArrowUpRight
                  size={22}
                  className="text-zinc-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-red-500"
                />
              </div>

              <div className="mt-24">
                <h3 className="text-2xl font-black">{category.name}</h3>

                <p className="mt-3 max-w-xs text-sm leading-6 text-zinc-500">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <Link
          href="/shop"
          className="mt-8 block text-sm font-bold text-zinc-400 transition-colors hover:text-red-500 sm:hidden"
        >
          VIEW ALL PRODUCTS →
        </Link>
      </div>
    </section>
  );
}