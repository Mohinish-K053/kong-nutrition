import Link from "next/link";
import {
    ArrowRight,
    CheckCircle2,
    ScanLine,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

export default function AuthenticityPage() {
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
                                    Kong Nutrition / Authenticity
                                </p>
                            </div>

                            <h1 className="kong-display mt-6 max-w-5xl text-[3.5rem] leading-[0.9] tracking-[-0.055em] text-[var(--kong-plum)] sm:text-6xl md:text-7xl lg:text-[6.8rem]">
                                Know what
                                <span className="block text-[var(--kong-ink)]">
                                    you bought.
                                </span>
                            </h1>

                            <p className="mt-10 py-4 max-w-2xl text-base leading-7 text-[var(--kong-ink-soft)] sm:text-lg sm:leading-8">
                                Product authenticity verification information
                                will be published here as the official Kong
                                verification process is configured.
                            </p>
                        </div>

                        {/* =================================================
                            VERIFICATION VISUAL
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
                                        <ShieldCheck
                                            size={60}
                                            strokeWidth={1.1}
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
                                    TRUST SYSTEM
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                VERIFICATION STATUS
            ===================================================== */}
            <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
                <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-10">
                    <div className="rounded-[30px] border border-[var(--border-subtle)] bg-[var(--kong-stone-light)] p-7 sm:p-9">
                        <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                            Official verification
                        </p>

                        <h2 className="kong-display mt-5 text-4xl leading-[0.95] tracking-[-0.045em] text-[var(--kong-plum)] sm:text-5xl">
                            Coming soon.
                        </h2>

                        <div className="mt-7 flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--kong-copper)]/25 bg-[var(--kong-porcelain)]">
                                <ShieldCheck
                                    size={17}
                                    strokeWidth={1.5}
                                    className="text-[var(--kong-copper-dark)]"
                                />
                            </span>

                            <span className="text-sm font-semibold text-[var(--kong-ink-soft)]">
                                Verification system being configured
                            </span>
                        </div>
                    </div>

                    <div className="rounded-[30px] border border-[var(--border-subtle)] bg-white/55 p-7 shadow-[var(--shadow-soft)] sm:p-9">
                        <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--kong-stone-light)] text-[var(--kong-copper-dark)]">
                                <ScanLine
                                    size={18}
                                    strokeWidth={1.5}
                                />
                            </span>

                            <p className="kong-eyebrow text-[var(--kong-muted)]">
                                Verification experience
                            </p>
                        </div>

                        <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--kong-ink-soft)]">
                            The official Kong verification process will be
                            published here once it has been configured. Until
                            then, this page does not ask you to enter a code
                            or claim that a product has been verified.
                        </p>

                        <div className="mt-8 grid gap-5 border-t border-[var(--border-subtle)] pt-7 sm:grid-cols-3">
                            <div>
                                <span className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--kong-copper-dark)]">
                                    01
                                </span>

                                <p className="mt-2 font-display text-sm font-semibold text-[var(--kong-plum)]">
                                    Official process
                                </p>
                            </div>

                            <div>
                                <span className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--kong-copper-dark)]">
                                    02
                                </span>

                                <p className="mt-2 font-display text-sm font-semibold text-[var(--kong-plum)]">
                                    Clear verification
                                </p>
                            </div>

                            <div>
                                <span className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--kong-copper-dark)]">
                                    03
                                </span>

                                <p className="mt-2 font-display text-sm font-semibold text-[var(--kong-plum)]">
                                    Product confidence
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
                TRUST PRINCIPLES
            ===================================================== */}
            <section className="border-t border-[var(--border-subtle)] bg-[var(--kong-stone-light)]">
                <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
                    <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
                        <div>
                            <div className="flex items-center gap-3">
                                <span className="h-px w-8 bg-[var(--kong-copper)]" />

                                <p className="kong-eyebrow text-[var(--kong-copper-dark)]">
                                    Trust by design
                                </p>
                            </div>

                            <h2 className="kong-display mt-5 max-w-xl text-4xl leading-[0.98] tracking-[-0.045em] text-[var(--kong-plum)] sm:text-5xl">
                                Clear information.
                                <span className="block text-[var(--kong-ink)]">
                                    No guesswork.
                                </span>
                            </h2>
                        </div>

                        <div className="grid gap-8 sm:grid-cols-2">
                            <div className="border-t border-[var(--border-subtle)] pt-5">
                                <CheckCircle2
                                    size={20}
                                    strokeWidth={1.4}
                                    className="text-[var(--kong-copper-dark)]"
                                />

                                <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.025em] text-[var(--kong-plum)]">
                                    Official information
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[var(--kong-ink-soft)]">
                                    Verification details will be published
                                    through the official Kong storefront
                                    once configured.
                                </p>
                            </div>

                            <div className="border-t border-[var(--border-subtle)] pt-5">
                                <CheckCircle2
                                    size={20}
                                    strokeWidth={1.4}
                                    className="text-[var(--kong-copper-dark)]"
                                />

                                <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.025em] text-[var(--kong-plum)]">
                                    A clear experience
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[var(--kong-ink-soft)]">
                                    The final verification flow will be
                                    presented here without unnecessary
                                    complexity.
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
                                Until verification is live,
                                <span className="block text-[var(--kong-copper-light)]">
                                    explore the Kong catalogue.
                                </span>
                            </h2>
                        </div>

                        <Link
                            href="/shop"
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