"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart";

declare global {
    interface Window {
        Razorpay: new (
            options: RazorpayOptions
        ) => RazorpayInstance;
    }
}

interface RazorpayOptions {
    key: string;
    amount: number;
    currency: string;
    name: string;
    description: string;
    order_id: string;
    prefill?: {
        name?: string;
        email?: string;
        contact?: string;
    };
    theme?: {
        color?: string;
    };
    handler: (response: RazorpayResponse) => void;
    modal?: {
        ondismiss?: () => void;
    };
}

interface RazorpayResponse {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
}

interface RazorpayInstance {
    open: () => void;
}

function loadRazorpayScript(): Promise<boolean> {
    return new Promise((resolve) => {
        if (
            document.querySelector(
                "#razorpay-checkout-script"
            )
        ) {
            resolve(true);
            return;
        }

        const script = document.createElement("script");

        script.id = "razorpay-checkout-script";
        script.src =
            "https://checkout.razorpay.com/v1/checkout.js";
        script.async = true;

        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);

        document.body.appendChild(script);
    });
}

function PaymentPageContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const orderId = searchParams.get("order");

    const customerName = searchParams.get("name") ?? "";
    const customerEmail = searchParams.get("email") ?? "";
    const customerPhone = searchParams.get("phone") ?? "";

    const items = useCartStore((state) => state.items);
    const clearCart = useCartStore((state) => state.clearCart);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function startPayment() {
            if (!orderId) {
                setError("Payment order is missing.");
                setIsLoading(false);
                return;
            }

            const scriptLoaded = await loadRazorpayScript();

            if (!scriptLoaded) {
                setError(
                    "Unable to load Razorpay. Please check your internet connection and try again."
                );
                setIsLoading(false);
                return;
            }

            try {
                const response = await fetch(
                    `/api/payments/razorpay/create?order=${encodeURIComponent(
                        orderId
                    )}`
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.error ?? "Unable to start payment."
                    );
                }

                if (cancelled) {
                    return;
                }

                const razorpay = new window.Razorpay({
                    key: result.keyId,
                    amount: result.amount,
                    currency: result.currency,
                    name: "KONG Nutrition",
                    description: `Order ${result.orderNumber}`,
                    order_id: result.razorpayOrderId,

                    prefill: {
                        name: customerName,
                        email: customerEmail,
                        contact: customerPhone,
                    },

                    theme: {
                        color: "#dc2626",
                    },

                    handler: async (
                        paymentResponse: RazorpayResponse
                    ) => {
                        try {
                            setIsLoading(true);
                            setError("");

                            const verifyResponse = await fetch(
                                "/api/payments/razorpay/verify",
                                {
                                    method: "POST",
                                    headers: {
                                        "Content-Type": "application/json",
                                    },
                                    body: JSON.stringify({
                                        orderId,
                                        razorpayOrderId:
                                            paymentResponse.razorpay_order_id,
                                        razorpayPaymentId:
                                            paymentResponse.razorpay_payment_id,
                                        razorpaySignature:
                                            paymentResponse.razorpay_signature,
                                    }),
                                }
                            );

                            const verifyResult =
                                await verifyResponse.json();

                            if (!verifyResponse.ok) {
                                throw new Error(
                                    verifyResult.error ??
                                    "Payment verification failed."
                                );
                            }

                            clearCart();

                            router.push(
                                `/checkout/success?order=${encodeURIComponent(
                                    verifyResult.orderNumber
                                )}`
                            );
                        } catch (verificationError) {
                            console.error(
                                "Payment verification error:",
                                verificationError
                            );

                            setError(
                                verificationError instanceof Error
                                    ? verificationError.message
                                    : "Payment verification failed."
                            );

                            setIsLoading(false);
                        }
                    },

                    modal: {
                        ondismiss: () => {
                            setIsLoading(false);
                            setError(
                                "Payment window closed. Your cart is still saved."
                            );
                        },
                    },
                });

                razorpay.open();
            } catch (paymentError) {
                console.error(
                    "Razorpay payment error:",
                    paymentError
                );

                if (!cancelled) {
                    setError(
                        paymentError instanceof Error
                            ? paymentError.message
                            : "Unable to start payment."
                    );

                    setIsLoading(false);
                }
            }
        }

        startPayment();

        return () => {
            cancelled = true;
        };
    }, [clearCart, orderId, router]);

    if (!orderId) {
        return (
            <main className="min-h-screen bg-black px-6 py-20 text-white">
                <div className="mx-auto max-w-xl text-center">
                    <h1 className="text-4xl font-black uppercase">
                        Payment Error
                    </h1>

                    <p className="mt-4 text-zinc-400">
                        No payment order was provided.
                    </p>

                    <Link
                        href="/cart"
                        className="mt-8 inline-flex"
                    >
                        <Button>Return to Cart</Button>
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-black px-6 text-white">
            <div className="w-full max-w-xl text-center">
                {isLoading ? (
                    <>
                        <Loader2
                            className="mx-auto animate-spin text-red-500"
                            size={56}
                        />

                        <h1 className="mt-8 text-4xl font-black uppercase">
                            Opening Secure Payment
                        </h1>

                        <p className="mt-4 text-zinc-400">
                            Please wait while we connect you to Razorpay.
                        </p>
                    </>
                ) : (
                    <>
                        <h1 className="text-4xl font-black uppercase">
                            Payment Not Completed
                        </h1>

                        {error && (
                            <p className="mt-4 text-zinc-400">
                                {error}
                            </p>
                        )}

                        <div className="mt-8 flex justify-center gap-4">
                            <Link href="/checkout">
                                <Button>
                                    Return to Checkout
                                </Button>
                            </Link>

                            {items.length > 0 && (
                                <Link href="/cart">
                                    <Button variant="outline">
                                        View Cart
                                    </Button>
                                </Link>
                            )}
                        </div>
                    </>
                )}
            </div>
        </main>
    );
}

export default function PaymentPage() {
    return (
        <Suspense
            fallback={
                <main className="flex min-h-screen items-center justify-center bg-black px-6 text-white">
                    <div className="text-center">
                        <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-500">
                            KONG NUTRITION
                        </p>

                        <h1 className="mt-4 text-3xl font-black uppercase">
                            Preparing Payment
                        </h1>

                        <p className="mt-3 text-zinc-400">
                            Please wait...
                        </p>
                    </div>
                </main>
            }
        >
            <PaymentPageContent />
        </Suspense>
    );
}