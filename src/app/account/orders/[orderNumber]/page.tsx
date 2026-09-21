import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Package,
  ReceiptText,
  Truck,
} from "lucide-react";
import { notFound, redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

interface OrderDetailsPageProps {
  params: Promise<{ orderNumber: string }>;
}

function formatPrice(price: number | null) {
  if (price === null) {
    return "₹0";
  }

  return `₹${price.toLocaleString("en-IN")}`;
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatStatus(value: string | null) {
  if (!value) {
    return "Unknown";
  }

  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getStatusClasses(status: string | null) {
  const normalized = status?.toLowerCase() ?? "";

  if (
    normalized.includes("deliver") ||
    normalized.includes("complete") ||
    normalized.includes("success")
  ) {
    return "border-[rgba(73,100,82,0.25)] bg-[rgba(73,100,82,0.08)] text-[var(--kong-success)]";
  }

  if (
    normalized.includes("cancel") ||
    normalized.includes("fail")
  ) {
    return "border-[rgba(139,63,69,0.22)] bg-[rgba(139,63,69,0.06)] text-[var(--kong-error)]";
  }

  return "border-[rgba(53,30,41,0.14)] bg-white/60 text-[var(--kong-plum)]";
}

export default async function OrderDetailsPage({
  params,
}: OrderDetailsPageProps) {
  const { orderNumber } = await params;

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(
      `/auth/login?redirect=${encodeURIComponent(
        `/account/orders/${orderNumber}`
      )}`
    );
  }

  const admin = createAdminClient();

  const { data: order, error: orderError } = await admin
    .from("orders")
    .select(`
      id,
      order_number,
      subtotal,
      discount,
      shipping_fee,
      total,
      coupon_code,
      payment_status,
      payment_method,
      razorpay_order_id,
      razorpay_payment_id,
      order_status,
      tracking_number,
      courier_name,
      created_at
    `)
    .eq("order_number", orderNumber)
    .eq("user_id", user.id)
    .maybeSingle();

  if (orderError) {
    console.error("Failed to fetch order:", orderError);
  }

  if (!order) {
    notFound();
  }

  const { data: items, error: itemsError } = await admin
    .from("order_items")
    .select(`
      id,
      product_name,
      variant_label,
      unit_price,
      quantity,
      line_total
    `)
    .eq("order_id", order.id);

  if (itemsError) {
    console.error("Failed to fetch order items:", itemsError);
  }

  return (
    <main className="min-h-screen bg-[var(--kong-porcelain)] px-4 py-8 text-[var(--kong-ink)] sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Navigation */}
        <Link
          href="/account/orders"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--kong-muted)] transition-colors hover:text-[var(--kong-plum)]"
        >
          <ArrowLeft
            size={16}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          Back to Orders
        </Link>

        {/* Order header */}
        <section className="mt-10 overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-white/55 shadow-[var(--shadow-soft)] backdrop-blur-sm sm:mt-12">
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[var(--kong-copper)]" />

                  <p className="font-[var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--kong-copper-dark)]">
                    Order Details
                  </p>
                </div>

                <h1 className="mt-4 break-all font-[var(--font-display)] text-3xl font-bold tracking-[-0.045em] text-[var(--kong-plum)] sm:text-4xl lg:text-5xl">
                  {order.order_number}
                </h1>

                <p className="mt-3 text-sm text-[var(--kong-muted)]">
                  Placed on {formatDate(order.created_at)}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] ${getStatusClasses(
                    order.order_status
                  )}`}
                >
                  {formatStatus(order.order_status)}
                </span>

                <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--kong-stone-light)] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--kong-plum)]">
                  Payment: {formatStatus(order.payment_status)}
                </span>
              </div>
            </div>
          </div>

          {/* Status strip */}
          <div className="border-t border-[var(--border-subtle)] bg-[var(--kong-stone-light)]/60 px-6 py-4 sm:px-8 lg:px-10">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--kong-plum)] text-[var(--kong-porcelain)]">
                <CheckCircle2 size={16} />
              </div>

              <div>
                <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.16em] text-[var(--kong-muted)]">
                  Current order status
                </p>

                <p className="mt-0.5 text-sm font-bold text-[var(--kong-plum)]">
                  {formatStatus(order.order_status)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main content */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          {/* Items */}
          <section className="overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-white/55 shadow-[0_8px_30px_rgba(41,37,38,0.045)]">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-5 sm:px-7">
              <div className="flex items-center gap-3">
                <Package
                  size={18}
                  className="text-[var(--kong-copper-dark)]"
                />

                <div>
                  <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.18em] text-[var(--kong-muted)]">
                    Order contents
                  </p>

                  <h2 className="mt-1 font-[var(--font-display)] text-xl font-bold text-[var(--kong-plum)]">
                    Items
                  </h2>
                </div>
              </div>

              <span className="rounded-full bg-[var(--kong-stone-light)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--kong-muted)]">
                {items?.length ?? 0}{" "}
                {items?.length === 1 ? "Item" : "Items"}
              </span>
            </div>

            <div>
              {items && items.length > 0 ? (
                items.map((item, index) => (
                  <div
                    key={item.id}
                    className="flex gap-4 border-b border-[var(--border-subtle)] p-5 last:border-b-0 sm:p-7"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--kong-stone-light)] font-[var(--font-mono)] text-xs font-semibold text-[var(--kong-plum)]">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="font-[var(--font-display)] text-base font-bold text-[var(--kong-plum)] sm:text-lg">
                            {item.product_name}
                          </h3>

                          {item.variant_label && (
                            <p className="mt-1.5 text-sm text-[var(--kong-muted)]">
                              {item.variant_label}
                            </p>
                          )}

                          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--kong-muted)]">
                            <span>Qty: {item.quantity}</span>

                            <span>
                              Unit price: {formatPrice(item.unit_price)}
                            </span>
                          </div>
                        </div>

                        <p className="shrink-0 font-[var(--font-display)] text-lg font-bold text-[var(--kong-plum)]">
                          {formatPrice(item.line_total)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-sm text-[var(--kong-muted)]">
                  No order items were found.
                </div>
              )}
            </div>
          </section>

          {/* Summary */}
          <section className="h-fit overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-[var(--kong-plum)] text-[var(--kong-porcelain)] shadow-[0_16px_45px_rgba(53,30,41,0.16)]">
            <div className="p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <ReceiptText
                  size={18}
                  className="text-[var(--kong-copper-light)]"
                />

                <div>
                  <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.18em] text-white/50">
                    Financials
                  </p>

                  <h2 className="mt-1 font-[var(--font-display)] text-xl font-bold">
                    Order Summary
                  </h2>
                </div>
              </div>

              <div className="mt-7 space-y-4 text-sm">
                <div className="flex justify-between gap-4 text-white/65">
                  <span>Subtotal</span>
                  <span className="font-medium text-white">
                    {formatPrice(order.subtotal)}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-white/65">
                  <span>Discount</span>
                  <span className="font-medium text-white">
                    {formatPrice(order.discount)}
                  </span>
                </div>

                {order.coupon_code && (
                  <div className="flex justify-between gap-4 text-white/65">
                    <span>Coupon</span>
                    <span className="max-w-[150px] truncate font-[var(--font-mono)] text-xs text-[var(--kong-copper-light)]">
                      {order.coupon_code}
                    </span>
                  </div>
                )}

                <div className="flex justify-between gap-4 text-white/65">
                  <span>Shipping</span>
                  <span className="font-medium text-white">
                    {formatPrice(order.shipping_fee)}
                  </span>
                </div>

                <div className="my-5 border-t border-white/10" />

                <div className="flex items-end justify-between gap-4">
                  <span className="text-sm font-semibold text-white/65">
                    Total paid
                  </span>

                  <span className="font-[var(--font-display)] text-2xl font-bold text-[var(--kong-copper-light)]">
                    {formatPrice(order.total)}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Payment + Shipping */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {/* Payment */}
          <section className="overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-white/55 shadow-[0_8px_30px_rgba(41,37,38,0.045)]">
            <div className="border-b border-[var(--border-subtle)] px-6 py-5 sm:px-7">
              <div className="flex items-center gap-3">
                <CreditCard
                  size={18}
                  className="text-[var(--kong-copper-dark)]"
                />

                <div>
                  <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.18em] text-[var(--kong-muted)]">
                    Transaction
                  </p>

                  <h2 className="mt-1 font-[var(--font-display)] text-xl font-bold text-[var(--kong-plum)]">
                    Payment
                  </h2>
                </div>
              </div>
            </div>

            <div className="space-y-4 p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-[var(--kong-muted)]">
                  Method
                </span>

                <span className="text-right text-sm font-bold uppercase text-[var(--kong-plum)]">
                  {formatStatus(order.payment_method)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-[var(--kong-muted)]">
                  Status
                </span>

                <span
                  className={`rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] ${getStatusClasses(
                    order.payment_status
                  )}`}
                >
                  {formatStatus(order.payment_status)}
                </span>
              </div>

              {order.razorpay_payment_id && (
                <div className="border-t border-[var(--border-subtle)] pt-4">
                  <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.16em] text-[var(--kong-muted)]">
                    Payment Reference
                  </p>

                  <p className="mt-2 break-all text-xs leading-5 text-[var(--kong-ink-soft)]">
                    {order.razorpay_payment_id}
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Shipping */}
          <section className="overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-white/55 shadow-[0_8px_30px_rgba(41,37,38,0.045)]">
            <div className="border-b border-[var(--border-subtle)] px-6 py-5 sm:px-7">
              <div className="flex items-center gap-3">
                <Truck
                  size={18}
                  className="text-[var(--kong-copper-dark)]"
                />

                <div>
                  <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.18em] text-[var(--kong-muted)]">
                    Fulfilment
                  </p>

                  <h2 className="mt-1 font-[var(--font-display)] text-xl font-bold text-[var(--kong-plum)]">
                    Shipping
                  </h2>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-7">
              {order.tracking_number || order.courier_name ? (
                <div className="space-y-5">
                  {order.courier_name && (
                    <div className="flex items-start justify-between gap-5">
                      <span className="text-sm text-[var(--kong-muted)]">
                        Courier
                      </span>

                      <span className="text-right text-sm font-bold text-[var(--kong-plum)]">
                        {order.courier_name}
                      </span>
                    </div>
                  )}

                  {order.tracking_number && (
                    <div className="border-t border-[var(--border-subtle)] pt-5">
                      <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.16em] text-[var(--kong-muted)]">
                        Tracking Number
                      </p>

                      <p className="mt-2 break-all text-sm font-semibold text-[var(--kong-plum)]">
                        {order.tracking_number}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--kong-stone-light)] text-[var(--kong-plum)]">
                    <Truck size={19} strokeWidth={1.7} />
                  </div>

                  <p className="mt-5 font-[var(--font-display)] text-base font-bold text-[var(--kong-plum)]">
                    Shipping information will appear here
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[var(--kong-muted)]">
                    Tracking details will be shown once they are added to your
                    order.
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Bottom navigation */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
          <Link
            href="/account/orders"
            className="group inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-medium)] bg-white/55 px-5 py-3.5 text-sm font-bold text-[var(--kong-plum)] transition-all duration-300 hover:border-[var(--kong-plum)] hover:bg-white"
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            All Orders
          </Link>

          <Link
            href="/shop"
            className="!text-white group inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--kong-plum)] px-5 py-3.5 text-sm font-bold text-[var(--kong-porcelain)] shadow-[0_12px_30px_rgba(53,30,41,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--kong-plum-soft)]"
          >
            Continue Shopping
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </main>
  );
}