"use client";

import Link from "next/link";
import { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, ShieldCheck } from "lucide-react";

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
  const [isRetrying, setIsRetrying] = useState(false);
  const [error, setError] = useState("");

  const startPayment = useCallback(async () => {
    if (!orderId) {
      setError("Payment order is missing.");
      setIsLoading(false);
      setIsRetrying(false);
      return;
    }

    setIsLoading(true);
    setIsRetrying(true);
    setError("");

    const scriptLoaded = await loadRazorpayScript();

    if (!scriptLoaded) {
      setError(
        "Unable to load Razorpay. Please check your internet connection and try again."
      );
      setIsLoading(false);
      setIsRetrying(false);
      return;
    }

    try {
      const response = await fetch(
        `/api/payments/razorpay/create?order=${encodeURIComponent(
          orderId
        )}`,
        {
          method: "GET",
          cache: "no-store",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error ?? "Unable to start payment."
        );
      }

      if (
        !result.keyId ||
        !result.razorpayOrderId ||
        !result.amount ||
        !result.currency
      ) {
        throw new Error(
          "Payment details are incomplete. Please try again."
        );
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
            setIsRetrying(false);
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
                : "Payment verification failed. Please try again."
            );

            setIsLoading(false);
            setIsRetrying(false);
          }
        },

        modal: {
          ondismiss: () => {
            setIsLoading(false);
            setIsRetrying(false);
            setError(
              "Payment window closed. Your cart is still saved."
            );
          },
        },
      });

      setIsLoading(false);
      setIsRetrying(false);

      razorpay.open();
    } catch (paymentError) {
      console.error(
        "Razorpay payment error:",
        paymentError
      );

      setError(
        paymentError instanceof Error
          ? paymentError.message
          : "Unable to start payment. Please try again."
      );

      setIsLoading(false);
      setIsRetrying(false);
    }
  }, [
    clearCart,
    customerEmail,
    customerName,
    customerPhone,
    orderId,
    router,
  ]);

  useEffect(() => {
    void startPayment();
  }, [startPayment]);

  if (!orderId) {
    return (
      <main className="min-h-screen bg-black px-6 py-20 text-white">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-500">
            KONG NUTRITION
          </p>

          <h1 className="mt-4 wrap-break-words text-4xl font-black uppercase leading-tight">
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
    <main className="flex min-h-screen items-center justify-center bg-black px-4 py-12 text-white sm:px-6">
      <div className="w-full max-w-xl text-center">
        {isLoading ? (
          <>
            <Loader2
              className="mx-auto animate-spin text-red-500"
              size={56}
            />

            <h1 className="mt-8 wrap-break-words text-3xl font-black uppercase leading-tight sm:text-4xl">
              {isRetrying
                ? "Preparing Secure Payment"
                : "Verifying Payment"}
            </h1>

            <p className="mx-auto mt-4 max-w-md text-zinc-400">
              Please wait while we securely connect
              your order to Razorpay.
            </p>
          </>
        ) : (
          <>
            <ShieldCheck
              className="mx-auto text-red-500"
              size={52}
            />

            <h1 className="mt-6 wrap-break-words text-3xl font-black uppercase leading-tight sm:text-4xl">
              Payment Not Completed
            </h1>

            {error && (
              <p className="mx-auto mt-4 max-w-md wrap-break-words text-zinc-400">
                {error}
              </p>
            )}

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                type="button"
                onClick={() => {
                  void startPayment();
                }}
              >
                Try Payment Again
              </Button>

              <Link href="/checkout">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  Return to Checkout
                </Button>
              </Link>
            </div>

            {items.length > 0 && (
              <Link
                href="/cart"
                className="mt-5 inline-flex text-sm font-bold text-zinc-400 transition-colors hover:text-red-500"
              >
                View Cart
              </Link>
            )}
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

            <h1 className="mt-4 wrap-break-words text-3xl font-black uppercase leading-tight">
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