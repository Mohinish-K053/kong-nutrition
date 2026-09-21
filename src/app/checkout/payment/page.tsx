"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Suspense,
  useCallback,
  useEffect,
  useState,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  CreditCard,
  Loader2,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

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

  const subtotal = items.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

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

    const scriptLoaded =
      await loadRazorpayScript();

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
          result.error ??
          "Unable to start payment."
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

      const razorpay =
        new window.Razorpay({
          key: result.keyId,
          amount: result.amount,
          currency: result.currency,
          name: "KONG Nutrition",
          description: `Order ${result.orderNumber}`,
          order_id:
            result.razorpayOrderId,

          prefill: {
            name: customerName,
            email: customerEmail,
            contact: customerPhone,
          },

          theme: {
            color: "#351e29",
          },

          handler: async (
            paymentResponse: RazorpayResponse
          ) => {
            try {
              setIsLoading(true);
              setIsRetrying(false);
              setError("");

              const verifyResponse =
                await fetch(
                  "/api/payments/razorpay/verify",
                  {
                    method: "POST",
                    headers: {
                      "Content-Type":
                        "application/json",
                    },
                    body: JSON.stringify(
                      {
                        orderId,
                        razorpayOrderId:
                          paymentResponse.razorpay_order_id,
                        razorpayPaymentId:
                          paymentResponse.razorpay_payment_id,
                        razorpaySignature:
                          paymentResponse.razorpay_signature,
                      }
                    ),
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

              // Razorpay can temporarily lock document scrolling.
              // Explicitly release it before navigating away from the
              // payment experience.
              document.body.style.overflow = "";
              document.documentElement.style.overflow = "";

              clearCart();

              router.push(
                `/checkout/success?order=${encodeURIComponent(
                  verifyResult.orderNumber
                )}`
              );
            } catch (
            verificationError
            ) {
              console.error(
                "Payment verification error:",
                verificationError
              );

              setError(
                verificationError instanceof
                  Error
                  ? verificationError.message
                  : "Payment verification failed. Please try again."
              );

              setIsLoading(false);
              setIsRetrying(false);
            }
          },

          modal: {
            ondismiss: () => {
              document.body.style.overflow = "";
              document.documentElement.style.overflow = "";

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
      <main className="min-h-screen bg-[var(--kong-porcelain)] px-5 py-16 text-[var(--kong-ink)] md:px-8">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--kong-stone-light)] text-[var(--kong-plum)]">
            <CreditCard size={25} />
          </div>

          <p className="mt-7 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.3em] text-[var(--kong-copper)]">
            Kong Nutrition
          </p>

          <h1 className="mt-3 font-[var(--font-display)] text-4xl font-semibold tracking-[-0.05em]">
            Payment Error
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[var(--kong-muted)]">
            No payment order was provided.
            Please return to your cart and try again.
          </p>

          <Link
            href="/cart"
            className="mt-8 inline-flex"
          >
            <Button className="!h-12 !rounded-full !bg-[var(--kong-plum)] !px-7 !text-white">
              Return to Cart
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
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
          <Link
            href="/checkout"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--kong-ink-soft)] transition-colors hover:text-[var(--kong-plum)]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white transition-transform group-hover:-translate-x-0.5">
              <ArrowLeft size={15} />
            </span>

            <span className="hidden sm:inline">
              Back to Checkout
            </span>
          </Link>

          <div className="flex items-center gap-2 font-[var(--font-display)] text-sm font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--kong-plum)] text-white">
              K
            </span>

            <span className="hidden sm:inline">
              KONG NUTRITION
            </span>
          </div>

          <div className="flex items-center gap-2 text-[var(--kong-muted)]">
            <LockKeyhole size={14} />

            <span className="hidden text-xs font-semibold sm:inline">
              Secure Payment
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start lg:gap-12">
          <section className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--kong-plum)] text-white">
                <Check size={15} strokeWidth={3} />
              </span>

              <span className="h-px w-10 bg-[var(--kong-plum)]" />

              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--kong-plum)] text-white">
                <CreditCard size={14} />
              </span>

              <span className="h-px w-10 bg-[var(--kong-stone-dark)]" />

              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white font-[var(--font-mono)] text-[9px] text-[var(--kong-muted)]">
                03
              </span>
            </div>

            <p className="mt-10 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.3em] text-[var(--kong-copper)]">
              Step 02 / Secure Payment
            </p>

            <h1 className="mt-3 max-w-2xl font-[var(--font-display)] text-4xl font-semibold tracking-[-0.05em] sm:text-5xl md:text-6xl">
              Complete your payment.
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--kong-muted)]">
              You&apos;re being connected to Razorpay,
              our secure payment gateway. Your cart
              will remain saved until payment is
              successfully verified.
            </p>

            <div className="mt-10 rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-white p-6 shadow-[var(--shadow-soft)] md:p-8">
              {isLoading ? (
                <div className="py-8 text-center md:py-12">
                  <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
                    <span className="absolute inset-0 animate-pulse rounded-full bg-[var(--kong-copper)]/10" />

                    <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[var(--kong-plum)] text-white shadow-[0_15px_40px_rgba(53,30,41,0.2)]">
                      <Loader2
                        size={27}
                        className="animate-spin"
                      />
                    </span>
                  </div>

                  <h2 className="mt-7 font-[var(--font-display)] text-2xl font-semibold tracking-[-0.03em]">
                    {isRetrying
                      ? "Preparing secure payment"
                      : "Verifying your payment"}
                  </h2>

                  <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[var(--kong-muted)]">
                    Please keep this window open.
                    We&apos;ll take you to the
                    secure Razorpay payment
                    screen automatically.
                  </p>

                  <div className="mx-auto mt-7 flex max-w-sm items-center justify-center gap-2 rounded-xl bg-[var(--kong-stone-light)] px-4 py-3 text-xs font-semibold text-[var(--kong-muted)]">
                    <LockKeyhole
                      size={14}
                      className="text-[var(--kong-plum)]"
                    />

                    Secure connection in progress
                  </div>
                </div>
              ) : (
                <div className="py-4 text-center md:py-8">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--kong-stone-light)] text-[var(--kong-plum)]">
                    <ShieldCheck size={28} />
                  </div>

                  <h2 className="mt-6 font-[var(--font-display)] text-2xl font-semibold tracking-[-0.03em]">
                    Payment not completed
                  </h2>

                  {error && (
                    <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[var(--kong-muted)]">
                      {error}
                    </p>
                  )}

                  <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                    <Button
                      type="button"
                      onClick={() => {
                        void startPayment();
                      }}
                      className="!h-12 !rounded-full !bg-[var(--kong-plum)] !px-7 !text-white"
                    >
                      Try Payment Again
                      <ChevronRight size={17} />
                    </Button>

                    <Link href="/checkout">
                      <Button
                        type="button"
                        variant="outline"
                        className="!h-12 w-full !rounded-full !border-[var(--border-medium)] !bg-white !text-[var(--kong-plum)] sm:w-auto"
                      >
                        Return to Checkout
                      </Button>
                    </Link>
                  </div>

                  {items.length > 0 && (
                    <Link
                      href="/cart"
                      className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[var(--kong-muted)] transition-colors hover:text-[var(--kong-plum)]"
                    >
                      View Cart
                      <ChevronRight size={14} />
                    </Link>
                  )}
                </div>
              )}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <TrustCard
                icon={<LockKeyhole size={15} />}
                title="Encrypted"
                description="Secure payment connection"
              />

              <TrustCard
                icon={<ShieldCheck size={15} />}
                title="Protected"
                description="Payment verification enabled"
              />

              <TrustCard
                icon={<Sparkles size={15} />}
                title="Kong Secure"
                description="Order stays saved during payment"
              />
            </div>
          </section>

          <aside className="h-fit lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-white shadow-[var(--shadow-medium)]">
              <div className="bg-[var(--kong-plum)] px-5 py-5 text-white md:px-6">
                <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.25em] text-[var(--kong-copper-light)]">
                  Order
                </p>

                <div className="mt-1 flex items-end justify-between gap-4">
                  <h2 className="font-[var(--font-display)] text-xl font-semibold">
                    {orderId}
                  </h2>

                  <CreditCard
                    size={19}
                    className="text-[var(--kong-copper-light)]"
                  />
                </div>
              </div>

              <div className="p-5 md:p-6">
                {items.length > 0 ? (
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div
                        key={`${item.productId}-${item.variantId ?? "default"}`}
                        className="flex gap-3"
                      >
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--kong-stone-light)]">
                          {item.image ? (
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="56px"
                              className="object-contain p-1"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center font-[var(--font-display)] text-sm font-semibold text-[var(--kong-plum)]">
                              K
                            </div>
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-xs font-semibold leading-5">
                            {item.name}
                          </p>

                          {item.variantLabel && (
                            <p className="mt-0.5 text-[11px] text-[var(--kong-muted)]">
                              {item.variantLabel}
                            </p>
                          )}

                          <p className="mt-1 text-[11px] text-[var(--kong-muted)]">
                            Qty {item.quantity}
                          </p>
                        </div>

                        <p className="shrink-0 text-xs font-semibold">
                          ₹
                          {(
                            item.price *
                            item.quantity
                          ).toLocaleString(
                            "en-IN"
                          )}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl bg-[var(--kong-stone-light)] p-4 text-xs leading-5 text-[var(--kong-muted)]">
                    Your order has been created.
                    Complete payment to continue.
                  </div>
                )}

                {items.length > 0 && (
                  <>
                    <div className="my-5 h-px bg-[var(--border-subtle)]" />

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[var(--kong-muted)]">
                        Order subtotal
                      </span>

                      <span className="font-semibold">
                        ₹
                        {subtotal.toLocaleString(
                          "en-IN"
                        )}
                      </span>
                    </div>
                  </>
                )}

                <div className="mt-5 rounded-xl bg-[var(--kong-stone-light)] p-4">
                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      size={17}
                      className="mt-0.5 shrink-0 text-[var(--kong-success)]"
                    />

                    <div>
                      <p className="text-xs font-semibold text-[var(--kong-ink)]">
                        Secure payment with Razorpay
                      </p>

                      <p className="mt-1 text-[11px] leading-5 text-[var(--kong-muted)]">
                        Your payment is processed
                        securely. Kong only receives
                        the payment confirmation
                        needed to complete your order.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function TrustCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-white px-4 py-4 shadow-[var(--shadow-soft)]">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--kong-stone-light)] text-[var(--kong-plum)]">
        {icon}
      </div>

      <p className="mt-3 text-xs font-semibold">
        {title}
      </p>

      <p className="mt-1 text-[10px] leading-4 text-[var(--kong-muted)]">
        {description}
      </p>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[var(--kong-porcelain)] px-6 text-[var(--kong-ink)]">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--kong-plum)] text-white shadow-[0_15px_40px_rgba(53,30,41,0.18)]">
              <Loader2
                size={24}
                className="animate-spin"
              />
            </div>

            <p className="mt-6 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.3em] text-[var(--kong-copper)]">
              Kong Nutrition
            </p>

            <h1 className="mt-3 font-[var(--font-display)] text-3xl font-semibold tracking-[-0.04em]">
              Preparing Payment
            </h1>

            <p className="mt-3 text-sm text-[var(--kong-muted)]">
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