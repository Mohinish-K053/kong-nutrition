"use client";

import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface ShopFiltersProps {
  categories: {
    id: string;
    name: string;
    slug: string;
  }[];
}

export function ShopFilters({
  categories,
}: ShopFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [open, setOpen] = useState(false);

  const currentCategory =
    searchParams.get("category") ?? "";

  const currentMinPrice =
    searchParams.get("minPrice") ?? "";

  const currentMaxPrice =
    searchParams.get("maxPrice") ?? "";

  const [category, setCategory] =
    useState(currentCategory);

  const [minPrice, setMinPrice] =
    useState(currentMinPrice);

  const [maxPrice, setMaxPrice] =
    useState(currentMaxPrice);

  function applyFilters() {
    const params = new URLSearchParams(
      searchParams.toString()
    );

    if (category) {
      params.set("category", category);
    } else {
      params.delete("category");
    }

    if (minPrice) {
      params.set("minPrice", minPrice);
    } else {
      params.delete("minPrice");
    }

    if (maxPrice) {
      params.set("maxPrice", maxPrice);
    } else {
      params.delete("maxPrice");
    }

    router.push(`${pathname}?${params.toString()}`);
    setOpen(false);
  }

  function clearFilters() {
    const params = new URLSearchParams(
      searchParams.toString()
    );

    params.delete("category");
    params.delete("minPrice");
    params.delete("maxPrice");

    setCategory("");
    setMinPrice("");
    setMaxPrice("");

    router.push(`${pathname}?${params.toString()}`);
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 border border-white/10 px-4 py-3 text-sm font-bold text-white transition-colors hover:border-red-500 hover:text-red-500"
      >
        <SlidersHorizontal size={17} />
        Filters
      </button>

      {open && (
        <div className="fixed inset-0 z-60">
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <aside className="absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto border-l border-white/10 bg-zinc-950 p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
                  Shop
                </p>

                <h2 className="mt-1 text-2xl font-black uppercase">
                  Filters
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setOpen(false)}
                className="rounded-full p-2 hover:bg-white/10"
              >
                <X size={22} />
              </button>
            </div>

            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                Category
              </p>

              <div className="mt-4 space-y-3">
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="radio"
                    name="category"
                    checked={category === ""}
                    onChange={() => setCategory("")}
                    className="accent-red-500"
                  />
                  <span>All Categories</span>
                </label>

                {categories.map((item) => (
                  <label
                    key={item.id}
                    className="flex cursor-pointer items-center gap-3"
                  >
                    <input
                      type="radio"
                      name="category"
                      value={item.slug}
                      checked={category === item.slug}
                      onChange={() =>
                        setCategory(item.slug)
                      }
                      className="accent-red-500"
                    />

                    <span>{item.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                Price Range
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <input
                  type="number"
                  min="0"
                  value={minPrice}
                  onChange={(event) =>
                    setMinPrice(event.target.value)
                  }
                  placeholder="Min ₹"
                  className="w-full border border-white/10 bg-black px-4 py-3 text-sm outline-none focus:border-red-500"
                />

                <input
                  type="number"
                  min="0"
                  value={maxPrice}
                  onChange={(event) =>
                    setMaxPrice(event.target.value)
                  }
                  placeholder="Max ₹"
                  className="w-full border border-white/10 bg-black px-4 py-3 text-sm outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div className="mt-10 flex gap-3 border-t border-white/10 pt-6">
              <button
                type="button"
                onClick={clearFilters}
                className="flex-1 border border-white/10 px-5 py-3 text-sm font-bold uppercase transition-colors hover:border-white/30"
              >
                Clear
              </button>

              <button
                type="button"
                onClick={applyFilters}
                className="flex-1 bg-red-600 px-5 py-3 text-sm font-bold uppercase transition-colors hover:bg-red-500"
              >
                Apply Filters
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}