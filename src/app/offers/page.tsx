import Link from "next/link";
import {
    ArrowRight,
    BadgePercent,
    Clock3,
    Sparkles,
} from "lucide-react";

export default function OffersPage() {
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
                    <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">
                        <div>
                            <div className="flex items-center gap-3">
                                <span className="h-px w-8 bg-[var(--kong-copper)]" />

                                <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                    Kong Nutrition / Offers
                                </p>
                            </div>

                            <h1 className="kong-display mt-6 max-w-5xl text-[3.5rem] leading-[0.9] tracking-[-0.055em] text-[var(--kong-plum)] sm:text-6xl md:text-7xl lg:text-[6.8rem]">
                                Value that
                                <span className="block text-[var(--kong-ink)]">
                                    fits your routine.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-2xl text-base leading-7 text-[var(--kong-ink-soft)] sm:text-lg sm:leading-8">
                                Promotional offers will appear here when they
                                are configured and active in the Kong
                                storefront.
                            </p>

                            <Link
                                href="/shop"
                                className="!text-white group mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-[var(--kong-plum)] px-6 py-3 font-display text-sm font-semibold text-[var(--kong-porcelain)] shadow-[0_12px_30px_rgba(53,30,41,0.12)] transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-[var(--kong-plum-soft)] hover:shadow-[0_16px_38px_rgba(53,30,41,0.17)]"
                            >
                                Explore the catalogue
                                <ArrowRight
                                    size={17}
                                    strokeWidth={1.8}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </Link>
                        </div>

                        {/* =================================================
                            OFFER VISUAL
                        ================================================= */}
                        <div className="relative">
                            <div className="relative mx-auto aspect-square max-w-[430px] overflow-hidden rounded-[36px] border border-[var(--border-subtle)] bg-white/55 shadow-[var(--shadow-medium)] backdrop-blur-md">
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-8 rounded-[28px] border border-[var(--kong-copper)]/15"
                                />

                                <div
                                    aria-hidden="true"
                                    className="absolute inset-16 rounded-full border border-[var(--kong-plum)]/10"
                                />

                                <div
                                    aria-hidden="true"
                                    className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--kong-copper)]/10 blur-3xl"
                                />

                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="relative flex h-36 w-36 items-center justify-center rounded-[30px] border border-[var(--kong-copper)]/25 bg-[var(--kong-porcelain)] shadow-[0_24px_60px_rgba(41,37,38,0.12)]">
                                        <BadgePercent
                                            size={58}
                                            strokeWidth={1.15}
                                            className="text-[var(--kong-plum)]"
                                        />

                                        <span className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--kong-copper)]/30 bg-white text-[var(--kong-copper-dark)]">
                                            <Sparkles
                                                size={15}
                                                strokeWidth={1.5}
                                            />
                                        </span>
                                    </div>
                                </div>

                                <span className="absolute left-8 top-8 font-mono text-[0.58rem] tracking-[0.16em] text-[var(--kong-copper-dark)]">
                                    KONG
                                </span>

                                <span className="absolute bottom-8 right-8 font-mono text-[0.58rem] tracking-[0.16em] text-[var(--kong-muted)]">
                                    PROMOTIONAL SYSTEM
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                CURRENT STATE
            ===================================================== */}
            <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
                <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
                    <div className="rounded-[30px] border border-[var(--border-subtle)] bg-[var(--kong-stone-light)] p-7 sm:p-9">
                        <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                            Offers catalogue
                        </p>

                        <p className="kong-display mt-5 text-4xl leading-[0.95] tracking-[-0.045em] text-[var(--kong-plum)] sm:text-5xl">
                            Promotions are being configured.
                        </p>
                    </div>

                    <div className="rounded-[30px] border border-[var(--border-subtle)] bg-white/55 p-7 shadow-[var(--shadow-soft)] sm:p-9">
                        <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--kong-stone-light)] text-[var(--kong-copper-dark)]">
                                <Clock3
                                    size={18}
                                    strokeWidth={1.5}
                                />
                            </span>

                            <p className="kong-eyebrow text-[var(--kong-muted)]">
                                Coming to this space
                            </p>
                        </div>

                        <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--kong-ink-soft)]">
                            Active promotional offers will appear here once
                            offer configurations are available. This keeps
                            the storefront accurate rather than displaying
                            promotions that have not been configured.
                        </p>

                        <div className="mt-8 grid gap-5 border-t border-[var(--border-subtle)] pt-7 sm:grid-cols-3">
                            <div>
                                <span className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--kong-copper-dark)]">
                                    01
                                </span>

                                <p className="mt-2 font-display text-sm font-semibold text-[var(--kong-plum)]">
                                    Active offers
                                </p>
                            </div>

                            <div>
                                <span className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--kong-copper-dark)]">
                                    02
                                </span>

                                <p className="mt-2 font-display text-sm font-semibold text-[var(--kong-plum)]">
                                    Clear promotion details
                                </p>
                            </div>

                            <div>
                                <span className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--kong-copper-dark)]">
                                    03
                                </span>

                                <p className="mt-2 font-display text-sm font-semibold text-[var(--kong-plum)]">
                                    Straightforward value
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                SHOP BRIDGE
            ===================================================== */}
            <section className="bg-[var(--kong-plum)] text-[var(--kong-porcelain)]">
                <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
                    <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="kong-eyebrow text-[var(--kong-copper-light)]">
                                Kong Nutrition
                            </p>

                            <h2 className="kong-display mt-4 max-w-4xl text-4xl leading-[0.98] tracking-[-0.045em] sm:text-5xl md:text-6xl">
                                No active offers yet.
                                <span className="block text-[var(--kong-copper-light)]">
                                    The full catalogue is ready.
                                </span>
                            </h2>
                        </div>

                        <Link
                            href="/shop"
                            className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full border border-white/20 px-6 py-3 text-sm font-semibold transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-[var(--kong-copper-light)] hover:bg-white/5 md:self-auto"
                        >
                            Shop all products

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