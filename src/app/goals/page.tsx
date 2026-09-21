import Link from "next/link";
import {
    ArrowDownRight,
    ArrowRight,
    Target,
    Sparkles,
} from "lucide-react";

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

                <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-24 lg:px-12 lg:py-28">
                    <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-20">
                        <div>
                            <div className="flex items-center gap-3">
                                <span className="h-px w-8 bg-[var(--kong-copper)]" />

                                <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                    Kong Nutrition / Goals
                                </p>
                            </div>

                            <h1 className="kong-display mt-6 max-w-5xl text-[3.4rem] leading-[0.91] tracking-[-0.055em] text-[var(--kong-plum)] sm:text-6xl md:text-7xl lg:text-[6.8rem]">
                                Start with the
                                <span className="block text-[var(--kong-ink)]">
                                    outcome.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-2xl text-base leading-7 text-[var(--kong-ink-soft)] sm:text-lg sm:leading-8">
                                Explore products according to the goals
                                already defined in the Kong catalogue.
                                Choose a direction, then discover the
                                products connected to it.
                            </p>

                            <Link
                                href="#goals"
                                className="!text-white group mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-[var(--kong-plum)] px-6 py-3 font-display text-sm font-semibold text-[var(--kong-porcelain)] shadow-[0_12px_30px_rgba(53,30,41,0.12)] transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-[var(--kong-plum-soft)] hover:shadow-[0_16px_38px_rgba(53,30,41,0.17)]"
                            >
                                Explore goals
                                <ArrowDownRight
                                    size={17}
                                    strokeWidth={1.8}
                                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                                />
                            </Link>
                        </div>

                        <div>
                            <div className="relative overflow-hidden rounded-[32px] border border-[var(--border-subtle)] bg-white/55 p-7 shadow-[var(--shadow-soft)] backdrop-blur-md sm:p-9">
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[var(--kong-copper)]/10 blur-3xl"
                                />

                                <div className="relative">
                                    <div className="flex items-center justify-between">
                                        <p className="kong-eyebrow text-[var(--kong-muted)]">
                                            Goal discovery
                                        </p>

                                        <Sparkles
                                            size={18}
                                            strokeWidth={1.5}
                                            className="text-[var(--kong-copper-dark)]"
                                        />
                                    </div>

                                    <p className="mt-7 font-display text-[2rem] leading-[1.05] tracking-[-0.04em] text-[var(--kong-plum)] sm:text-[2.35rem]">
                                        One goal.
                                        <br />
                                        A clearer
                                        <br />
                                        starting point.
                                    </p>

                                    <div className="mt-8 h-px w-full bg-[var(--border-subtle)]" />

                                    <p className="mt-5 text-sm leading-6 text-[var(--kong-ink-soft)]">
                                        Goals come directly from the
                                        information configured in the Kong
                                        product catalogue.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                GOALS
            ===================================================== */}
            <section
                id="goals"
                className="mx-auto max-w-[1440px] scroll-mt-24 px-5 py-16 sm:px-8 md:py-20 lg:px-12"
            >
                <div className="flex flex-col gap-6 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end md:justify-between">
                    <div>
                        <div className="flex items-center gap-3">
                            <span className="h-px w-8 bg-[var(--kong-copper)]" />

                            <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                Choose your direction
                            </p>
                        </div>

                        <h2 className="kong-display mt-4 max-w-3xl text-4xl leading-[0.98] tracking-[-0.045em] text-[var(--kong-plum)] sm:text-5xl md:text-6xl">
                            Shop by goal.
                        </h2>
                    </div>

                    <p className="max-w-md text-sm leading-6 text-[var(--kong-muted)] md:text-right">
                        Select a goal to explore the Kong products currently
                        associated with it in the catalogue.
                    </p>
                </div>

                {goals.length > 0 ? (
                    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {goals.map((goal, index) => (
                            <Link
                                key={goal}
                                href={`/shop?q=${encodeURIComponent(
                                    goal
                                )}`}
                                className="group relative min-h-[250px] overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-white/55 p-7 shadow-[var(--shadow-soft)] transition-[transform,border-color,background-color,box-shadow] duration-500 hover:-translate-y-1 hover:border-[var(--kong-copper)]/35 hover:bg-white hover:shadow-[var(--shadow-medium)] sm:p-8"
                            >
                                {/* Number */}
                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-[0.62rem] font-medium tracking-[0.15em] text-[var(--kong-copper-dark)]">
                                        {String(index + 1).padStart(
                                            2,
                                            "0"
                                        )}
                                    </span>

                                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] text-[var(--kong-plum)] transition-[transform,background-color,border-color] duration-300 group-hover:translate-x-0.5 group-hover:border-[var(--kong-copper)] group-hover:bg-white">
                                        <ArrowRight
                                            size={16}
                                            strokeWidth={1.7}
                                            className="transition-transform duration-300 group-hover:translate-x-0.5"
                                        />
                                    </div>
                                </div>

                                {/* Decorative field */}
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full border border-[var(--kong-copper)]/10 transition-transform duration-700 group-hover:scale-110"
                                />

                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute bottom-3 right-3 h-24 w-24 rounded-full border border-[var(--kong-plum)]/5"
                                />

                                <div className="relative mt-16">
                                    <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                        Goal
                                    </p>

                                    <h3 className="mt-3 max-w-[90%] font-display text-2xl font-semibold leading-[1.05] tracking-[-0.04em] text-[var(--kong-plum)] sm:text-[1.8rem]">
                                        {goal}
                                    </h3>

                                    <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--kong-ink-soft)] transition-colors duration-300 group-hover:text-[var(--kong-plum)]">
                                        Explore products
                                        <ArrowRight
                                            size={15}
                                            strokeWidth={1.7}
                                            className="transition-transform duration-300 group-hover:translate-x-1"
                                        />
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <section className="mt-10 overflow-hidden rounded-[32px] border border-[var(--border-subtle)] bg-white/55 shadow-[var(--shadow-soft)]">
                        <div className="grid md:grid-cols-[180px_1fr]">
                            <div className="flex min-h-[180px] items-center justify-center border-b border-[var(--border-subtle)] bg-[var(--kong-stone-light)] p-8 md:border-b-0 md:border-r">
                                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[var(--kong-copper)]/25 bg-[var(--kong-porcelain)] text-[var(--kong-copper-dark)]">
                                    <Target
                                        size={42}
                                        strokeWidth={1.3}
                                    />
                                </div>
                            </div>

                            <div className="p-8 md:p-10 lg:p-12">
                                <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                    Goal catalogue
                                </p>

                                <h2 className="kong-display mt-3 text-3xl tracking-[-0.04em] text-[var(--kong-plum)] sm:text-4xl">
                                    Goals are being configured.
                                </h2>

                                <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--kong-ink-soft)]">
                                    Goal-based product recommendations will
                                    appear here once goal information is
                                    configured in the Kong catalogue.
                                </p>

                                <Link
                                    href="/shop"
                                    className="!text-white mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--kong-plum)] px-6 py-3 font-display text-sm font-semibold text-[var(--kong-porcelain)] shadow-[0_10px_26px_rgba(53,30,41,0.12)] transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[var(--kong-plum-soft)]"
                                >
                                    Explore all products
                                    <ArrowRight
                                        size={17}
                                        strokeWidth={1.7}
                                    />
                                </Link>
                            </div>
                        </div>
                    </section>
                )}
            </section>

            {/* =====================================================
                HOW IT WORKS
            ===================================================== */}
            <section className="border-t border-[var(--border-subtle)] bg-[var(--kong-stone-light)]">
                <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
                    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                        <div>
                            <div className="flex items-center gap-3">
                                <span className="h-px w-8 bg-[var(--kong-copper)]" />

                                <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                    A simple starting point
                                </p>
                            </div>

                            <h2 className="kong-display mt-5 max-w-xl text-4xl leading-[0.98] tracking-[-0.045em] text-[var(--kong-plum)] sm:text-5xl">
                                Find the direction.
                                <span className="block text-[var(--kong-ink)]">
                                    Then explore.
                                </span>
                            </h2>
                        </div>

                        <div className="grid gap-8 sm:grid-cols-3">
                            <div>
                                <span className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--kong-copper-dark)]">
                                    01
                                </span>

                                <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.025em] text-[var(--kong-plum)]">
                                    Choose a goal
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[var(--kong-ink-soft)]">
                                    Start with the outcome that best matches
                                    what you are looking for.
                                </p>
                            </div>

                            <div>
                                <span className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--kong-copper-dark)]">
                                    02
                                </span>

                                <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.025em] text-[var(--kong-plum)]">
                                    Explore products
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[var(--kong-ink-soft)]">
                                    Kong takes you to products already
                                    associated with that goal.
                                </p>
                            </div>

                            <div>
                                <span className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--kong-copper-dark)]">
                                    03
                                </span>

                                <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.025em] text-[var(--kong-plum)]">
                                    Compare your options
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[var(--kong-ink-soft)]">
                                    Review the available products and choose
                                    the format that fits your routine.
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
                                Choose your direction.
                                <span className="block text-[var(--kong-copper-light)]">
                                    Build your routine.
                                </span>
                            </h2>
                        </div>

                        <Link
                            href="/shop"
                            className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full border border-white/20 px-6 py-3 text-sm font-semibold transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-[var(--kong-copper-light)] hover:bg-white/5 md:self-auto"
                        >
                            Explore all products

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