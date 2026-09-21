import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  CreditCard,
  Package,
  ShoppingBag,
} from "lucide-react";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

function formatPrice(price: number | null) {
  if (price === null) {
    return "₹0";
  }

  return `₹${price.toLocaleString("en-IN")}`;
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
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

function getStatusIcon(status: string | null) {
  const normalized = status?.toLowerCase() ?? "";

  if (
    normalized.includes("deliver") ||
    normalized.includes("complete") ||
    normalized.includes("success")
  ) {
    return CheckCircle2;
  }

  if (
    normalized.includes("cancel") ||
    normalized.includes("fail")
  ) {
    return Clock3;
  }

  return Package;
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

  return "border-[rgba(53,30,41,0.14)] bg-white/55 text-[var(--kong-plum)]";
}

export default async function OrdersPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login?redirect=/account/orders");
  }

  const admin = createAdminClient();

  const { data: orders, error } = await admin
    .from("orders")
    .select(`
      id,
      order_number,
      subtotal,
      discount,
      shipping_fee,
      total,
      payment_status,
      payment_method,
      order_status,
      created_at
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch customer orders:", error);
  }

  const orderCount = orders?.length ?? 0;

  return (
    <main className="min-h-screen bg-[var(--kong-porcelain)] px-4 py-8 text-[var(--kong-ink)] sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Back navigation */}
        <Link
          href="/account"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--kong-muted)] transition-colors hover:text-[var(--kong-plum)]"
        >
          <ArrowLeft
            size={16}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          Back to Account
        </Link>

        {/* Page heading */}
        <section className="mt-10 border-b border-[var(--border-subtle)] pb-8 sm:mt-14 sm:pb-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[var(--kong-copper)]" />

                <p className="font-[var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--kong-copper-dark)]">
                  Account / Orders
                </p>
              </div>

              <h1 className="mt-4 font-[var(--font-display)] text-4xl font-bold tracking-[-0.045em] text-[var(--kong-plum)] sm:text-5xl lg:text-6xl">
                My Orders
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--kong-muted)] sm:text-base">
                Your Kong purchase history, payment details, and order status —
                all in one place.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start rounded-2xl border border-[var(--border-subtle)] bg-white/55 px-4 py-3 backdrop-blur-sm lg:self-auto">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--kong-plum)] text-[var(--kong-porcelain)]">
                <ShoppingBag size={18} />
              </div>

              <div>
                <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.18em] text-[var(--kong-muted)]">
                  Orders
                </p>

                <p className="mt-0.5 font-[var(--font-display)] text-lg font-bold text-[var(--kong-plum)]">
                  {orderCount}
                </p>
              </div>
            </div>
          </div>
        </section>

        {!orders || orders.length === 0 ? (
          /* Empty state */
          <section className="mt-8 overflow-hidden rounded-[28px] border border-[var(--border-subtle)] bg-white/50 p-8 shadow-[var(--shadow-soft)] sm:p-12 lg:p-16">
            <div className="mx-auto max-w-lg text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--kong-stone-light)]">
                <ShoppingBag
                  size={30}
                  strokeWidth={1.5}
                  className="text-[var(--kong-plum)]"
                />
              </div>

              <p className="mt-8 font-[var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--kong-copper-dark)]">
                Your Kong journey starts here
              </p>

              <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold tracking-[-0.035em] text-[var(--kong-plum)]">
                No orders yet
              </h2>

              <p className="mt-4 text-sm leading-7 text-[var(--kong-muted)]">
                Once you place an order, your purchase history will appear
                here.
              </p>

              <Link
                href="/shop"
                className="group mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-[var(--kong-plum)] px-6 py-3.5 text-sm font-bold text-[var(--kong-porcelain)] shadow-[0_12px_30px_rgba(53,30,41,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--kong-plum-soft)]"
              >
                Explore Kong
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </section>
        ) : (
          <section className="mt-8 space-y-4 sm:mt-10">
            {orders.map((order, index) => {
              const StatusIcon = getStatusIcon(order.order_status);

              return (
                <Link
                  key={order.id}
                  href={`/account/orders/${encodeURIComponent(
                    order.order_number
                  )}`}
                  className="group block overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-white/60 shadow-[0_8px_30px_rgba(41,37,38,0.045)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(53,30,41,0.22)] hover:bg-white/80 hover:shadow-[var(--shadow-soft)]"
                >
                  <div className="p-5 sm:p-6 lg:p-7">
                    <div className="flex flex-col gap-6">
                      {/* Top row */}
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex items-start gap-4">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--kong-stone-light)] text-[var(--kong-plum)]">
                            <Package size={19} strokeWidth={1.7} />
                          </div>

                          <div>
                            <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.2em] text-[var(--kong-muted)]">
                              Order {String(index + 1).padStart(2, "0")}
                            </p>

                            <h2 className="mt-1 font-[var(--font-display)] text-lg font-bold tracking-[-0.02em] text-[var(--kong-plum)] sm:text-xl">
                              {order.order_number}
                            </h2>

                            <p className="mt-1.5 text-xs text-[var(--kong-muted)] sm:text-sm">
                              Placed on {formatDate(order.created_at)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-start rounded-full border border-[var(--border-subtle)] bg-[var(--kong-stone-light)] px-3 py-2">
                          <StatusIcon size={14} />

                          <span className="text-[10px] font-bold uppercase tracking-[0.12em]">
                            {formatStatus(order.order_status)}
                          </span>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="grid grid-cols-2 gap-3 border-y border-[var(--border-subtle)] py-5 sm:grid-cols-3 lg:grid-cols-4">
                        <div>
                          <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.16em] text-[var(--kong-muted)]">
                            Total
                          </p>

                          <p className="mt-1.5 font-[var(--font-display)] text-lg font-bold text-[var(--kong-plum)]">
                            {formatPrice(order.total)}
                          </p>
                        </div>

                        <div>
                          <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.16em] text-[var(--kong-muted)]">
                            Payment
                          </p>

                          <div className="mt-1.5 flex items-center gap-1.5">
                            <CreditCard
                              size={14}
                              className="text-[var(--kong-copper-dark)]"
                            />

                            <p className="text-sm font-semibold text-[var(--kong-ink-soft)]">
                              {formatStatus(order.payment_status)}
                            </p>
                          </div>
                        </div>

                        <div className="hidden sm:block">
                          <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.16em] text-[var(--kong-muted)]">
                            Method
                          </p>

                          <p className="mt-1.5 text-sm font-semibold text-[var(--kong-ink-soft)]">
                            {formatStatus(order.payment_method)}
                          </p>
                        </div>

                        <div className="hidden lg:block">
                          <p className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.16em] text-[var(--kong-muted)]">
                            Order Status
                          </p>

                          <span
                            className={`mt-1.5 inline-flex rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] ${getStatusClasses(
                              order.order_status
                            )}`}
                          >
                            {formatStatus(order.order_status)}
                          </span>
                        </div>
                      </div>

                      {/* Bottom action */}
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-medium text-[var(--kong-muted)] sm:text-sm">
                          View complete order details
                        </p>

                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white text-[var(--kong-plum)] transition-all duration-300 group-hover:border-[var(--kong-plum)] group-hover:bg-[var(--kong-plum)] group-hover:text-[var(--kong-porcelain)]">
                          <ArrowRight
                            size={17}
                            className="transition-transform duration-300 group-hover:translate-x-0.5"
                          />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </section>
        )}
      </div>
    </main>
  );
}