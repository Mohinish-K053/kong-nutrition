"use client";

import {
    ChevronDown,
    ArrowDownUp,
} from "lucide-react";
import {
    usePathname,
    useRouter,
    useSearchParams,
} from "next/navigation";

export function ShopSort() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const currentSort =
        searchParams.get("sort") ?? "";

    function handleChange(value: string) {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        if (value) {
            params.set("sort", value);
        } else {
            params.delete("sort");
        }

        const query = params.toString();

        router.push(
            query ? `${pathname}?${query}` : pathname
        );
    }

    return (
        <div className="relative">
            <label
                htmlFor="shop-sort"
                className="sr-only"
            >
                Sort products
            </label>

            <div className="pointer-events-none absolute left-4 top-1/2 z-10 flex -translate-y-1/2 items-center text-[var(--kong-copper-dark)]">
                <ArrowDownUp
                    size={14}
                    strokeWidth={1.7}
                />
            </div>

            <select
                id="shop-sort"
                value={currentSort}
                onChange={(event) =>
                    handleChange(event.target.value)
                }
                aria-label="Sort products"
                className="min-h-12 min-w-[174px] appearance-none rounded-full border border-[var(--border-medium)] bg-white/60 py-3 pl-10 pr-11 font-display text-sm font-semibold text-[var(--kong-plum)] outline-none backdrop-blur-sm transition-[transform,border-color,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[var(--kong-copper)] hover:bg-white hover:shadow-[0_10px_25px_rgba(41,37,38,0.06)] focus:border-[var(--kong-plum)] focus:ring-2 focus:ring-[var(--kong-plum)]/10"
            >
                <option value="">
                    Sort: Featured
                </option>

                <option value="price-asc">
                    Price: Low to High
                </option>

                <option value="price-desc">
                    Price: High to Low
                </option>

                <option value="name">
                    Name: A to Z
                </option>
            </select>

            <ChevronDown
                size={15}
                aria-hidden="true"
                strokeWidth={1.7}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--kong-plum)]"
            />
        </div>
    );
}