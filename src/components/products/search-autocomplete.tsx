"use client";

import Link from "next/link";
import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";

interface SearchProduct {
  id: string;
  name: string;
  slug: string;
  brand_display_name: string | null;
  sale_price: number | null;
  mrp: number | null;
}

export function SearchAutocomplete({
  value,
  onChange,
  onClose,
}: {
  value: string;
  onChange: (value: string) => void;
  onClose?: () => void;
}) {
  const [results, setResults] = useState<SearchProduct[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const query = value.trim();

    if (query.length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const timer = window.setTimeout(async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `/api/search?q=${encodeURIComponent(query)}`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data = (await response.json()) as {
          products: SearchProduct[];
        };

        setResults(data.products);
      } catch (error) {
        if (
          error instanceof DOMException &&
          error.name === "AbortError"
        ) {
          return;
        }

        console.error("Autocomplete error:", error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [value]);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const query = value.trim();

    if (!query) {
      return;
    }

    window.location.href = `/shop?q=${encodeURIComponent(query)}`;
  }

  const showDropdown = value.trim().length >= 2;

  return (
    <div className="relative w-full">
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2"
      >
        <Search
          size={18}
          className="shrink-0 text-zinc-500"
        />

        <input
          autoFocus
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search products..."
          aria-label="Search products"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent py-2 text-sm text-white outline-none placeholder:text-zinc-600"
        />

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear search"
            className="rounded-full p-1 text-zinc-500 transition hover:bg-white/10 hover:text-white"
          >
            <X size={16} />
          </button>
        )}

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-full p-1 text-zinc-400 transition hover:bg-white/10 hover:text-white"
          >
            <X size={18} />
          </button>
        )}
      </form>

      {showDropdown && (
        <div className="absolute left-0 right-0 top-full z-70 mt-3 overflow-hidden border border-white/10 bg-zinc-950 shadow-2xl">
          {loading ? (
            <div className="px-4 py-5 text-sm text-zinc-500">
              Searching...
            </div>
          ) : results.length > 0 ? (
            <div>
              {results.map((product) => {
                const price =
                  product.sale_price ?? product.mrp;

                return (
                  <Link
                    key={product.id}
                    href={`/shop/${product.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-4 transition-colors last:border-b-0 hover:bg-white/5"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-bold text-white">
                        {product.name}
                      </p>

                      {product.brand_display_name && (
                        <p className="mt-1 text-xs text-zinc-500">
                          {product.brand_display_name}
                        </p>
                      )}
                    </div>

                    {price !== null && (
                      <span className="shrink-0 text-sm font-bold text-zinc-300">
                        ₹{Number(price).toLocaleString("en-IN")}
                      </span>
                    )}
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={handleSubmit}
                className="w-full border-t border-white/10 px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-red-500 transition-colors hover:bg-red-500/10"
              >
                View all search results
              </button>
            </div>
          ) : (
            <div className="px-4 py-5 text-sm text-zinc-500">
              No matching products found.
            </div>
          )}
        </div>
      )}
    </div>
  );
}