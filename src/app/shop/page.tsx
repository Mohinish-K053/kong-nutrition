import Link from "next/link";
import {
    ArrowDownRight,
    ArrowRight,
    Dumbbell,
    HeartPulse,
    Search,
    Sparkles,
} from "lucide-react";

import { ProductCard } from "@/components/products/product-card";
import { ShopFilters } from "@/components/products/shop-filters";
import { ShopSort } from "@/components/products/shop-sort";
import { getProducts } from "@/lib/products";
import { createClient } from "@/lib/supabase/server";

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

    const activeCategory =
        category?.replaceAll("-", " ") ?? null;

    const formattedCategory = activeCategory
        ? activeCategory.replace(/\b\w/g, (letter) =>
              letter.toUpperCase()
          )
        : null;

    return (
        <main className="min-h-screen overflow-hidden bg-[var(--kong-porcelain)] text-[var(--kong-ink)]">
            {/* =====================================================
                HERO
            ===================================================== */}
            <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[var(--kong-copper)]/10 blur-3xl"
                />

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-48 -left-32 h-[30rem] w-[30rem] rounded-full bg-[var(--kong-plum)]/5 blur-3xl"
                />

                <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-14 sm:px-8 md:pb-24 md:pt-20 lg:px-12 lg:pb-28 lg:pt-24">
                    <div className="grid gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:items-end lg:gap-20">
                        <div>
                            <div className="flex items-center gap-3">
                                <span className="h-px w-8 bg-[var(--kong-copper)]" />

                                <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                    Kong Nutrition / Shop
                                </p>
                            </div>

                            <h1 className="kong-display mt-6 max-w-5xl text-[3.25rem] leading-[0.92] tracking-[-0.055em] text-[var(--kong-plum)] sm:text-6xl md:text-7xl lg:text-[6.7rem]">
                                Nutrition for the
                                <span className="block text-[var(--kong-ink)]">
                                    work you put in.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-2xl text-base leading-7 text-[var(--kong-ink-soft)] sm:text-lg sm:leading-8">
                                Explore the Kong Nutrition range across
                                performance, training, recovery, and everyday
                                wellness. Build your routine around products
                                designed to fit the way you train, live, and
                                move.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link
                                    href="#catalog"
                                    className="!text-white group inline-flex min-h-12 items-center gap-3 rounded-full bg-[var(--kong-plum)] px-6 py-3 font-display text-sm font-semibold text-[var(--kong-porcelain)] shadow-[0_12px_30px_rgba(53,30,41,0.12)] transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-[var(--kong-plum-soft)] hover:shadow-[0_16px_38px_rgba(53,30,41,0.17)]"
                                >
                                    Explore collection

                                    <ArrowDownRight
                                        size={17}
                                        strokeWidth={1.8}
                                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                                    />
                                </Link>

                                <Link
                                    href="/shop?category=sports-nutrition"
                                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--border-medium)] bg-white/55 px-6 py-3 font-display text-sm font-semibold text-[var(--kong-plum)] backdrop-blur-sm transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-[var(--kong-copper)] hover:bg-white"
                                >
                                    Performance range
                                    <ArrowRight
                                        size={16}
                                        strokeWidth={1.7}
                                    />
                                </Link>
                            </div>
                        </div>

                        <div className="lg:pb-1">
                            <div className="relative overflow-hidden rounded-[32px] border border-[var(--border-subtle)] bg-white/55 p-7 shadow-[var(--shadow-soft)] backdrop-blur-md sm:p-9">
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-full bg-[var(--kong-copper)]/10 blur-3xl"
                                />

                                <div className="relative">
                                    <div className="flex items-center justify-between">
                                        <p className="kong-eyebrow text-[var(--kong-muted)]">
                                            The Kong approach
                                        </p>

                                        <span className="font-mono text-[0.58rem] tracking-[0.16em] text-[var(--kong-copper-dark)]">
                                            01 / 04
                                        </span>
                                    </div>

                                    <p className="mt-7 max-w-sm font-display text-[2rem] leading-[1.05] tracking-[-0.04em] text-[var(--kong-plum)] sm:text-[2.35rem]">
                                        Purposeful products.
                                        <br />
                                        Clear choices.
                                        <br />
                                        No unnecessary noise.
                                    </p>

                                    <div className="mt-8 h-px w-full bg-[var(--border-subtle)]" />

                                    <div className="mt-5 flex items-start gap-4">
                                        <Sparkles
                                            size={18}
                                            className="mt-0.5 shrink-0 text-[var(--kong-copper-dark)]"
                                            strokeWidth={1.6}
                                        />

                                        <p className="text-sm leading-6 text-[var(--kong-ink-soft)]">
                                            Browse by category, explore
                                            products around your goals, and
                                            choose the format that fits your
                                            routine.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                KONG WORLDS
            ===================================================== */}
            <section className="border-b border-[var(--border-subtle)] bg-[var(--kong-stone-light)]/65">
                <div className="mx-auto grid max-w-[1440px] md:grid-cols-3">
                    <Link
                        href="/shop?category=sports-nutrition"
                        className="group border-b border-[var(--border-subtle)] p-6 transition-colors duration-300 hover:bg-white/35 md:border-b-0 md:border-r sm:p-8 lg:p-10"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--kong-plum)] text-[var(--kong-porcelain)]">
                                <Dumbbell
                                    size={18}
                                    strokeWidth={1.7}
                                />
                            </div>

                            <ArrowRight
                                size={17}
                                className="text-[var(--kong-muted)] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[var(--kong-plum)]"
                            />
                        </div>

                        <p className="mt-7 font-mono text-[0.6rem] tracking-[0.16em] text-[var(--kong-copper-dark)]">
                            WORLD 01
                        </p>

                        <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.035em] text-[var(--kong-plum)]">
                            Performance
                        </h2>

                        <p className="mt-3 max-w-sm text-sm leading-6 text-[var(--kong-ink-soft)]">
                            Protein, gainers, amino support, creatine, and
                            other products from the sports nutrition range.
                        </p>

                        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--kong-plum)]">
                            Explore performance
                            <span className="transition-transform duration-300 group-hover:translate-x-1">
                                →
                            </span>
                        </span>
                    </Link>

                    <Link
                        href="/shop?category=lifestyle-wellness"
                        className="group border-b border-[var(--border-subtle)] p-6 transition-colors duration-300 hover:bg-white/35 md:border-b-0 md:border-r sm:p-8 lg:p-10"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--kong-plum)] shadow-sm">
                                <HeartPulse
                                    size={18}
                                    strokeWidth={1.7}
                                />
                            </div>

                            <ArrowRight
                                size={17}
                                className="text-[var(--kong-muted)] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[var(--kong-plum)]"
                            />
                        </div>

                        <p className="mt-7 font-mono text-[0.6rem] tracking-[0.16em] text-[var(--kong-copper-dark)]">
                            WORLD 02
                        </p>

                        <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.035em] text-[var(--kong-plum)]">
                            Wellness
                        </h2>

                        <p className="mt-3 max-w-sm text-sm leading-6 text-[var(--kong-ink-soft)]">
                            Explore Kong&apos;s lifestyle and wellness range
                            for everyday nutrition and routine support.
                        </p>

                        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--kong-plum)]">
                            Explore wellness
                            <span className="transition-transform duration-300 group-hover:translate-x-1">
                                →
                            </span>
                        </span>
                    </Link>

                    <a
                        href="#catalog"
                        className="group p-6 transition-colors duration-300 hover:bg-white/35 sm:p-8 lg:p-10"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--kong-copper)]/15 text-[var(--kong-copper-dark)]">
                                <Sparkles
                                    size={18}
                                    strokeWidth={1.7}
                                />
                            </div>

                            <ArrowDownRight
                                size={17}
                                className="text-[var(--kong-muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[var(--kong-plum)]"
                            />
                        </div>

                        <p className="mt-7 font-mono text-[0.6rem] tracking-[0.16em] text-[var(--kong-copper-dark)]">
                            WORLD 03
                        </p>

                        <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.035em] text-[var(--kong-plum)]">
                            Find your routine
                        </h2>

                        <p className="mt-3 max-w-sm text-sm leading-6 text-[var(--kong-ink-soft)]">
                            Use the catalogue controls to narrow the range by
                            category, search, price, and sorting.
                        </p>

                        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--kong-plum)]">
                            Browse all products
                            <span className="transition-transform duration-300 group-hover:translate-x-1">
                                →
                            </span>
                        </span>
                    </a>
                </div>
            </section>

            {/* =====================================================
                CATALOG
            ===================================================== */}
            <section
                id="catalog"
                className="mx-auto max-w-[1440px] scroll-mt-24 px-5 py-16 sm:px-8 md:py-20 lg:px-12"
            >
                <div className="flex flex-col gap-6 border-b border-[var(--border-subtle)] pb-8 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <div className="flex items-center gap-3">
                            <span className="h-px w-8 bg-[var(--kong-copper)]" />

                            <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                Explore the collection
                            </p>
                        </div>

                        <h2 className="kong-display mt-4 max-w-3xl text-4xl leading-[0.98] tracking-[-0.045em] text-[var(--kong-plum)] sm:text-5xl md:text-6xl">
                            Find what fits
                            <span className="block text-[var(--kong-ink)]">
                                your routine.
                            </span>
                        </h2>

                        <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--kong-ink-soft)]">
                            Compare the collection at your own pace. Start
                            with a category, search by what you need, or
                            browse the full Kong range.
                        </p>
                    </div>

                    <div className="shrink-0">
                        <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.14em] text-[var(--kong-muted)] lg:text-right">
                            {products.length}{" "}
                            {products.length === 1
                                ? "product"
                                : "products"}{" "}
                            in collection
                        </p>

                        {formattedCategory ? (
                            <p className="mt-2 text-right font-display text-sm font-semibold text-[var(--kong-plum)]">
                                {formattedCategory}
                            </p>
                        ) : null}
                    </div>
                </div>

                {/* Controls */}
                <div className="border-b border-[var(--border-subtle)] py-5">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                        <div className="min-w-0">
                            <p className="text-sm font-semibold text-[var(--kong-ink-soft)]">
                                {products.length}{" "}
                                {formattedCategory
                                    ? `products in ${formattedCategory}`
                                    : "products"}
                            </p>

                            {q ? (
                                <div className="mt-2 flex items-center gap-2">
                                    <Search
                                        size={12}
                                        className="shrink-0 text-[var(--kong-copper-dark)]"
                                    />

                                    <p className="truncate font-mono text-[0.64rem] font-medium uppercase tracking-[0.1em] text-[var(--kong-copper-dark)]">
                                        Search / {q}
                                    </p>
                                </div>
                            ) : null}
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <ShopSort />

                            <ShopFilters
                                categories={categories ?? []}
                            />
                        </div>
                    </div>
                </div>

                {/* Product grid */}
                <div className="mt-10">
                    {products.length === 0 ? (
                        <div className="rounded-[32px] border border-[var(--border-subtle)] bg-white/55 px-6 py-20 text-center shadow-[var(--shadow-soft)] sm:px-10">
                            <div className="mx-auto max-w-xl">
                                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--kong-stone-light)] text-[var(--kong-copper-dark)]">
                                    <Search
                                        size={19}
                                        strokeWidth={1.6}
                                    />
                                </div>

                                <p className="kong-eyebrow mt-6 text-[var(--kong-copper-dark)]">
                                    Collection search
                                </p>

                                <h2 className="kong-display mt-4 text-3xl tracking-[-0.04em] text-[var(--kong-plum)] sm:text-4xl">
                                    Nothing matched this selection.
                                </h2>

                                <p className="mx-auto mt-4 max-w-md text-base leading-7 text-[var(--kong-ink-soft)]">
                                    Try adjusting your search, category, or
                                    price filters to explore more of the Kong
                                    collection.
                                </p>

                                <Link
                                    href="/shop"
                                    className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--kong-plum)] px-6 py-3 font-display text-sm font-semibold text-[var(--kong-porcelain)] transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[var(--kong-plum-soft)]"
                                >
                                    View full collection
                                    <ArrowRight
                                        size={16}
                                        strokeWidth={1.7}
                                    />
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {products.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    id={product.id}
                                    name={product.name}
                                    category="KONG NUTRITION"
                                    price={
                                        product.sale_price ??
                                        product.mrp ??
                                        null
                                    }
                                    image={
                                        product.image ??
                                        undefined
                                    }
                                    href={`/shop/${product.slug}`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* =====================================================
                SHOP PHILOSOPHY
            ===================================================== */}
            <section className="border-t border-[var(--border-subtle)] bg-[var(--kong-stone-light)]">
                <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
                    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                        <div>
                            <div className="flex items-center gap-3">
                                <span className="h-px w-8 bg-[var(--kong-copper)]" />

                                <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                    More than a product shelf
                                </p>
                            </div>

                            <h2 className="kong-display mt-5 max-w-xl text-4xl leading-[0.98] tracking-[-0.045em] text-[var(--kong-plum)] sm:text-5xl">
                                Your nutrition should work with your life.
                            </h2>
                        </div>

                        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
                            <div>
                                <span className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--kong-copper-dark)]">
                                    01
                                </span>

                                <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.025em] text-[var(--kong-plum)]">
                                    Start with your goal
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[var(--kong-ink-soft)]">
                                    Think about what your routine needs first.
                                    Training performance, recovery, everyday
                                    nutrition, or wellness can each lead you
                                    toward a different part of the collection.
                                </p>
                            </div>

                            <div>
                                <span className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--kong-copper-dark)]">
                                    02
                                </span>

                                <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.025em] text-[var(--kong-plum)]">
                                    Choose your format
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[var(--kong-ink-soft)]">
                                    Compare products, flavours, sizes, and
                                    available variants on their individual
                                    product pages before making your choice.
                                </p>
                            </div>

                            <div>
                                <span className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--kong-copper-dark)]">
                                    03
                                </span>

                                <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.025em] text-[var(--kong-plum)]">
                                    Keep it consistent
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[var(--kong-ink-soft)]">
                                    The best routine is one you can actually
                                    maintain. Use the Kong collection to build
                                    a simple approach that fits your schedule.
                                </p>
                            </div>

                            <div>
                                <span className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--kong-copper-dark)]">
                                    04
                                </span>

                                <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.025em] text-[var(--kong-plum)]">
                                    Know what you are buying
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[var(--kong-ink-soft)]">
                                    Each product page brings its available
                                    details together, including ingredients,
                                    nutrition information, usage information,
                                    and available variants.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                FINAL STATEMENT
            ===================================================== */}
            <section className="bg-[var(--kong-plum)] text-[var(--kong-porcelain)]">
                <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
                    <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="kong-eyebrow text-[var(--kong-copper-light)]">
                                Kong Nutrition
                            </p>

                            <h2 className="kong-display mt-4 max-w-4xl text-4xl leading-[0.98] tracking-[-0.045em] sm:text-5xl md:text-6xl">
                                Train with intention.
                                <span className="block text-[var(--kong-copper-light)]">
                                    Live with purpose.
                                </span>
                            </h2>
                        </div>

                        <Link
                            href="#catalog"
                            className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full border border-white/20 px-6 py-3 text-sm font-semibold transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-[var(--kong-copper-light)] hover:bg-white/5 md:self-auto"
                        >
                            Explore products

                            <ArrowRight
                                size={16}
                                strokeWidth={1.7}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}