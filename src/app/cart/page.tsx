"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    Check,
    Minus,
    Plus,
    ShieldCheck,
    ShoppingBag,
    Sparkles,
    Trash2,
} from "lucide-react";

import { useCartStore } from "@/store/cart";

const FREE_SHIPPING_THRESHOLD = 2000;

export default function CartPage() {
    const items = useCartStore((state) => state.items);
    const updateQuantity = useCartStore((state) => state.updateQuantity);
    const removeItem = useCartStore((state) => state.removeItem);
    const reduceMotion = useReducedMotion();

    const subtotal = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const remainingForFreeShipping = Math.max(
        FREE_SHIPPING_THRESHOLD - subtotal,
        0
    );

    const shippingProgress = Math.min(
        (subtotal / FREE_SHIPPING_THRESHOLD) * 100,
        100
    );

    if (items.length === 0) {
        return (
            <main className="min-h-[calc(100svh-76px)] bg-[var(--kong-porcelain)] px-5 py-16 text-[var(--kong-ink)] sm:px-8 lg:px-12 lg:py-24">
                <div className="mx-auto flex min-h-[70vh] max-w-5xl items-center justify-center">
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: reduceMotion ? 0 : 20,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        transition={{ duration: 0.5 }}
                        className="w-full max-w-2xl text-center"
                    >
                        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white shadow-[var(--shadow-soft)]">
                            <ShoppingBag
                                size={34}
                                strokeWidth={1.4}
                                className="text-[var(--kong-plum)]"
                            />
                        </div>

                        <p className="kong-eyebrow mt-8 text-[var(--kong-copper-dark)]">
                            KONG / YOUR BAG
                        </p>

                        <h1 className="kong-display mt-4 text-5xl leading-[0.95] text-[var(--kong-plum)] sm:text-6xl lg:text-7xl">
                            Nothing here
                            <br />
                            <span className="text-[var(--kong-ink)]">
                                yet.
                            </span>
                        </h1>

                        <p className="mx-auto mt-6 max-w-md text-base leading-7 text-[var(--kong-muted)]">
                            Your next training essential is waiting. Explore
                            the Kong collection and build your stack.
                        </p>

                        <Link
                            href="/shop"
                            className="group mt-9 inline-flex min-h-13 items-center gap-4 rounded-full bg-[var(--kong-plum)] px-7 py-3 font-display text-sm font-semibold text-white shadow-[0_18px_45px_rgba(53,30,41,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--kong-plum-soft)]"
                        >
                            EXPLORE KONG

                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-transform duration-300 group-hover:rotate-45">
                                <ArrowRight size={14} />
                            </span>
                        </Link>
                    </motion.div>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-[calc(100svh-76px)] bg-[var(--kong-porcelain)] text-[var(--kong-ink)]">
            {/* =====================================================
                TOP ATMOSPHERE
            ====================================================== */}
            <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
                <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-[var(--kong-copper)]/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[var(--kong-plum)]/[0.04] blur-3xl" />

                <div className="relative mx-auto max-w-[1500px] px-5 pb-12 pt-14 sm:px-8 lg:px-12 lg:pb-16 lg:pt-20">
                    <div className="flex flex-wrap items-end justify-between gap-8">
                        <div>
                            <div className="flex items-center gap-3">
                                <span className="font-mono text-[10px] tracking-[0.25em] text-[var(--kong-copper-dark)]">
                                    01
                                </span>

                                <span className="h-px w-12 bg-[var(--kong-copper)]" />

                                <span className="kong-eyebrow text-[var(--kong-muted)]">
                                    KONG / YOUR BAG
                                </span>
                            </div>

                            <h1 className="kong-display mt-6 text-5xl leading-[0.9] text-[var(--kong-plum)] sm:text-6xl lg:text-8xl">
                                Your
                                <br className="sm:hidden" /> collection.
                            </h1>
                        </div>

                        <Link
                            href="/shop"
                            className="group inline-flex items-center gap-3 rounded-full border border-[var(--border-medium)] bg-white/60 px-5 py-3 text-sm font-semibold text-[var(--kong-plum)] backdrop-blur-sm transition-all duration-300 hover:border-[var(--kong-copper)] hover:bg-white"
                        >
                            <ArrowLeft size={15} />
                            Continue Shopping
                        </Link>
                    </div>

                    <div className="mt-10 flex items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
                        <ShoppingBag
                            size={15}
                            className="text-[var(--kong-copper-dark)]"
                        />

                        <span className="kong-technical text-[var(--kong-muted)]">
                            {items.length}{" "}
                            {items.length === 1 ? "ITEM" : "ITEMS"} IN YOUR BAG
                        </span>
                    </div>
                </div>
            </section>

            {/* =====================================================
                CART CONTENT
            ====================================================== */}
            <section className="mx-auto max-w-[1500px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
                <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_390px] xl:items-start">
                    {/* =================================================
                        ITEMS
                    ================================================== */}
                    <div className="min-w-0">
                        <div className="mb-4 hidden grid-cols-[1fr_150px_120px] items-center gap-5 px-5 lg:grid">
                            <span className="kong-eyebrow text-[var(--kong-muted)]">
                                PRODUCT
                            </span>

                            <span className="kong-eyebrow text-center text-[var(--kong-muted)]">
                                QUANTITY
                            </span>

                            <span className="kong-eyebrow text-right text-[var(--kong-muted)]">
                                TOTAL
                            </span>
                        </div>

                        <div className="space-y-3">
                            <AnimatePresence initial={false}>
                                {items.map((item) => {
                                    const itemTotal =
                                        item.price * item.quantity;

                                    return (
                                        <motion.article
                                            key={`${item.productId}-${item.variantId ?? "default"}`}
                                            layout
                                            initial={{
                                                opacity: 0,
                                                y: reduceMotion ? 0 : 14,
                                            }}
                                            animate={{
                                                opacity: 1,
                                                y: 0,
                                            }}
                                            exit={{
                                                opacity: 0,
                                                x: reduceMotion ? 0 : -20,
                                                height: 0,
                                                marginBottom: 0,
                                            }}
                                            transition={{
                                                duration: reduceMotion
                                                    ? 0.2
                                                    : 0.4,
                                            }}
                                            className="group relative overflow-hidden rounded-[22px] border border-[var(--border-subtle)] bg-white shadow-[0_8px_30px_rgba(41,37,38,0.04)]"
                                        >
                                            <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[1fr_150px_120px] lg:items-center">
                                                {/* PRODUCT */}
                                                <div className="flex min-w-0 gap-4 sm:gap-5">
                                                    <Link
                                                        href={`/shop/${item.slug}`}
                                                        className="relative flex h-28 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[var(--kong-stone-light)] sm:h-32 sm:w-28"
                                                    >
                                                        {item.image ? (
                                                            <Image
                                                                src={item.image}
                                                                alt={item.name}
                                                                fill
                                                                sizes="112px"
                                                                className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.04]"
                                                            />
                                                        ) : (
                                                            <span className="font-display text-xs font-semibold tracking-[0.18em] text-[var(--kong-plum)]/20">
                                                                KONG
                                                            </span>
                                                        )}
                                                    </Link>

                                                    <div className="min-w-0 flex-1 py-1">
                                                        <div className="flex items-start justify-between gap-3 lg:hidden">
                                                            <Link
                                                                href={`/shop/${item.slug}`}
                                                                className="font-display text-lg font-semibold leading-tight text-[var(--kong-plum)] transition-colors hover:text-[var(--kong-copper-dark)]"
                                                            >
                                                                {item.name}
                                                            </Link>

                                                            <button
                                                                type="button"
                                                                aria-label={`Remove ${item.name}`}
                                                                onClick={() =>
                                                                    removeItem(
                                                                        item.productId,
                                                                        item.variantId
                                                                    )
                                                                }
                                                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--kong-muted)] transition-all duration-200 hover:border-[var(--kong-error)]/30 hover:bg-[var(--kong-error)]/[0.05] hover:text-[var(--kong-error)]"
                                                            >
                                                                <Trash2
                                                                    size={15}
                                                                    strokeWidth={
                                                                        1.7
                                                                    }
                                                                />
                                                            </button>
                                                        </div>

                                                        <Link
                                                            href={`/shop/${item.slug}`}
                                                            className="hidden font-display text-xl font-semibold leading-tight text-[var(--kong-plum)] transition-colors hover:text-[var(--kong-copper-dark)] lg:block"
                                                        >
                                                            {item.name}
                                                        </Link>

                                                        {item.variantLabel && (
                                                            <p className="mt-2 font-mono text-[10px] tracking-[0.12em] text-[var(--kong-muted)]">
                                                                {item.variantLabel}
                                                            </p>
                                                        )}

                                                        <p className="mt-2 font-display text-sm font-semibold text-[var(--kong-ink-soft)]">
                                                            ₹
                                                            {item.price.toLocaleString(
                                                                "en-IN"
                                                            )}
                                                            <span className="ml-1 font-body text-xs font-normal text-[var(--kong-muted)]">
                                                                each
                                                            </span>
                                                        </p>

                                                        <div className="mt-4 flex items-center justify-between gap-4 lg:hidden">
                                                            <QuantityControl
                                                                quantity={
                                                                    item.quantity
                                                                }
                                                                onDecrease={() =>
                                                                    updateQuantity(
                                                                        item.productId,
                                                                        item.variantId,
                                                                        item.quantity -
                                                                        1
                                                                    )
                                                                }
                                                                onIncrease={() =>
                                                                    updateQuantity(
                                                                        item.productId,
                                                                        item.variantId,
                                                                        item.quantity +
                                                                        1
                                                                    )
                                                                }
                                                            />

                                                            <p className="font-display text-lg font-semibold text-[var(--kong-plum)]">
                                                                ₹
                                                                {itemTotal.toLocaleString(
                                                                    "en-IN"
                                                                )}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* DESKTOP QUANTITY */}
                                                <div className="hidden justify-center lg:flex">
                                                    <QuantityControl
                                                        quantity={
                                                            item.quantity
                                                        }
                                                        onDecrease={() =>
                                                            updateQuantity(
                                                                item.productId,
                                                                item.variantId,
                                                                item.quantity -
                                                                1
                                                            )
                                                        }
                                                        onIncrease={() =>
                                                            updateQuantity(
                                                                item.productId,
                                                                item.variantId,
                                                                item.quantity +
                                                                1
                                                            )
                                                        }
                                                    />
                                                </div>

                                                {/* DESKTOP TOTAL */}
                                                <div className="hidden items-end justify-between gap-3 lg:flex">
                                                    <p className="font-display text-xl font-semibold text-[var(--kong-plum)]">
                                                        ₹
                                                        {itemTotal.toLocaleString(
                                                            "en-IN"
                                                        )}
                                                    </p>

                                                    <button
                                                        type="button"
                                                        aria-label={`Remove ${item.name}`}
                                                        onClick={() =>
                                                            removeItem(
                                                                item.productId,
                                                                item.variantId
                                                            )
                                                        }
                                                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--kong-muted)] transition-all duration-200 hover:border-[var(--kong-error)]/30 hover:bg-[var(--kong-error)]/[0.05] hover:text-[var(--kong-error)]"
                                                    >
                                                        <Trash2
                                                            size={15}
                                                            strokeWidth={1.7}
                                                        />
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.article>
                                    );
                                })}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* =================================================
                        ORDER SUMMARY
                    ================================================== */}
                    <aside className="xl:sticky xl:top-24">
                        <div className="overflow-hidden rounded-[26px] border border-[var(--border-subtle)] bg-white shadow-[0_20px_60px_rgba(41,37,38,0.08)]">
                            <div className="border-b border-[var(--border-subtle)] bg-[var(--kong-plum)] px-6 py-6 text-[var(--kong-porcelain)]">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="kong-eyebrow text-[var(--kong-copper-light)]">
                                            KONG / CHECKOUT
                                        </p>

                                        <h2 className="mt-2 font-display text-2xl font-semibold">
                                            Order Summary
                                        </h2>
                                    </div>

                                    <Sparkles
                                        size={20}
                                        strokeWidth={1.5}
                                        className="text-[var(--kong-copper-light)]"
                                    />
                                </div>
                            </div>

                            <div className="p-6">
                                {/* SHIPPING PROGRESS */}
                                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--kong-stone-light)] p-4">
                                    <div className="flex items-start gap-3">
                                        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--kong-plum)] text-white">
                                            <Check size={13} />
                                        </div>

                                        <div>
                                            {remainingForFreeShipping > 0 ? (
                                                <p className="text-sm font-semibold text-[var(--kong-ink)]">
                                                    Add ₹
                                                    {remainingForFreeShipping.toLocaleString(
                                                        "en-IN"
                                                    )}{" "}
                                                    more to reach ₹2,000.
                                                </p>
                                            ) : (
                                                <p className="text-sm font-semibold text-[var(--kong-ink)]">
                                                    Your order has reached
                                                    ₹2,000.
                                                </p>
                                            )}

                                            <p className="mt-1 text-xs leading-5 text-[var(--kong-muted)]">
                                                Shipping eligibility is
                                                calculated from your current
                                                cart subtotal.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[var(--kong-stone-dark)]/40">
                                        <motion.div
                                            initial={{
                                                width: reduceMotion
                                                    ? `${shippingProgress}%`
                                                    : "0%",
                                            }}
                                            animate={{
                                                width: `${shippingProgress}%`,
                                            }}
                                            transition={{
                                                duration: reduceMotion
                                                    ? 0.2
                                                    : 0.7,
                                                ease: "easeOut",
                                            }}
                                            className="h-full rounded-full bg-[var(--kong-copper)]"
                                        />
                                    </div>
                                </div>

                                {/* TOTALS */}
                                <div className="mt-7 space-y-4">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-[var(--kong-muted)]">
                                            Subtotal
                                        </span>

                                        <span className="font-display font-semibold text-[var(--kong-ink)]">
                                            ₹
                                            {subtotal.toLocaleString("en-IN")}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-[var(--kong-muted)]">
                                            Shipping
                                        </span>

                                        <span className="font-mono text-[10px] tracking-[0.08em] text-[var(--kong-muted)]">
                                            CALCULATED AT CHECKOUT
                                        </span>
                                    </div>

                                    <div className="border-t border-[var(--border-subtle)] pt-5">
                                        <div className="flex items-end justify-between gap-4">
                                            <div>
                                                <p className="kong-eyebrow text-[var(--kong-muted)]">
                                                    TOTAL
                                                </p>

                                                <p className="mt-1 font-display text-3xl font-semibold tracking-tight text-[var(--kong-plum)]">
                                                    ₹
                                                    {subtotal.toLocaleString(
                                                        "en-IN"
                                                    )}
                                                </p>
                                            </div>

                                            <span className="pb-1 font-mono text-[9px] tracking-[0.15em] text-[var(--kong-muted)]">
                                                INR
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* CHECKOUT CTA */}
                                <Link
                                    href="/checkout"
                                    className="group mt-7 flex min-h-14 w-full items-center justify-between rounded-full bg-[var(--kong-plum)] px-5 pl-6 font-display text-sm font-semibold !text-white shadow-[0_18px_45px_rgba(53,30,41,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--kong-plum-soft)]"
                                >
                                    <span className="!text-white">
                                        PROCEED TO CHECKOUT
                                    </span>

                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:bg-white/15">
                                        <ArrowRight size={16} />
                                    </span>
                                </Link>

                                {/* TRUST */}
                                <div className="mt-6 grid grid-cols-2 gap-3">
                                    <TrustItem
                                        icon={<ShieldCheck size={15} />}
                                        label="SECURE"
                                        text="CHECKOUT"
                                    />

                                    <TrustItem
                                        icon={<Sparkles size={15} />}
                                        label="KONG"
                                        text="NUTRITION"
                                    />
                                </div>
                            </div>
                        </div>

                        <p className="mt-4 text-center font-mono text-[9px] tracking-[0.12em] text-[var(--kong-muted)]">
                            PRICES SHOWN IN INDIAN RUPEES · FINAL SHIPPING
                            CALCULATED AT CHECKOUT
                        </p>
                    </aside>
                </div>
            </section>
        </main>
    );
}

