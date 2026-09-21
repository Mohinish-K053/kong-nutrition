import Link from "next/link";
import { SuccessScrollReset } from "@/components/checkout/success-scroll-reset";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  PackageCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface SuccessPageProps {
  searchParams: Promise<{
    order?: string;
  }>;
}

export default async function SuccessPage({
  searchParams,
}: SuccessPageProps) {
  const params = await searchParams;
  const orderNumber = params.order;

  return (
    <main className="min-h-screen bg-[var(--kong-porcelain)] text-[var(--kong-ink)]">
    <SuccessScrollReset />

      <div className="relative">
        {/* Ambient background */}
        <div className="pointer-events-none absolute left-1/2 top-[-180px] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[var(--kong-plum)]/[0.045] blur-3xl" />

        <div className="pointer-events-none absolute right-[-120px] top-[35%] h-[280px] w-[280px] rounded-full bg-[var(--kong-copper)]/[0.07] blur-3xl" />

        {/* Header */}
        <header className="relative border-b border-[var(--border-subtle)] bg-white/70 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
            <Link
              href="/"
              className="group flex items-center gap-2 font-[var(--font-display)] text-sm font-semibold"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--kong-plum)] text-white">
                K
              </span>

              <span className="hidden sm:inline">
                KONG NUTRITION
              </span>
            </Link>

            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--kong-muted)]">
              <CheckCircle2
                size={15}
                className="text-[var(--kong-success)]"
              />

              Order Complete
            </div>
          </div>
        </header>

        <div className="relative mx-auto w-full max-w-5xl px-5 py-14 md:px-8 md:py-20">
          {/* Main confirmation */}
          <section className="text-center">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[var(--kong-plum)] text-white shadow-[0_24px_60px_rgba(53,30,41,0.18)]">
              <Check
                size={42}
                strokeWidth={2.4}
              />
            </div>

            <p className="mt-9 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.32em] text-[var(--kong-copper)]">
              Kong Nutrition / Order Complete
            </p>

            <h1 className="mx-auto mt-4 max-w-3xl text-center font-[var(--font-display)] text-[clamp(2.5rem,7vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.055em]">
              You&apos;re officially
              <span className="mt-2 block text-[var(--kong-plum)]">
                part of the Kong system.
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-xl text-center text-sm leading-7 text-[var(--kong-muted)] sm:text-base">
              Thank you for your order. Your Kong performance nutrition
              journey has officially started.
            </p>

            {/* Order number */}
            {orderNumber ? (
              <div className="mx-auto mt-9 max-w-md rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-white p-5 text-left shadow-[var(--shadow-soft)]">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.22em] text-[var(--kong-muted)]">
                      Order Number
                    </p>

                    <p className="mt-2 break-all font-[var(--font-display)] text-xl font-semibold tracking-[-0.02em] text-[var(--kong-plum)]">
                      {orderNumber}
                    </p>
                  </div>

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--kong-stone-light)] text-[var(--kong-copper)]">
                    <ClipboardCheck size={20} />
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--kong-muted)]">
                  <CheckCircle2
                    size={14}
                    className="text-[var(--kong-success)]"
                  />

                  Your order has been received successfully.
                </div>
              </div>
            ) : (
              <div className="mx-auto mt-9 max-w-md rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-white p-5 shadow-[var(--shadow-soft)]">
                <p className="text-sm text-[var(--kong-muted)]">
                  Your order has been received successfully.
                </p>
              </div>
            )}
          </section>

          {/* What happens next */}
          <section className="mt-16">
            <div className="text-center">
              <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.28em] text-[var(--kong-copper)]">
                What happens next
              </p>

              <h2 className="mt-3 font-[var(--font-display)] text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                From Kong to your door.
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[var(--kong-muted)]">
                Your order moves through a simple three-step journey.
              </p>
            </div>

            <div className="mt-9 grid gap-4 md:grid-cols-3">
              <JourneyCard
                number="01"
                icon={<ClipboardCheck size={19} />}
                title="Order Confirmed"
                description="Your order has been successfully placed and recorded."
                active
              />

              <JourneyCard
                number="02"
                icon={<PackageCheck size={19} />}
                title="Order Processing"
                description="Your Kong products will move through the fulfilment process."
              />

              <JourneyCard
                number="03"
                icon={<Sparkles size={19} />}
                title="On the Way"
                description="Once dispatched, your order can continue its journey to you."
              />
            </div>
          </section>

          {/* Reassurance */}
          <section className="mt-6 rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-white p-5 shadow-[var(--shadow-soft)] md:p-7">
            <div className="grid gap-5 md:grid-cols-3">
              <Reassurance
                icon={<CheckCircle2 size={17} />}
                title="Order received"
                description="Your purchase has been recorded successfully."
              />

              <Reassurance
                icon={<PackageCheck size={17} />}
                title="Fulfilment next"
                description="Your order will move into the fulfilment process."
              />

              <Reassurance
                icon={<ShoppingBag size={17} />}
                title="Kong continues"
                description="Explore more nutrition, training and education."
              />
            </div>
          </section>

          {/* CTAs */}
          <section className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/account/orders"
              className="inline-flex"
            >
              <Button
                type="button"
                className="!h-12 w-full !rounded-full !bg-[var(--kong-plum)] !px-7 !text-white shadow-[0_12px_30px_rgba(53,30,41,0.16)] hover:!bg-[var(--kong-plum-soft)] sm:w-auto"
              >
                <span className="!text-white">
                  View My Orders
                </span>

                <ArrowRight
                  size={17}
                  className="!text-white"
                />
              </Button>
            </Link>

            <Link
              href="/shop"
              className="inline-flex"
            >
              <Button
                type="button"
                variant="outline"
                className="!h-12 w-full !rounded-full !border-[var(--border-medium)] !bg-white !px-7 !text-[var(--kong-plum)] hover:!bg-[var(--kong-stone-light)] sm:w-auto"
              >
                <ShoppingBag size={17} />
                Continue Shopping
              </Button>
            </Link>
          </section>

          {/* Bottom brand statement */}
          <div className="mt-16 text-center">
            <div className="mx-auto flex items-center justify-center gap-3 text-[var(--kong-muted)]">
              <span className="h-px w-12 bg-[var(--kong-stone-dark)]" />

              <span className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.25em]">
                Fuel the system
              </span>

              <span className="h-px w-12 bg-[var(--kong-stone-dark)]" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function JourneyCard({
  number,
  icon,
  title,
  description,
  active = false,
}: {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  active?: boolean;
}) {
  return (
    <div
      className={`rounded-[var(--radius-xl)] border p-5 shadow-[var(--shadow-soft)] md:p-6 ${active
        ? "border-[var(--kong-plum)] bg-white"
        : "border-[var(--border-subtle)] bg-white"
        }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${active
            ? "bg-[var(--kong-plum)] text-white"
            : "bg-[var(--kong-stone-light)] text-[var(--kong-plum)]"
            }`}
        >
          {icon}
        </div>

        <span className="font-[var(--font-mono)] text-[9px] tracking-[0.2em] text-[var(--kong-copper)]">
          {number}
        </span>
      </div>

      <h3 className="mt-6 font-[var(--font-display)] text-lg font-semibold tracking-[-0.02em]">
        {title}
      </h3>

      <p className="mt-2 text-xs leading-6 text-[var(--kong-muted)]">
        {description}
      </p>
    </div>
  );
}

function Reassurance({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--kong-stone-light)] text-[var(--kong-plum)]">
        {icon}
      </div>

      <div>
        <p className="text-xs font-semibold">
          {title}
        </p>

        <p className="mt-1 text-[11px] leading-5 text-[var(--kong-muted)]">
          {description}
        </p>
      </div>
    </div>
  );
}