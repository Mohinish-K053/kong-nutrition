"use client";

import { useEffect, useState } from "react";
import {
    Check,
    SlidersHorizontal,
    X,
} from "lucide-react";
import {
    usePathname,
    useRouter,
    useSearchParams,
} from "next/navigation";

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

    const [category, setCategory] = useState(currentCategory);
const [minPrice, setMinPrice] = useState(currentMinPrice);
const [maxPrice, setMaxPrice] = useState(currentMaxPrice);

const [previousFilterParams, setPreviousFilterParams] = useState({
  category: currentCategory,
  minPrice: currentMinPrice,
  maxPrice: currentMaxPrice,
});

if (
  previousFilterParams.category !== currentCategory ||
  previousFilterParams.minPrice !== currentMinPrice ||
  previousFilterParams.maxPrice !== currentMaxPrice
) {
  setPreviousFilterParams({
    category: currentCategory,
    minPrice: currentMinPrice,
    maxPrice: currentMaxPrice,
  });
  setCategory(currentCategory);
  setMinPrice(currentMinPrice);
  setMaxPrice(currentMaxPrice);
}

    const activeFilterCount =
        Number(Boolean(category)) +
        Number(Boolean(minPrice)) +
        Number(Boolean(maxPrice));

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

        const query = params.toString();

        router.push(
            query ? `${pathname}?${query}` : pathname
        );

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

        const query = params.toString();

        router.push(
            query ? `${pathname}?${query}` : pathname
        );

        setOpen(false);
    }

    function closeFilters() {
        setOpen(false);
    }

    return (
        <>
            {/* FILTER TRIGGER */}
            <button
                type="button"
                onClick={() => setOpen(true)}
                className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--border-medium)] bg-white/60 px-5 py-3 font-display text-sm font-semibold text-[var(--kong-plum)] backdrop-blur-sm transition-[transform,border-color,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[var(--kong-copper)] hover:bg-white hover:shadow-[0_10px_25px_rgba(41,37,38,0.06)] focus:outline-none focus:ring-2 focus:ring-[var(--kong-plum)]/10"
                aria-haspopup="dialog"
                aria-expanded={open}
            >
                <SlidersHorizontal
                    size={16}
                    strokeWidth={1.7}
                    className="transition-transform duration-300 group-hover:rotate-[-8deg]"
                />

                <span>Filters</span>

                {activeFilterCount > 0 ? (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--kong-plum)] px-1.5 font-mono text-[0.6rem] font-medium text-[var(--kong-porcelain)]">
                        {activeFilterCount}
                    </span>
                ) : null}
            </button>

            {open ? (
                <div className="fixed inset-0 z-[60]">
                    {/* Backdrop */}
                    <button
                        type="button"
                        aria-label="Close filters"
                        onClick={closeFilters}
                        className="absolute inset-0 bg-[var(--kong-plum)]/30 backdrop-blur-sm"
                    />

                    {/* Drawer */}
                    <aside
                        role="dialog"
                        aria-modal="true"
                        aria-label="Product filters"
                        className="absolute right-0 top-0 flex h-full w-full max-w-[460px] flex-col border-l border-[var(--border-subtle)] bg-[var(--kong-porcelain)] text-[var(--kong-ink)] shadow-[-24px_0_80px_rgba(41,37,38,0.16)]"
                    >
                        {/* Drawer header */}
                        <div className="border-b border-[var(--border-subtle)] px-6 py-6 sm:px-8 sm:py-7">
                            <div className="flex items-start justify-between gap-6">
                                <div>
                                    <div className="flex items-center gap-3">
                                        <span className="h-px w-6 bg-[var(--kong-copper)]" />

                                        <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                            Shop / Refine
                                        </p>
                                    </div>

                                    <h2 className="kong-display mt-3 text-3xl tracking-[-0.04em] text-[var(--kong-plum)] sm:text-4xl">
                                        Filters
                                    </h2>

                                    <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--kong-muted)]">
                                        Narrow the collection to what fits
                                        your search and routine.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    aria-label="Close filters"
                                    onClick={closeFilters}
                                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white/60 text-[var(--kong-plum)] transition-[transform,border-color,background-color] duration-300 hover:-rotate-3 hover:border-[var(--kong-copper)] hover:bg-white"
                                >
                                    <X
                                        size={18}
                                        strokeWidth={1.7}
                                    />
                                </button>
                            </div>

                            {activeFilterCount > 0 ? (
                                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--kong-copper)]/20 bg-[var(--kong-copper)]/8 px-3 py-1.5">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--kong-copper)]" />

                                    <span className="font-mono text-[0.58rem] font-medium uppercase tracking-[0.12em] text-[var(--kong-copper-dark)]">
                                        {activeFilterCount} active{" "}
                                        {activeFilterCount === 1
                                            ? "filter"
                                            : "filters"}
                                    </span>
                                </div>
                            ) : null}
                        </div>

                        {/* Scrollable content */}
                        <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8">
                            {/* Category */}
                            <section>
                                <div className="flex items-end justify-between gap-4">
                                    <div>
                                        <p className="kong-eyebrow text-[var(--kong-muted)]">
                                            Category
                                        </p>

                                        <p className="mt-1 text-xs text-[var(--kong-muted)]">
                                            Choose a Kong collection
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-4 space-y-2">
                                    {/* All categories */}
                                    <label
                                        className={`group flex cursor-pointer items-center justify-between rounded-[var(--radius-md)] border px-4 py-3.5 transition-[border-color,background-color,transform] duration-200 ${
                                            category === ""
                                                ? "border-[var(--kong-plum)] bg-[var(--kong-plum)] text-[var(--kong-porcelain)]"
                                                : "border-[var(--border-subtle)] bg-white/45 text-[var(--kong-ink-soft)] hover:border-[var(--kong-copper)] hover:bg-white"
                                        }`}
                                    >
                                        <span className="text-sm font-semibold">
                                            All Categories
                                        </span>

                                        <span
                                            className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                                                category === ""
                                                    ? "border-[var(--kong-porcelain)] bg-[var(--kong-porcelain)] text-[var(--kong-plum)]"
                                                    : "border-[var(--border-medium)] bg-transparent text-transparent"
                                            }`}
                                        >
                                            <Check size={12} />
                                        </span>

                                        <input
                                            type="radio"
                                            name="category"
                                            value=""
                                            checked={
                                                category === ""
                                            }
                                            onChange={() =>
                                                setCategory("")
                                            }
                                            className="sr-only"
                                        />
                                    </label>

                                    {categories.map((item) => {
                                        const selected =
                                            category === item.slug;

                                        return (
                                            <label
                                                key={item.id}
                                                className={`group flex cursor-pointer items-center justify-between rounded-[var(--radius-md)] border px-4 py-3.5 transition-[border-color,background-color,transform] duration-200 ${
                                                    selected
                                                        ? "border-[var(--kong-plum)] bg-[var(--kong-plum)] text-[var(--kong-porcelain)]"
                                                        : "border-[var(--border-subtle)] bg-white/45 text-[var(--kong-ink-soft)] hover:border-[var(--kong-copper)] hover:bg-white"
                                                }`}
                                            >
                                                <span className="text-sm font-semibold">
                                                    {item.name}
                                                </span>

                                                <span
                                                    className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                                                        selected
                                                            ? "border-[var(--kong-porcelain)] bg-[var(--kong-porcelain)] text-[var(--kong-plum)]"
                                                            : "border-[var(--border-medium)] text-transparent"
                                                    }`}
                                                >
                                                    <Check size={12} />
                                                </span>

                                                <input
                                                    type="radio"
                                                    name="category"
                                                    value={item.slug}
                                                    checked={selected}
                                                    onChange={() =>
                                                        setCategory(
                                                            item.slug
                                                        )
                                                    }
                                                    className="sr-only"
                                                />
                                            </label>
                                        );
                                    })}
                                </div>
                            </section>

                            {/* Price */}
                            <section className="mt-10 border-t border-[var(--border-subtle)] pt-8">
                                <p className="kong-eyebrow text-[var(--kong-muted)]">
                                    Price range
                                </p>

                                <p className="mt-1 text-xs text-[var(--kong-muted)]">
                                    Set the range you want to explore
                                </p>

                                <div className="mt-5 grid grid-cols-2 gap-3">
                                    <div>
                                        <label
                                            htmlFor="min-price"
                                            className="mb-2 block text-xs font-semibold text-[var(--kong-muted)]"
                                        >
                                            Minimum
                                        </label>

                                        <div className="relative">
                                            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-xs text-[var(--kong-muted)]">
                                                ₹
                                            </span>

                                            <input
                                                id="min-price"
                                                type="number"
                                                min="0"
                                                value={minPrice}
                                                onChange={(event) =>
                                                    setMinPrice(
                                                        event.target.value
                                                    )
                                                }
                                                placeholder="Min"
                                                className="w-full rounded-[var(--radius-md)] border border-[var(--border-medium)] bg-white/60 py-3.5 pl-8 pr-3 text-sm text-[var(--kong-plum)] outline-none transition-[border-color,background-color,box-shadow] placeholder:text-[var(--kong-muted)] focus:border-[var(--kong-plum)] focus:bg-white focus:ring-2 focus:ring-[var(--kong-plum)]/10"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="max-price"
                                            className="mb-2 block text-xs font-semibold text-[var(--kong-muted)]"
                                        >
                                            Maximum
                                        </label>

                                        <div className="relative">
                                            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-xs text-[var(--kong-muted)]">
                                                ₹
                                            </span>

                                            <input
                                                id="max-price"
                                                type="number"
                                                min="0"
                                                value={maxPrice}
                                                onChange={(event) =>
                                                    setMaxPrice(
                                                        event.target.value
                                                    )
                                                }
                                                placeholder="Max"
                                                className="w-full rounded-[var(--radius-md)] border border-[var(--border-medium)] bg-white/60 py-3.5 pl-8 pr-3 text-sm text-[var(--kong-plum)] outline-none transition-[border-color,background-color,box-shadow] placeholder:text-[var(--kong-muted)] focus:border-[var(--kong-plum)] focus:bg-white focus:ring-2 focus:ring-[var(--kong-plum)]/10"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Footer */}
                        <div className="border-t border-[var(--border-subtle)] bg-[var(--kong-stone-light)]/75 px-6 py-5 sm:px-8">
                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="min-h-12 flex-1 rounded-full border border-[var(--border-medium)] bg-white/60 px-5 py-3 font-display text-sm font-semibold text-[var(--kong-plum)] transition-[border-color,background-color] duration-300 hover:border-[var(--kong-copper)] hover:bg-white"
                                >
                                    Clear
                                </button>

                                <button
                                    type="button"
                                    onClick={applyFilters}
                                    className="min-h-12 flex-1 rounded-full bg-[var(--kong-plum)] px-5 py-3 font-display text-sm font-semibold text-[var(--kong-porcelain)] shadow-[0_10px_26px_rgba(53,30,41,0.12)] transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-[var(--kong-plum-soft)] hover:shadow-[0_14px_35px_rgba(53,30,41,0.16)]"
                                >
                                    Apply Filters
                                </button>
                            </div>
                        </div>
                    </aside>
                </div>
            ) : null}
        </>
    );
}