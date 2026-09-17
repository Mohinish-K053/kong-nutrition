"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart";

export default function CartPage() {
    const items = useCartStore((state) => state.items);
    const updateQuantity = useCartStore((state) => state.updateQuantity);
    const removeItem = useCartStore((state) => state.removeItem);

    const subtotal = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    if (items.length === 0) {
        return (
            <main className="min-h-screen bg-black px-6 py-20 text-white md:px-10">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-sm font-bold tracking-[0.3em] text-red-500">
                        YOUR CART
                    </p>

                    <h1 className="mt-4 text-4xl font-black uppercase leading-tight sm:text-5xl">
                        Your cart is empty
                    </h1>

                    <p className="mt-5 text-zinc-400">
                        Add some performance nutrition to get started.
                    </p>

                    <Link href="/shop" className="mt-8 inline-flex">
                        <Button type="button">Continue Shopping</Button>
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-black px-6 py-12 text-white md:px-10 md:py-20">
            <div className="mx-auto max-w-6xl">
                <p className="text-sm font-bold tracking-[0.3em] text-red-500">
                    YOUR CART
                </p>

                <h1 className="mt-4 text-5xl font-black uppercase">
                    Shopping Cart
                </h1>

                <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_360px]">
                    <div className="space-y-4">
                        {items.map((item) => (
                            <div
                                key={`${item.productId}-${item.variantId ?? "default"}`}
                                className="flex gap-5 border border-white/10 bg-zinc-950 p-5"
                            >
                                <div className="flex h-28 w-28 shrink-0 items-center justify-center bg-zinc-900">
                                    <span className="font-black text-white/10">KONG</span>
                                </div>

                                <div className="min-w-0 flex-1 justify-between gap-4">
                                    <div className="flex justify-between gap-4">
                                        <div>
                                            <Link
                                                href={`/shop/${item.slug}`}
                                                className="font-black uppercase hover:text-red-500"
                                            >
                                                {item.name}
                                            </Link>

                                            {item.variantLabel && (
                                                <p className="mt-2 text-sm font-semibold text-zinc-400">
                                                    {item.variantLabel}
                                                </p>
                                            )}

                                            <p className="mt-2 text-sm text-zinc-500">
                                                ₹{item.price.toLocaleString("en-IN")} each
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            aria-label={`Remove ${item.name}`}
                                            onClick={() => removeItem(item.productId, item.variantId)}
                                            className="text-zinc-500 transition hover:text-red-500"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <button
                                            type="button"
                                            aria-label="Decrease quantity"
                                            onClick={() =>
                                                updateQuantity(
                                                    item.productId,
                                                    item.variantId,
                                                    item.quantity - 1
                                                )
                                            }
                                            className="border border-white/10 p-2 hover:border-red-500"
                                        >
                                            <Minus size={16} />
                                        </button>

                                        <span className="w-8 text-center font-bold">
                                            {item.quantity}
                                        </span>

                                        <button
                                            type="button"
                                            aria-label="Increase quantity"
                                            onClick={() =>
                                                updateQuantity(
                                                    item.productId,
                                                    item.variantId,
                                                    item.quantity + 1
                                                )
                                            }
                                            className="border border-white/10 p-2 hover:border-red-500"
                                        >
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <aside className="h-fit border border-white/10 bg-zinc-950 p-6">
                        <h2 className="text-2xl font-black uppercase">
                            Order Summary
                        </h2>

                        <div className="mt-8 flex justify-between border-b border-white/10 pb-5">
                            <span className="text-zinc-400">Subtotal</span>
                            <span className="font-bold">
                                ₹{subtotal.toLocaleString("en-IN")}
                            </span>
                        </div>

                        <div className="mt-5 flex justify-between text-xl">
                            <span className="font-black">Total</span>
                            <span className="font-black text-red-500">
                                ₹{subtotal.toLocaleString("en-IN")}
                            </span>
                        </div>

                        <Link href="/checkout" className="mt-8 block">
                            <Button type="button" className="w-full">
                                Proceed to Checkout
                            </Button>
                        </Link>

                        <Link
                            href="/shop"
                            className="mt-4 block text-center text-sm font-semibold text-zinc-400 hover:text-white"
                        >
                            Continue Shopping
                        </Link>
                    </aside>
                </div>
            </div>
        </main>
    );
}