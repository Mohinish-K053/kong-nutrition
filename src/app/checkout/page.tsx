"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    Check,
    ChevronRight,
    CreditCard,
    LockKeyhole,
    MapPin,
    ShieldCheck,
    Truck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart";

type PaymentMethod = "cod" | "online";

const FREE_SHIPPING_THRESHOLD = 999;

export default function CheckoutPage() {
    const router = useRouter();

    const items = useCartStore((state) => state.items);
    const clearCart = useCartStore((state) => state.clearCart);

    const [paymentMethod, setPaymentMethod] =
        useState<PaymentMethod>("cod");

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const [form, setForm] = useState({
        fullName: "",
        phone: "",
        email: "",
        line1: "",
        line2: "",
        city: "",
        state: "",
        pincode: "",
    });

    const subtotal = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const shippingFee =
        subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 99;

    const total = subtotal + shippingFee;

    const remainingForFreeShipping = Math.max(
        FREE_SHIPPING_THRESHOLD - subtotal,
        0
    );

    const shippingProgress = Math.min(
        (subtotal / FREE_SHIPPING_THRESHOLD) * 100,
        100
    );

    function updateField(
        field: keyof typeof form,
        value: string
    ) {
        setForm((current) => ({
            ...current,
            [field]: value,
        }));
    }

    async function handleSubmit(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        setErrorMessage("");

        if (items.length === 0) {
            router.push("/cart");
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch("/api/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    customer: form,
                    paymentMethod,
                    items,
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.error ?? "Unable to create order"
                );
            }

            if (paymentMethod === "online") {
                const paymentParams = new URLSearchParams({
                    order: result.orderId,
                    name: form.fullName,
                    email: form.email,
                    phone: form.phone,
                });

                router.push(
                    `/checkout/payment?${paymentParams.toString()}`
                );

                return;
            }

            clearCart();

            router.push(
                `/checkout/success?order=${result.orderNumber}`
            );
        } catch (error) {
            console.error("Checkout error:", error);

            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    if (items.length === 0) {
        return (
            <main className="min-h-screen bg-[var(--kong-porcelain)] px-5 py-20 text-[var(--kong-ink)] md:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white shadow-[var(--shadow-soft)]">
                        <Truck
                            size={26}
                            strokeWidth={1.6}
                            className="text-[var(--kong-plum)]"
                        />
                    </div>

                    <p className="mt-8 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.28em] text-[var(--kong-copper)]">
                        Kong Checkout
                    </p>

                    <h1 className="mt-4 font-[var(--font-display)] text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                        Your cart is empty.
                    </h1>

                    <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[var(--kong-muted)]">
                        Add your Kong essentials to continue to checkout.
                    </p>

                    <Link
                        href="/shop"
                        className="mt-9 inline-flex"
                    >
                        <Button
                            className="!h-12 !rounded-full !bg-[var(--kong-plum)] !px-7 !text-sm !font-semibold !text-white hover:!bg-[var(--kong-plum-soft)]"
                        >
                            Continue Shopping
                            <ChevronRight size={17} />
                        </Button>
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[var(--kong-porcelain)] text-[var(--kong-ink)]">
            <div className="border-b border-[var(--border-subtle)] bg-white/70 backdrop-blur-xl">
                <div className="mx-auto max-w-7xl px-5 py-5 md:px-8">
                    <div className="flex items-center justify-between gap-5">
                        <Link
                            href="/cart"
                            className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--kong-ink-soft)] transition-colors hover:text-[var(--kong-plum)]"
                        >
                            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white transition-transform group-hover:-translate-x-0.5">
                                <ArrowLeft size={15} />
                            </span>

                            <span className="hidden sm:inline">
                                Back to Cart
                            </span>
                        </Link>

                        <div className="flex items-center gap-2 font-[var(--font-display)] text-sm font-semibold tracking-[-0.01em]">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--kong-plum)] text-white">
                                K
                            </span>

                            <span className="hidden xs:inline">
                                KONG NUTRITION
                            </span>
                        </div>

                        <div className="flex items-center gap-2 text-[var(--kong-muted)]">
                            <LockKeyhole size={14} />
                            <span className="hidden text-xs font-semibold sm:inline">
                                Secure Checkout
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">
                <div className="max-w-3xl">
                    <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.3em] text-[var(--kong-copper)]">
                        Complete your order
                    </p>

                    <h1 className="mt-3 font-[var(--font-display)] text-4xl font-semibold tracking-[-0.05em] sm:text-5xl md:text-6xl">
                        Checkout
                    </h1>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--kong-muted)]">
                        Your Kong essentials are almost on their way.
                        Complete your details below to place the order.
                    </p>
                </div>

                <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-1">
                    <CheckoutStep
                        number="01"
                        label="Details"
                        active
                    />

                    <div className="h-px w-8 shrink-0 bg-[var(--kong-stone-dark)]" />

                    <CheckoutStep
                        number="02"
                        label="Payment"
                    />

                    <div className="h-px w-8 shrink-0 bg-[var(--kong-stone-dark)]" />

                    <CheckoutStep
                        number="03"
                        label="Confirmation"
                    />
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="mt-10 grid min-w-0 gap-7 lg:grid-cols-[minmax(0,1fr)_390px] lg:gap-10"
                >
                    {errorMessage && (
                        <div
                            role="alert"
                            className="flex items-start gap-3 rounded-2xl border border-[var(--kong-error)]/25 bg-[var(--kong-error)]/5 px-5 py-4 text-sm font-semibold text-[var(--kong-error)] lg:col-span-2"
                        >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--kong-error)] text-[10px] text-white">
                                !
                            </span>

                            <span>{errorMessage}</span>
                        </div>
                    )}

                    <div className="space-y-6">
                        <section className="rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-white p-5 shadow-[var(--shadow-soft)] md:p-7">
                            <SectionHeading
                                eyebrow="01"
                                icon={<MapPin size={17} />}
                                title="Contact Details"
                                description="Where should we send your order updates?"
                            />

                            <div className="mt-7 grid gap-4 md:grid-cols-2">
                                <Field
                                    label="Full name"
                                    required
                                    value={form.fullName}
                                    onChange={(value) =>
                                        updateField("fullName", value)
                                    }
                                    placeholder="Your full name"
                                />

                                <Field
                                    label="Phone number"
                                    required
                                    type="tel"
                                    value={form.phone}
                                    onChange={(value) =>
                                        updateField("phone", value)
                                    }
                                    placeholder="+91 XXXXX XXXXX"
                                />

                                <Field
                                    label="Email address"
                                    required
                                    type="email"
                                    value={form.email}
                                    onChange={(value) =>
                                        updateField("email", value)
                                    }
                                    placeholder="you@example.com"
                                    className="md:col-span-2"
                                />
                            </div>
                        </section>

                        <section className="rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-white p-5 shadow-[var(--shadow-soft)] md:p-7">
                            <SectionHeading
                                eyebrow="02"
                                icon={<MapPin size={17} />}
                                title="Delivery Address"
                                description="Tell us where your Kong order should arrive."
                            />

                            <div className="mt-7 grid gap-4 md:grid-cols-2">
                                <Field
                                    label="Address line 1"
                                    required
                                    value={form.line1}
                                    onChange={(value) =>
                                        updateField("line1", value)
                                    }
                                    placeholder="House / flat / street"
                                    className="md:col-span-2"
                                />

                                <Field
                                    label="Address line 2"
                                    value={form.line2}
                                    onChange={(value) =>
                                        updateField("line2", value)
                                    }
                                    placeholder="Area / landmark (optional)"
                                    className="md:col-span-2"
                                />

                                <Field
                                    label="City"
                                    required
                                    value={form.city}
                                    onChange={(value) =>
                                        updateField("city", value)
                                    }
                                    placeholder="City"
                                />

                                <Field
                                    label="State"
                                    required
                                    value={form.state}
                                    onChange={(value) =>
                                        updateField("state", value)
                                    }
                                    placeholder="State"
                                />

                                <Field
                                    label="PIN code"
                                    required
                                    inputMode="numeric"
                                    pattern="[0-9]{6}"
                                    maxLength={6}
                                    value={form.pincode}
                                    onChange={(value) =>
                                        updateField("pincode", value)
                                    }
                                    placeholder="6-digit PIN"
                                />
                            </div>
                        </section>

                        <section className="rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-white p-5 shadow-[var(--shadow-soft)] md:p-7">
                            <SectionHeading
                                eyebrow="03"
                                icon={<CreditCard size={17} />}
                                title="Payment Method"
                                description="Choose how you'd like to pay."
                            />

                            <div className="mt-7 grid gap-3">
                                <PaymentOption
                                    active={paymentMethod === "cod"}
                                    onClick={() =>
                                        setPaymentMethod("cod")
                                    }
                                    icon={<Truck size={19} />}
                                    title="Cash on Delivery"
                                    description="Pay when your order arrives."
                                    badge="Available"
                                />

                                <PaymentOption
                                    active={paymentMethod === "online"}
                                    onClick={() =>
                                        setPaymentMethod("online")
                                    }
                                    icon={<CreditCard size={19} />}
                                    title="Online Payment"
                                    description="Pay securely with Razorpay."
                                    badge="Secure"
                                />
                            </div>

                            <div className="mt-5 flex items-center gap-2 rounded-xl bg-[var(--kong-stone-light)] px-4 py-3 text-xs text-[var(--kong-muted)]">
                                <ShieldCheck
                                    size={15}
                                    className="shrink-0 text-[var(--kong-success)]"
                                />
                                <span>
                                    Your payment details are handled securely.
                                </span>
                            </div>
                        </section>
                    </div>

                    <aside className="h-fit lg:sticky lg:top-24">
                        <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-white shadow-[var(--shadow-medium)]">
                            <div className="border-b border-[var(--border-subtle)] bg-[var(--kong-plum)] px-5 py-5 text-white md:px-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.25em] text-[var(--kong-copper-light)]">
                                            Your order
                                        </p>

                                        <h2 className="mt-1 font-[var(--font-display)] text-xl font-semibold">
                                            Order Summary
                                        </h2>
                                    </div>

                                    <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                                        {items.length}{" "}
                                        {items.length === 1
                                            ? "item"
                                            : "items"}
                                    </span>
                                </div>
                            </div>

                            <div className="p-5 md:p-6">
                                <div className="space-y-4">
                                    {items.map((item) => (
                                        <div
                                            key={`${item.productId}-${item.variantId ?? "default"}`}
                                            className="flex gap-3"
                                        >
                                            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--kong-stone-light)]">
                                                {item.image ? (
                                                    <Image
                                                        src={item.image}
                                                        alt={item.name}
                                                        fill
                                                        sizes="64px"
                                                        className="object-contain p-1.5"
                                                    />
                                                ) : (
                                                    <div className="flex h-full items-center justify-center font-[var(--font-display)] text-sm font-semibold text-[var(--kong-plum)]">
                                                        K
                                                    </div>
                                                )}
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-start justify-between gap-3">
                                                    <div className="min-w-0">
                                                        <p className="line-clamp-2 text-sm font-semibold leading-5 text-[var(--kong-ink)]">
                                                            {item.name}
                                                        </p>

                                                        {item.variantLabel && (
                                                            <p className="mt-1 text-xs text-[var(--kong-muted)]">
                                                                {item.variantLabel}
                                                            </p>
                                                        )}

                                                        <p className="mt-1 text-xs text-[var(--kong-muted)]">
                                                            Qty {item.quantity}
                                                        </p>
                                                    </div>

                                                    <p className="shrink-0 text-sm font-semibold">
                                                        ₹
                                                        {(
                                                            item.price *
                                                            item.quantity
                                                        ).toLocaleString(
                                                            "en-IN"
                                                        )}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="my-6 h-px bg-[var(--border-subtle)]" />

                                {shippingFee > 0 ? (
                                    <div className="mb-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--kong-stone-light)] p-4">
                                        <div className="flex items-center justify-between gap-3 text-xs">
                                            <span className="font-semibold text-[var(--kong-ink-soft)]">
                                                Add ₹
                                                {remainingForFreeShipping.toLocaleString(
                                                    "en-IN"
                                                )}{" "}
                                                more
                                            </span>

                                            <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-[var(--kong-copper)]">
                                                Free shipping
                                            </span>
                                        </div>

                                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white">
                                            <div
                                                className="h-full rounded-full bg-[var(--kong-copper)] transition-all"
                                                style={{
                                                    width: `${shippingProgress}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="mb-5 flex items-center gap-2 rounded-xl bg-[var(--kong-stone-light)] px-4 py-3 text-xs font-semibold text-[var(--kong-success)]">
                                        <Check size={15} />
                                        Free shipping unlocked.
                                    </div>
                                )}

                                <div className="space-y-3 text-sm">
                                    <SummaryRow
                                        label="Subtotal"
                                        value={`₹${subtotal.toLocaleString(
                                            "en-IN"
                                        )}`}
                                    />

                                    <SummaryRow
                                        label="Shipping"
                                        value={
                                            shippingFee === 0
                                                ? "FREE"
                                                : `₹${shippingFee}`
                                        }
                                    />
                                </div>

                                <div className="my-5 h-px bg-[var(--border-subtle)]" />

                                <div className="flex items-end justify-between gap-4">
                                    <div>
                                        <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.2em] text-[var(--kong-muted)]">
                                            Total
                                        </p>

                                        <p className="mt-1 text-xs text-[var(--kong-muted)]">
                                            Inclusive of applicable charges
                                        </p>
                                    </div>

                                    <p className="font-[var(--font-display)] text-2xl font-semibold tracking-[-0.03em] text-[var(--kong-plum)]">
                                        ₹{total.toLocaleString("en-IN")}
                                    </p>
                                </div>

                                <Button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="mt-6 !h-13 w-full !rounded-full !bg-[var(--kong-plum)] !text-white shadow-[0_12px_30px_rgba(53,30,41,0.18)] transition-all hover:!bg-[var(--kong-plum-soft)] hover:shadow-[0_16px_38px_rgba(53,30,41,0.22)] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    <span className="!text-white">
                                        {isSubmitting
                                            ? "PROCESSING..."
                                            : paymentMethod === "cod"
                                                ? "PLACE COD ORDER"
                                                : "CONTINUE TO PAYMENT"}
                                    </span>

                                    {!isSubmitting && (
                                        <ChevronRight
                                            size={17}
                                            className="!text-white"
                                        />
                                    )}
                                </Button>

                                <div className="mt-5 grid grid-cols-2 gap-2">
                                    <TrustPill
                                        icon={<LockKeyhole size={13} />}
                                        label="Secure checkout"
                                    />

                                    <TrustPill
                                        icon={<ShieldCheck size={13} />}
                                        label="Protected payment"
                                    />
                                </div>
                            </div>
                        </div>
                    </aside>
                </form>
            </div>
        </main>
    );
}

function CheckoutStep({
    number,
    label,
    active = false,
}: {
    number: string;
    label: string;
    active?: boolean;
}) {
    return (
        <div
            className={`flex shrink-0 items-center gap-2 text-xs font-semibold ${
                active
                    ? "text-[var(--kong-plum)]"
                    : "text-[var(--kong-muted)]"
            }`}
        >
            <span
                className={`flex h-7 w-7 items-center justify-center rounded-full font-[var(--font-mono)] text-[9px] ${
                    active
                        ? "bg-[var(--kong-plum)] text-white"
                        : "border border-[var(--border-subtle)] bg-white"
                }`}
            >
                {number}
            </span>

            {label}
        </div>
    );
}

function SectionHeading({
    eyebrow,
    icon,
    title,
    description,
}: {
    eyebrow: string;
    icon: React.ReactNode;
    title: string;
    description: string;
}) {
    return (
        <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--kong-stone-light)] text-[var(--kong-plum)]">
                {icon}
            </div>

            <div>
                <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.22em] text-[var(--kong-copper)]">
                    {eyebrow}
                </p>

                <h2 className="mt-1 font-[var(--font-display)] text-xl font-semibold tracking-[-0.03em]">
                    {title}
                </h2>

                <p className="mt-1 text-xs leading-5 text-[var(--kong-muted)]">
                    {description}
                </p>
            </div>
        </div>
    );
}

function Field({
    label,
    required = false,
    value,
    onChange,
    placeholder,
    type = "text",
    inputMode,
    pattern,
    maxLength,
    className = "",
}: {
    label: string;
    required?: boolean;
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    type?: string;
    inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
    pattern?: string;
    maxLength?: number;
    className?: string;
}) {
    return (
        <label className={`block ${className}`}>
            <span className="mb-2 block text-xs font-semibold text-[var(--kong-ink-soft)]">
                {label}
                {required && (
                    <span className="ml-1 text-[var(--kong-copper)]">
                        *
                    </span>
                )}
            </span>

            <input
                required={required}
                type={type}
                inputMode={inputMode}
                pattern={pattern}
                maxLength={maxLength}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                className="h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] px-4 text-sm text-[var(--kong-ink)] outline-none transition-all placeholder:text-[var(--kong-muted)]/70 focus:border-[var(--kong-copper)] focus:bg-white focus:ring-4 focus:ring-[var(--kong-copper)]/8"
            />
        </label>
    );
}

function PaymentOption({
    active,
    onClick,
    icon,
    title,
    description,
    badge,
}: {
    active: boolean;
    onClick: () => void;
    icon: React.ReactNode;
    title: string;
    description: string;
    badge: string;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                active
                    ? "border-[var(--kong-plum)] bg-[var(--kong-plum)]/[0.035] shadow-[0_8px_24px_rgba(53,30,41,0.06)]"
                    : "border-[var(--border-subtle)] bg-[var(--kong-porcelain)] hover:border-[var(--kong-stone-dark)] hover:bg-white"
            }`}
        >
            <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                    active
                        ? "bg-[var(--kong-plum)] text-white"
                        : "bg-white text-[var(--kong-plum)]"
                }`}
            >
                {icon}
            </span>

            <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold">
                        {title}
                    </span>

                    <span
                        className={`rounded-full px-2 py-0.5 font-[var(--font-mono)] text-[8px] uppercase tracking-[0.12em] ${
                            active
                                ? "bg-[var(--kong-copper)]/10 text-[var(--kong-copper-dark)]"
                                : "bg-[var(--kong-stone)] text-[var(--kong-muted)]"
                        }`}
                    >
                        {badge}
                    </span>
                </span>

                <span className="mt-1 block text-xs leading-5 text-[var(--kong-muted)]">
                    {description}
                </span>
            </span>

            <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    active
                        ? "border-[var(--kong-plum)] bg-[var(--kong-plum)]"
                        : "border-[var(--kong-stone-dark)] bg-white"
                }`}
            >
                {active && (
                    <Check
                        size={12}
                        className="text-white"
                        strokeWidth={3}
                    />
                )}
            </span>
        </button>
    );
}

function SummaryRow({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <div className="flex items-center justify-between gap-4">
            <span className="text-[var(--kong-muted)]">
                {label}
            </span>

            <span className="font-semibold text-[var(--kong-ink)]">
                {value}
            </span>
        </div>
    );
}

function TrustPill({
    icon,
    label,
}: {
    icon: React.ReactNode;
    label: string;
}) {
    return (
        <div className="flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] px-2 py-2 text-[10px] font-semibold text-[var(--kong-muted)]">
            {icon}
            <span>{label}</span>
        </div>
    );
}