function QuantityControl({
    quantity,
    onDecrease,
    onIncrease,
}: {
    quantity: number;
    onDecrease: () => void;
    onIncrease: () => void;
}) {
    return (
        <div className="inline-flex h-10 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--kong-stone-light)] p-1">
            <button
                type="button"
                aria-label="Decrease quantity"
                onClick={onDecrease}
                disabled={quantity <= 1}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--kong-ink-soft)] transition-colors hover:bg-white hover:text-[var(--kong-plum)] disabled:cursor-not-allowed disabled:opacity-30"
            >
                <Minus size={14} />
            </button>

            <span className="w-9 text-center font-display text-sm font-semibold text-[var(--kong-plum)]">
                {quantity}
            </span>

            <button
                type="button"
                aria-label="Increase quantity"
                onClick={onIncrease}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--kong-ink-soft)] transition-colors hover:bg-white hover:text-[var(--kong-plum)]"
            >
                <Plus size={14} />
            </button>
        </div>
    );
}

function TrustItem({
    icon,
    label,
    text,
}: {
    icon: React.ReactNode;
    label: string;
    text: string;
}) {
    return (
        <div className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--kong-stone-light)] px-3 py-3">
            <span className="text-[var(--kong-copper-dark)]">{icon}</span>

            <div>
                <p className="font-mono text-[8px] tracking-[0.14em] text-[var(--kong-plum)]">
                    {label}
                </p>

                <p className="font-mono text-[7px] tracking-[0.1em] text-[var(--kong-muted)]">
                    {text}
                </p>
            </div>
        </div>
    );
}