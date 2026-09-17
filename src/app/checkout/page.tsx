"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, CreditCard, Truck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart";

type PaymentMethod = "cod" | "online";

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

    const shippingFee = subtotal >= 999 ? 0 : 99;
    const total = subtotal + shippingFee;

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
            <main className="min-h-screen bg-black px-6 py-20 text-white">
                <div className="mx-auto max-w-2xl text-center">
                    <h1 className="text-4xl font-black uppercase">
                        Your cart is empty
                    </h1>

                    <p className="mt-4 text-zinc-400">
                        Add products before proceeding to checkout.
                    </p>

                    <Link href="/shop" className="mt-8 inline-flex">
                        <Button>Continue Shopping</Button>
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-black px-6 py-12 text-white md:px-10 md:py-16">
            <div className="mx-auto max-w-7xl">
                <Link
                    href="/cart"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 hover:text-white"
                >
                    <ArrowLeft size={16} />
                    Back to Cart
                </Link>

                <h1 className="mt-8 text-4xl font-black uppercase leading-tight sm:text-5xl">
                    Checkout
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="mt-10 grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10"
                >
                    {errorMessage && (
                        <div
                            role="alert"
                            className="border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm font-semibold text-red-300 lg:col-span-2"
                        >
                            {errorMessage}
                        </div>
                    )}

                    <div className="space-y-8">
                        <section className="border border-white/10 bg-zinc-950 p-6 md:p-8">
                            <h2 className="text-2xl font-black uppercase">
                                Contact Details
                            </h2>

                            <div className="mt-6 grid gap-5 md:grid-cols-2">
                                <input
                                    required
                                    value={form.fullName}
                                    onChange={(event) =>
                                        updateField("fullName", event.target.value)
                                    }
                                    placeholder="Full name"
                                    className="border border-white/10 bg-black px-4 py-3 outline-none focus:border-red-500"
                                />

                                <input
                                    required
                                    type="tel"
                                    value={form.phone}
                                    onChange={(event) =>
                                        updateField("phone", event.target.value)
                                    }
                                    placeholder="Phone number"
                                    className="border border-white/10 bg-black px-4 py-3 outline-none focus:border-red-500"
                                />

                                <input
                                    required
                                    type="email"
                                    value={form.email}
                                    onChange={(event) =>
                                        updateField("email", event.target.value)
                                    }
                                    placeholder="Email address"
                                    className="border border-white/10 bg-black px-4 py-3 outline-none focus:border-red-500 md:col-span-2"
                                />
                            </div>
                        </section>

                        <section className="border border-white/10 bg-zinc-950 p-6 md:p-8">
                            <h2 className="text-2xl font-black uppercase">
                                Delivery Address
                            </h2>

                            <div className="mt-6 grid gap-5 md:grid-cols-2">
                                <input
                                    required
                                    value={form.line1}
                                    onChange={(event) =>
                                        updateField("line1", event.target.value)
                                    }
                                    placeholder="Address line 1"
                                    className="border border-white/10 bg-black px-4 py-3 outline-none focus:border-red-500 md:col-span-2"
                                />

                                <input
                                    value={form.line2}
                                    onChange={(event) =>
                                        updateField("line2", event.target.value)
                                    }
                                    placeholder="Address line 2 (optional)"
                                    className="border border-white/10 bg-black px-4 py-3 outline-none focus:border-red-500 md:col-span-2"
                                />

                                <input
                                    required
                                    value={form.city}
                                    onChange={(event) =>
                                        updateField("city", event.target.value)
                                    }
                                    placeholder="City"
                                    className="border border-white/10 bg-black px-4 py-3 outline-none focus:border-red-500"
                                />

                                <input
                                    required
                                    value={form.state}
                                    onChange={(event) =>
                                        updateField("state", event.target.value)
                                    }
                                    placeholder="State"
                                    className="border border-white/10 bg-black px-4 py-3 outline-none focus:border-red-500"
                                />

                                <input
                                    required
                                    inputMode="numeric"
                                    pattern="[0-9]{6}"
                                    maxLength={6}
                                    value={form.pincode}
                                    onChange={(event) =>
                                        updateField("pincode", event.target.value)
                                    }
                                    placeholder="PIN code"
                                    className="border border-white/10 bg-black px-4 py-3 outline-none focus:border-red-500"
                                />
                            </div>
                        </section>

                        <section className="border border-white/10 bg-zinc-950 p-6 md:p-8">
                            <h2 className="text-2xl font-black uppercase">
                                Payment Method
                            </h2>

                            <div className="mt-6 space-y-3">
                                <label
                                    className={`flex cursor-pointer items-center gap-4 border p-5 transition ${paymentMethod === "cod"
                                        ? "border-red-500 bg-red-500/5"
                                        : "border-white/10"
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="cod"
                                        checked={paymentMethod === "cod"}
                                        onChange={() => setPaymentMethod("cod")}
                                    />

                                    <Truck size={20} />

                                    <div>
                                        <p className="font-bold">
                                            Cash on Delivery
                                        </p>
                                        <p className="text-sm text-zinc-500">
                                            Pay when your order arrives.
                                        </p>
                                    </div>
                                </label>

                                <label
                                    className={`flex cursor-pointer items-center gap-4 border p-5 transition ${paymentMethod === "online"
                                        ? "border-red-500 bg-red-500/5"
                                        : "border-white/10"
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="online"
                                        checked={paymentMethod === "online"}
                                        onChange={() => setPaymentMethod("online")}
                                    />

                                    <CreditCard size={20} />

                                    <div>
                                        <p className="font-bold">
                                            Online Payment
                                        </p>
                                        <p className="text-sm text-zinc-500">
                                            Pay securely with Razorpay.
                                        </p>
                                    </div>
                                </label>
                            </div>
                        </section>
                    </div>

                    <aside className="h-fit border border-white/10 bg-zinc-950 p-6 md:p-8 lg:sticky lg:top-24">
                        <h2 className="text-2xl font-black uppercase">
                            Order Summary
                        </h2>

                        <div className="mt-6 space-y-4">
                            {items.map((item) => (
                                <div
                                    key={item.productId}
                                    className="flex justify-between gap-4 text-sm"
                                >
                                    <span className="text-zinc-400">
                                        {item.name} × {item.quantity}
                                    </span>

                                    <span className="font-semibold">
                                        ₹
                                        {(item.price * item.quantity).toLocaleString(
                                            "en-IN"
                                        )}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
                            <div className="flex justify-between">
                                <span className="text-zinc-400">Subtotal</span>
                                <span>
                                    ₹{subtotal.toLocaleString("en-IN")}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-zinc-400">Shipping</span>
                                <span>
                                    {shippingFee === 0
                                        ? "FREE"
                                        : `₹${shippingFee}`}
                                </span>
                            </div>

                            <div className="flex justify-between border-t border-white/10 pt-4 text-xl">
                                <span className="font-black">Total</span>
                                <span className="font-black text-red-500">
                                    ₹{total.toLocaleString("en-IN")}
                                </span>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="mt-8 w-full"
                        >
                            {isSubmitting
                                ? "Processing..."
                                : paymentMethod === "cod"
                                    ? "Place COD Order"
                                    : "Continue to Payment"}
                        </Button>
                    </aside>
                </form>
            </div>
        </main>
    );
}